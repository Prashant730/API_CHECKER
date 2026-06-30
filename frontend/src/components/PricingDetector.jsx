import React, { useState, useEffect } from 'react';
import { detectPricing } from '../services/api';
import { useCollections } from '../context/CollectionsContext';
import toast from 'react-hot-toast';

function PricingDetector({ selectedEndpoint }) {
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

  const handleDetect = async () => {
    if (!url) {
      toast.error('Please enter a URL');
      return;
    }
    setError(null);

    setLoading(true);
    toast.loading('Detecting pricing model...', { id: 'pricing-detect' });
    try {
      const data = await detectPricing(url, apiKey || null);
      setResult(data);
      toast.success('Detection completed!', { id: 'pricing-detect' });
    } catch (error) {
      toast.error('Detection failed: ' + error.message, { id: 'pricing-detect' });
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

  const getClassificationColor = (classification) => {
    switch (classification) {
      case 'Free': return '#28a745';
      case 'Freemium': return '#ffc107';
      case 'Paid': return '#dc3545';
      default: return '#6c757d';
    }
  };

  return (
    <div className="card">
      <div className="dashboard-header">
        <h2>💰 Free vs Paid API Detection</h2>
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

      <button className="btn btn-primary" onClick={handleDetect} disabled={loading}>
        {loading ? 'Detecting...' : 'Detect Pricing Model'}
      </button>

      {loading && <div className="spinner"></div>}

      {result && (
        <div className="result-box">
          <div style={{ textAlign: 'center', marginBottom: '20px' }}>
            <div style={{
              fontSize: '3rem',
              fontWeight: 'bold',
              color: getClassificationColor(result.classification),
              marginBottom: '10px'
            }}>
              {result.classification}
            </div>
            <div style={{ fontSize: '1.2rem', color: '#666' }}>
              Confidence: {result.confidence}%
            </div>
          </div>

          <div className="result-box" style={{ background: '#f8f9fa' }}>
            <h3 style={{ marginBottom: '10px' }}>🔍 Detection Indicators</h3>
            <div style={{ display: 'grid', gap: '10px' }}>
              <div>
                <strong>Requires Authentication:</strong> {result.indicators.requiresAuth ? '✓ Yes' : '✗ No'}
              </div>
              <div>
                <strong>Has Rate Limiting:</strong> {result.indicators.hasRateLimit ? '✓ Yes' : '✗ No'}
              </div>
              <div>
                <strong>Auth Errors Detected:</strong> {result.indicators.authErrors ? '✓ Yes' : '✗ No'}
              </div>
              <div>
                <strong>Pricing Keywords Found:</strong> {result.indicators.pricingKeywords ? '✓ Yes' : '✗ No'}
              </div>
            </div>
          </div>

          {result.reasoning && result.reasoning.length > 0 && (
            <div className="result-box" style={{ marginTop: '15px', background: '#d1ecf1' }}>
              <h3 style={{ marginBottom: '10px' }}>💭 Reasoning</h3>
              <ul style={{ paddingLeft: '20px' }}>
                {result.reasoning.map((reason, idx) => (
                  <li key={idx} style={{ marginBottom: '5px' }}>{reason}</li>
                ))}
              </ul>
            </div>
          )}

          <div className="result-box" style={{ marginTop: '15px', background: '#fff3cd' }}>
            <h3 style={{ marginBottom: '10px' }}>ℹ️ What This Means</h3>
            {result.classification === 'Free' && (
              <p>This API appears to be free to use. It may have rate limits but doesn't require payment or authentication for basic access.</p>
            )}
            {result.classification === 'Freemium' && (
              <p>This API likely offers a free tier with limitations and paid plans for higher usage. Check their documentation for pricing details.</p>
            )}
            {result.classification === 'Paid' && (
              <p>This API requires payment or subscription. You'll need to sign up and obtain API credentials to use it.</p>
            )}
            {result.classification === 'Unknown' && (
              <p>Unable to determine the pricing model with confidence. Check the API documentation for details.</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default PricingDetector;
