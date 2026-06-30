import React, { useState, useEffect } from 'react';
import { checkApiStatus } from '../services/api';
import { useCollections } from '../context/CollectionsContext';
import ResponseViewer from './ResponseViewer';
import CodeSnippet from './CodeSnippet';
import toast from 'react-hot-toast';

function StatusChecker({ selectedEndpoint }) {
  const [url, setUrl] = useState('');
  const [method, setMethod] = useState('GET');
  const [apiKey, setApiKey] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const [showCodeSnippet, setShowCodeSnippet] = useState(false);
  const { addToCollection } = useCollections();

  useEffect(() => {
    if (selectedEndpoint) {
      setUrl(selectedEndpoint.url);
      setMethod(selectedEndpoint.method || 'GET');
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
    toast.loading('Checking API status...', { id: 'api-check' });
    try {
      const data = await checkApiStatus(url, method, {}, null, apiKey || null);
      setResult(data);
      toast.success('API check completed!', { id: 'api-check' });
    } catch (err) {
      setError(err.message || 'An error occurred');
      setResult(null);
      toast.error('Check failed: ' + err.message, { id: 'api-check' });
    } finally {
      setLoading(false);
    }
  };

  const handleSaveToCollection = () => {
    if (!url) {
      toast.error('Please enter a URL first');
      return;
    }
    addToCollection({ url, method, apiKey, name: url.split('/').pop() || 'Unnamed' });
    toast.success('Saved to collections!');
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      handleCheck();
    } else if (e.ctrlKey && e.key === 'Enter') {
      handleCheck();
    }
  };

  return (
    <div className="card">
      <div className="dashboard-header">
        <h2>🔍 API Status Checker</h2>
        <div style={{ display: 'flex', gap: '10px' }}>
          <button
            className="btn btn-secondary"
            onClick={handleSaveToCollection}
            style={{ marginTop: 0, width: 'auto', padding: '8px 16px' }}
            disabled={!url}
          >
            💾 Save
          </button>
          <button
            className="btn btn-secondary"
            onClick={() => setShowCodeSnippet(!showCodeSnippet)}
            style={{ marginTop: 0, width: 'auto', padding: '8px 16px' }}
            disabled={!url}
          >
            💻 Code
          </button>
        </div>
      </div>

      <p className="input-hint" style={{ marginBottom: '16px', marginTop: 0 }}>
        Enter a URL to test. Add an API Key if authentication is required. Press Ctrl+Enter to run.
      </p>

      {showCodeSnippet && url && (
        <div style={{ marginBottom: '20px' }}>
          <CodeSnippet
            url={url}
            method={method}
            headers={apiKey ? { 'Authorization': `Bearer ${apiKey}` } : {}}
          />
        </div>
      )}

      <div className="input-group">
        <label>API Endpoint URL</label>
        <input
          type="text"
          placeholder="https://api.example.com/endpoint"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          onKeyPress={handleKeyPress}
        />
      </div>

      <div className="input-group">
        <label>HTTP Method</label>
        <select value={method} onChange={(e) => setMethod(e.target.value)}>
          <option value="GET">GET</option>
          <option value="POST">POST</option>
          <option value="PUT">PUT</option>
          <option value="DELETE">DELETE</option>
          <option value="PATCH">PATCH</option>
          <option value="HEAD">HEAD</option>
          <option value="OPTIONS">OPTIONS</option>
        </select>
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
        {loading ? (
          <>
            <span className="btn-spinner"></span>
            Checking...
          </>
        ) : (
          <>Check Status</>
        )}
      </button>

      {loading && (
        <div className="loading">
          <div className="spinner"></div>
          <p>Analyzing API endpoint...</p>
        </div>
      )}

      {result && (
        <div className="result-box">
          <div style={{ marginBottom: '15px' }}>
            <span className={`status-badge ${result.isWorking ? 'status-success' : 'status-error'}`}>
              {result.isWorking ? '✓ API Working' : '✗ API Down'}
            </span>
            {result.isSlow && (
              <span className="status-badge status-warning">⚠ Slow Response</span>
            )}
          </div>

          <div className="metric-grid">
            <div className="metric-item">
              <div className="metric-label">Status Code</div>
              <div className="metric-value">{result.statusCode || 'N/A'}</div>
            </div>
            <div className="metric-item">
              <div className="metric-label">Response Time</div>
              <div className="metric-value">{result.responseTime}ms</div>
            </div>
            <div className="metric-item">
              <div className="metric-label">Total Latency</div>
              <div className="metric-value">{result.latency.total}ms</div>
            </div>
          </div>

          {result.rateLimit && result.rateLimit.detected && (
            <div className="result-box" style={{ marginTop: '15px', background: '#fff3cd' }}>
              <h3 style={{ marginBottom: '10px' }}>⏱ Rate Limit Detected</h3>
              <p><strong>Limit:</strong> {result.rateLimit.limit || 'N/A'}</p>
              <p><strong>Remaining:</strong> {result.rateLimit.remaining || 'N/A'}</p>
              {result.rateLimit.resetTime && (
                <p><strong>Reset Time:</strong> {new Date(result.rateLimit.resetTime).toLocaleString()}</p>
              )}
            </div>
          )}

          {result.validation && (
            <div className="result-box" style={{ marginTop: '15px' }}>
              <h3 style={{ marginBottom: '10px' }}>📋 Response Validation</h3>
              <p><strong>Format:</strong> {result.validation.format}</p>
              <p><strong>Valid:</strong> {result.validation.isValid ? '✓ Yes' : '✗ No'}</p>
              {result.validation.errors.length > 0 && (
                <div>
                  <strong>Errors:</strong>
                  <ul>
                    {result.validation.errors.map((err, idx) => (
                      <li key={idx}>{err}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}

          {result.responseBody && (
            <div className="result-box" style={{ marginTop: '15px' }}>
              <h3 style={{ marginBottom: '10px' }}>📄 Response Body</h3>
              <ResponseViewer
                response={result.responseBody}
                contentType={result.headers['content-type'] || 'application/json'}
              />
            </div>
          )}

          {result.insights && result.insights.length > 0 && (
            <div className="insight-list">
              <h3 style={{ marginBottom: '10px' }}>🤖 AI Analysis</h3>
              {result.insights.map((insight, idx) => (
                <div key={idx} className={`insight-item ${insight.type}`}>
                  <div className="insight-category">{insight.category}</div>
                  <div className="insight-message">{insight.message}</div>
                  <div className="insight-recommendation">💡 {insight.recommendation}</div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default StatusChecker;
