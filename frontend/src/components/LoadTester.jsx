import React, { useState } from 'react';
import { performLoadTest } from '../services/api';

function LoadTester() {
  const [url, setUrl] = useState('');
  const [totalRequests, setTotalRequests] = useState(100);
  const [concurrency, setConcurrency] = useState(10);
  const [apiKey, setApiKey] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const [progress, setProgress] = useState(0);

  const handleTest = async () => {
    if (!url) {
      setError('Please enter a URL');
      return;
    }

    setError(null);
    setLoading(true);
    setProgress(0);
    setResult(null);

    // Simulate progress
    const progressInterval = setInterval(() => {
      setProgress(prev => Math.min(prev + Math.random() * 15, 90));
    }, 200);

    try {
      const data = await performLoadTest(url, totalRequests, concurrency, 'GET', apiKey || null);
      setProgress(100);
      setTimeout(() => {
        setResult(data);
      }, 300);
    } catch (err) {
      setError(err.message || 'An error occurred');
      setResult(null);
    } finally {
      clearInterval(progressInterval);
      setLoading(false);
    }
  };

  return (
    <div className="card">
      <h2>⚡ Load Testing & Stress Testing</h2>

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

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
        <div className="input-group">
          <label>Total Requests</label>
          <input
            type="number"
            min="1"
            max="10000"
            value={totalRequests}
            onChange={(e) => setTotalRequests(parseInt(e.target.value) || 1)}
          />
        </div>

        <div className="input-group">
          <label>Concurrency</label>
          <input
            type="number"
            min="1"
            max="100"
            value={concurrency}
            onChange={(e) => setConcurrency(parseInt(e.target.value) || 1)}
          />
        </div>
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

      <button className="btn btn-primary" onClick={handleTest} disabled={loading}>
        {loading ? (
          <>
            <span className="btn-spinner"></span>
            Running Test...
          </>
        ) : (
          <>🚀 Run Load Test</>
        )}
      </button>

      {loading && (
        <div className="loading">
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: `${progress}%` }}></div>
          </div>
          <p>Executing {totalRequests} requests with {concurrency} concurrent threads...</p>
        </div>
      )}

      {result && (
        <div className="result-box">
          <h3 style={{ marginBottom: '15px' }}>📊 Load Test Results</h3>

          <div className="metric-grid">
            <div className="metric-item">
              <div className="metric-label">Total Requests</div>
              <div className="metric-value">{result.totalRequests}</div>
            </div>
            <div className="metric-item">
              <div className="metric-label">Success</div>
              <div className="metric-value" style={{ color: 'var(--success)' }}>{result.successCount}</div>
            </div>
            <div className="metric-item">
              <div className="metric-label">Failed</div>
              <div className="metric-value" style={{ color: 'var(--error)' }}>{result.failedCount}</div>
            </div>
            <div className="metric-item">
              <div className="metric-label">Avg Response</div>
              <div className="metric-value">{result.avgResponseTime}ms</div>
            </div>
            <div className="metric-item">
              <div className="metric-label">Min Response</div>
              <div className="metric-value">{result.minResponseTime}ms</div>
            </div>
            <div className="metric-item">
              <div className="metric-label">Max Response</div>
              <div className="metric-value">{result.maxResponseTime}ms</div>
            </div>
            <div className="metric-item">
              <div className="metric-label">Requests/Second</div>
              <div className="metric-value">{result.requestsPerSecond}</div>
            </div>
            <div className="metric-item">
              <div className="metric-label">Error Rate</div>
              <div className="metric-value" style={{ color: result.errorRate > 5 ? 'var(--error)' : 'var(--success)' }}>
                {result.errorRate}%
              </div>
            </div>
            <div className="metric-item">
              <div className="metric-label">Stability Score</div>
              <div className="metric-value" style={{
                color: result.stabilityScore >= 80 ? 'var(--success)' : result.stabilityScore >= 60 ? 'var(--warning)' : 'var(--error)'
              }}>
                {result.stabilityScore}/100
              </div>
            </div>
          </div>

          {result.insights && result.insights.length > 0 && (
            <div className="insight-list">
              <h3 style={{ marginTop: '20px', marginBottom: '10px' }}>🤖 AI Analysis</h3>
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

export default LoadTester;
