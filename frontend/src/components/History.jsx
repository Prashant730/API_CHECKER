import React, { useState, useEffect } from 'react';
import { getHistory, exportPdf, exportCsv } from '../services/api';

function History() {
  const [history, setHistory] = useState({ apiTests: [], loadTests: [] });
  const [loading, setLoading] = useState(false);
  const [activeView, setActiveView] = useState('api');

  useEffect(() => {
    loadHistory();
  }, []);

  const loadHistory = async () => {
    setLoading(true);
    try {
      const data = await getHistory(50);
      setHistory(data);
    } catch (error) {
      alert('Error loading history: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleExportPdf = async () => {
    try {
      const blob = await exportPdf({ 
        statusCheck: history.apiTests[0],
        loadTest: history.loadTests[0]
      });
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'api-report.pdf';
      a.click();
    } catch (error) {
      alert('Error exporting PDF: ' + error.message);
    }
  };

  const handleExportCsv = async () => {
    try {
      const blob = await exportCsv({ 
        statusCheck: history.apiTests[0],
        loadTest: history.loadTests[0]
      });
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'api-report.csv';
      a.click();
    } catch (error) {
      alert('Error exporting CSV: ' + error.message);
    }
  };

  return (
    <div className="card">
      <h2>📜 Test History</h2>
      
      <div style={{ display: 'flex', gap: '10px', marginBottom: '15px' }}>
        <button 
          className={`btn ${activeView === 'api' ? 'btn-primary' : 'btn-secondary'}`}
          onClick={() => setActiveView('api')}
        >
          API Tests ({history.apiTests.length})
        </button>
        <button 
          className={`btn ${activeView === 'load' ? 'btn-primary' : 'btn-secondary'}`}
          onClick={() => setActiveView('load')}
        >
          Load Tests ({history.loadTests.length})
        </button>
      </div>

      <div className="export-buttons">
        <button className="btn btn-secondary" onClick={handleExportPdf}>
          📄 Export PDF
        </button>
        <button className="btn btn-secondary" onClick={handleExportCsv}>
          📊 Export CSV
        </button>
        <button className="btn btn-secondary" onClick={loadHistory}>
          🔄 Refresh
        </button>
      </div>

      {loading && <div className="spinner"></div>}

      {!loading && activeView === 'api' && (
        <div className="result-box">
          {history.apiTests.length === 0 ? (
            <p>No API tests recorded yet.</p>
          ) : (
            <table className="history-table">
              <thead>
                <tr>
                  <th>Timestamp</th>
                  <th>URL</th>
                  <th>Method</th>
                  <th>Status</th>
                  <th>Response Time</th>
                  <th>Success</th>
                </tr>
              </thead>
              <tbody>
                {history.apiTests.map((test) => (
                  <tr key={test.id}>
                    <td>{new Date(test.timestamp).toLocaleString()}</td>
                    <td style={{ maxWidth: '200px', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                      {test.url}
                    </td>
                    <td>{test.method}</td>
                    <td>{test.status_code}</td>
                    <td>{test.response_time}ms</td>
                    <td>{test.is_success ? '✓' : '✗'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}

      {!loading && activeView === 'load' && (
        <div className="result-box">
          {history.loadTests.length === 0 ? (
            <p>No load tests recorded yet.</p>
          ) : (
            <table className="history-table">
              <thead>
                <tr>
                  <th>Timestamp</th>
                  <th>URL</th>
                  <th>Requests</th>
                  <th>Success</th>
                  <th>Failed</th>
                  <th>Avg Time</th>
                  <th>RPS</th>
                  <th>Error Rate</th>
                </tr>
              </thead>
              <tbody>
                {history.loadTests.map((test) => (
                  <tr key={test.id}>
                    <td>{new Date(test.timestamp).toLocaleString()}</td>
                    <td style={{ maxWidth: '200px', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                      {test.url}
                    </td>
                    <td>{test.total_requests}</td>
                    <td style={{ color: '#28a745' }}>{test.success_count}</td>
                    <td style={{ color: '#dc3545' }}>{test.failed_count}</td>
                    <td>{test.avg_response_time}ms</td>
                    <td>{test.requests_per_second}</td>
                    <td>{test.error_rate}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}
    </div>
  );
}

export default History;
