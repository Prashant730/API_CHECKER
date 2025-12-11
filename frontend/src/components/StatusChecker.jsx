import React, { useState } from 'react';
import { checkApiStatus } from '../services/api';

function StatusChecker() {
  const [url, setUrl] = useState('');
  const [method, setMethod] = useState('GET');
  const [apiKey, setApiKey] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const handleCheck = async () => {
    if (!url) {
      setError('Please enter a URL');
      return;
    }

    setError(null);
    setLoading(true);
    try {
      const data = await checkApiStatus(url, method, {}, null, apiKey || null);
      setResult(data);
    } catch (err) {
      setError(err.message || 'An error occurred');
      setResult(null);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleCheck();
    }
  };

  return (
    <div className="card">
      <h2>🔍 API Status Checker</h2>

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
              <h3 style={{ marginBottom: '10px' }}>📄 Response Preview</h3>
              <div className="code-block">
                <pre>{typeof result.responseBody === 'string'
                  ? result.responseBody.substring(0, 500)
                  : JSON.stringify(result.responseBody, null, 2).substring(0, 500)}
                </pre>
              </div>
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
