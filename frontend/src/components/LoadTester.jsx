import React, { useState, useEffect } from 'react';
import { performLoadTest } from '../services/api';
import { useCollections } from '../context/CollectionsContext';
import toast from 'react-hot-toast';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

function LoadTester({ selectedEndpoint }) {
  const [url, setUrl] = useState('');
  const [totalRequests, setTotalRequests] = useState(100);
  const [concurrency, setConcurrency] = useState(10);
  const [apiKey, setApiKey] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const [progress, setProgress] = useState(0);
  const { addToCollection } = useCollections();

  useEffect(() => {
    if (selectedEndpoint) {
      setUrl(selectedEndpoint.url);
      setApiKey(selectedEndpoint.apiKey || '');
      toast.success('Endpoint loaded from collection!');
    }
  }, [selectedEndpoint]);

  const handleTest = async () => {
    if (!url) {
      toast.error('Please enter a URL');
      return;
    }

    setError(null);
    setLoading(true);
    setProgress(0);
    setResult(null);

    toast.loading('Running load test...', { id: 'load-test' });

    // Simulate progress
    const progressInterval = setInterval(() => {
      setProgress(prev => Math.min(prev + Math.random() * 15, 90));
    }, 200);

    try {
      const data = await performLoadTest(url, totalRequests, concurrency, 'GET', apiKey || null);
      setProgress(100);
      setTimeout(() => {
        setResult(data);
        toast.success('Load test completed!', { id: 'load-test' });
      }, 300);
    } catch (err) {
      setError(err.message || 'An error occurred');
      setResult(null);
      toast.error('Test failed: ' + err.message, { id: 'load-test' });
    } finally {
      clearInterval(progressInterval);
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

  // Chart data
  const chartData = result ? [
    { name: 'Min', time: result.minResponseTime },
    { name: 'Avg', time: result.avgResponseTime },
    { name: 'Max', time: result.maxResponseTime }
  ] : [];

  return (
    <div className="card">
      <div className="dashboard-header">
        <h2>⚡ Load Testing & Stress Testing</h2>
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

          {/* Response Time Chart */}
          <div className="result-box" style={{ marginTop: '20px' }}>
            <h3 style={{ marginBottom: '15px' }}>📊 Response Time Distribution</h3>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border-light)" />
                <XAxis dataKey="name" stroke="var(--text-muted)" />
                <YAxis stroke="var(--text-muted)" />
                <Tooltip
                  contentStyle={{
                    background: 'var(--bg-card)',
                    border: '1px solid var(--border-light)',
                    borderRadius: '8px'
                  }}
                />
                <Bar dataKey="time" fill="#50207A" name="Response Time (ms)" />
              </BarChart>
            </ResponsiveContainer>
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
