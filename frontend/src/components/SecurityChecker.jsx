import React, { useState, useEffect } from 'react';
import { performSecurityCheck } from '../services/api';
import { useCollections } from '../context/CollectionsContext';
import toast from 'react-hot-toast';

function SecurityChecker({ selectedEndpoint }) {
  const [url, setUrl] = useState('');
  const [apiKey, setApiKey] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const { addToCollection } = useCollections();

  useEffect(() => {
    if (selectedEndpoint) {
      setUrl(selectedEndpoint.url);
      setApiKey(selectedEndpoint.apiKey || '');
      toast.success('Endpoint loaded from collection!');
    }
  }, [selectedEndpoint]);

  const handleCheck = async () => {
    if (!url) {
      toast.error('Please enter a URL');
      return;
    }
    setError(null);

    setLoading(true);
    toast.loading('Running security check...', { id: 'security-check' });
    try {
      const data = await performSecurityCheck(url, apiKey || null);
      setResult(data);
      toast.success('Security check completed!', { id: 'security-check' });
    } catch (error) {
      toast.error('Check failed: ' + error.message, { id: 'security-check' });
    } finally {
      setLoading(false);
    }
  };

  const handleSaveToCollection = () => {
    if (!url) {
      toast.error('Please enter a URL first');
      return;
    }
    addToCollection({ url, method: 'GET', apiKey, name: url.split('/').pop() || 'Unnamed' });
    toast.success('Saved to collections!');
  };

  const getRatingColor = (rating) => {
    switch (rating) {
      case 'Good': return '#28a745';
      case 'Fair': return '#ffc107';
      case 'Poor': return '#dc3545';
      default: return '#6c757d';
    }
  };

  return (
    <div className="card">
      <div className="dashboard-header">
        <h2>🔒 Security Check</h2>
        <button
          className="btn btn-secondary"
          onClick={handleSaveToCollection}
          style={{ marginTop: 0, width: 'auto', padding: '8px 16px' }}
          disabled={!url}
        >
          💾 Save
        </button>
      </div>

      <p className="input-hint" style={{ marginBottom: '16px', marginTop: 0 }}>
        Enter a URL to test. Add an API Key if authentication is required.
      </p>

      <div className="input-group">
        <label>API Endpoint URL</label>
        <input
          type="text"
          placeholder="https://api.example.com/endpoint"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
        />
      </div>

      <div className="input-group">
        <label>API Key / Bearer Token (Optional)</label>
        <input
          type="password"
          placeholder="Enter your API key or token"
          value={apiKey}
          onChange={(e) => setApiKey(e.target.value)}
        />
        <small className="input-hint">Will be sent as both Authorization Bearer and X-API-Key headers</small>
      </div>

      {error && (
        <div className="error-message">
          <span>⚠️</span> {error}
        </div>
      )}

      <button className="btn btn-primary" onClick={handleCheck} disabled={loading}>
        {loading ? 'Checking...' : 'Run Security Check'}
      </button>

      {loading && <div className="spinner"></div>}

      {result && (
        <div className="result-box">
          <div style={{ textAlign: 'center', marginBottom: '20px' }}>
            <div style={{
              fontSize: '3rem',
              fontWeight: 'bold',
              color: getRatingColor(result.rating),
              marginBottom: '10px'
            }}>
              {result.score}/100
            </div>
            <div style={{
              fontSize: '1.5rem',
              color: getRatingColor(result.rating),
              fontWeight: '600'
            }}>
              {result.rating} Security Rating
            </div>
          </div>

          <div className="result-box" style={{ background: '#f8f9fa' }}>
            <h3 style={{ marginBottom: '10px' }}>🛡️ Security Features</h3>
            <div style={{ display: 'grid', gap: '10px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <span style={{ fontSize: '1.5rem' }}>{result.isHttps ? '✅' : '❌'}</span>
                <span><strong>HTTPS Enabled:</strong> {result.isHttps ? 'Yes' : 'No'}</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <span style={{ fontSize: '1.5rem' }}>{result.hasCors ? '✅' : '⚠️'}</span>
                <span><strong>CORS Headers:</strong> {result.hasCors ? 'Present' : 'Not Found'}</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <span style={{ fontSize: '1.5rem' }}>{result.requiresAuth ? '✅' : '⚠️'}</span>
                <span><strong>Authentication:</strong> {result.requiresAuth ? 'Required' : 'Not Required'}</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <span style={{ fontSize: '1.5rem' }}>{result.serverExposed ? '⚠️' : '✅'}</span>
                <span><strong>Server Header:</strong> {result.serverExposed ? 'Exposed' : 'Hidden'}</span>
              </div>
            </div>
          </div>

          {result.issues && result.issues.length > 0 && (
            <div className="result-box" style={{ marginTop: '15px', background: '#f8d7da' }}>
              <h3 style={{ marginBottom: '10px', color: '#721c24' }}>⚠️ Security Issues</h3>
              <ul style={{ paddingLeft: '20px', color: '#721c24' }}>
                {result.issues.map((issue, idx) => (
                  <li key={idx} style={{ marginBottom: '5px' }}>{issue}</li>
                ))}
              </ul>
            </div>
          )}

          {result.headers && Object.keys(result.headers).length > 0 && (
            <div className="result-box" style={{ marginTop: '15px' }}>
              <h3 style={{ marginBottom: '10px' }}>📋 Important Headers</h3>
              <div className="code-block">
                <pre>{JSON.stringify(result.headers, null, 2)}</pre>
              </div>
            </div>
          )}

          <div className="result-box" style={{ marginTop: '15px', background: '#d1ecf1' }}>
            <h3 style={{ marginBottom: '10px' }}>💡 Recommendations</h3>
            {result.score >= 80 && (
              <p>Good security posture. Continue monitoring and keep security headers up to date.</p>
            )}
            {result.score >= 60 && result.score < 80 && (
              <p>Fair security. Consider implementing missing security headers and enabling HTTPS if not already done.</p>
            )}
            {result.score < 60 && (
              <p>Poor security. Immediate action required: Enable HTTPS, add security headers, and review authentication mechanisms.</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default SecurityChecker;
