import React, { useState } from 'react';
import { batchTest } from '../services/api';
import toast from 'react-hot-toast';

function BatchTester() {
  const [endpoints, setEndpoints] = useState('');
  const [apiKey, setApiKey] = useState('');
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState(null);
  const [error, setError] = useState(null);

  const handleTest = async () => {
    const endpointList = endpoints.split('\n').filter(e => e.trim());

    if (endpointList.length === 0) {
      toast.error('Please enter at least one endpoint');
      return;
    }
    setError(null);

    setLoading(true);
    toast.loading(`Testing ${endpointList.length} endpoints...`, { id: 'batch-test' });
    try {
      const data = await batchTest(endpointList, apiKey || null);
      setResults(data.results);
      toast.success('Batch test completed!', { id: 'batch-test' });
    } catch (error) {
      toast.error('Test failed: ' + error.message, { id: 'batch-test' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card">
      <h2>📊 Multi-Endpoint Batch Testing</h2>

      <p className="input-hint" style={{ marginBottom: '16px', marginTop: 0 }}>
        Enter endpoints to test. Add an API Key if authentication is required.
      </p>

      <div className="input-group">
        <label>API Endpoints (one per line)</label>
        <textarea
          placeholder="https://api.example.com/users&#10;https://api.example.com/products&#10;https://api.example.com/orders"
          value={endpoints}
          onChange={(e) => setEndpoints(e.target.value)}
          rows={8}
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

      <button className="btn btn-primary" onClick={handleTest} disabled={loading}>
        {loading ? 'Testing...' : 'Test All Endpoints'}
      </button>

      {loading && (
        <div className="loading">
          <div className="spinner"></div>
          <p>Testing multiple endpoints...</p>
        </div>
      )}

      {results && results.length > 0 && (
        <div className="result-box">
          <h3 style={{ marginBottom: '15px' }}>📊 Batch Test Results</h3>

          <div className="batch-results">
            {results.map((result, idx) => (
              <div
                key={idx}
                className={`batch-item ${result.isWorking ? 'success' : 'error'}`}
              >
                <div style={{ fontWeight: 'bold', marginBottom: '5px' }}>
                  {result.endpoint}
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '10px', fontSize: '0.9rem' }}>
                  <div>
                    <strong>Status:</strong> {result.isWorking ? '✓ Working' : '✗ Down'}
                  </div>
                  <div>
                    <strong>Code:</strong> {result.status || 'N/A'}
                  </div>
                  <div>
                    <strong>Time:</strong> {result.responseTime}ms
                  </div>
                  {result.isSlow && (
                    <div style={{ color: '#856404' }}>
                      <strong>⚠ Slow</strong>
                    </div>
                  )}
                </div>
                {result.rateLimit && result.rateLimit.detected && (
                  <div style={{ marginTop: '5px', fontSize: '0.85rem', color: '#666' }}>
                    ⏱ Rate Limit: {result.rateLimit.remaining}/{result.rateLimit.limit}
                  </div>
                )}
                {result.error && (
                  <div style={{ marginTop: '5px', fontSize: '0.85rem', color: '#dc3545' }}>
                    Error: {result.error}
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="result-box" style={{ marginTop: '15px', background: '#f8f9fa' }}>
            <h3 style={{ marginBottom: '10px' }}>📈 Summary</h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '15px' }}>
              <div>
                <div style={{ fontSize: '0.85rem', color: '#666' }}>Total Endpoints</div>
                <div style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>{results.length}</div>
              </div>
              <div>
                <div style={{ fontSize: '0.85rem', color: '#666' }}>Working</div>
                <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#28a745' }}>
                  {results.filter(r => r.isWorking).length}
                </div>
              </div>
              <div>
                <div style={{ fontSize: '0.85rem', color: '#666' }}>Failed</div>
                <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#dc3545' }}>
                  {results.filter(r => !r.isWorking).length}
                </div>
              </div>
              <div>
                <div style={{ fontSize: '0.85rem', color: '#666' }}>Avg Response</div>
                <div style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>
                  {Math.round(results.reduce((sum, r) => sum + (r.responseTime || 0), 0) / results.length)}ms
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default BatchTester;
