import React, { useState, useEffect } from 'react';
import { getHistory, exportPdf, exportCsv } from '../services/api';
import toast from 'react-hot-toast';

function History() {
  const [history, setHistory] = useState({ apiTests: [], loadTests: [] });
  const [loading, setLoading] = useState(false);
  const [activeView, setActiveView] = useState('api');
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [sortBy, setSortBy] = useState('timestamp');

  useEffect(() => {
    loadHistory();
  }, []);

  const loadHistory = async () => {
    setLoading(true);
    toast.loading('Loading history...', { id: 'load-history' });
    try {
      const data = await getHistory(100);
      setHistory(data);
      toast.success('History loaded!', { id: 'load-history' });
    } catch (error) {
      toast.error('Error loading history: ' + error.message, { id: 'load-history' });
    } finally {
      setLoading(false);
    }
  };

  const handleExportPdf = async () => {
    toast.loading('Generating PDF...', { id: 'export-pdf' });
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
      toast.success('PDF exported!', { id: 'export-pdf' });
    } catch (error) {
      toast.error('Export failed: ' + error.message, { id: 'export-pdf' });
    }
  };

  const handleExportCsv = async () => {
    toast.loading('Generating CSV...', { id: 'export-csv' });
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
      toast.success('CSV exported!', { id: 'export-csv' });
    } catch (error) {
      toast.error('Export failed: ' + error.message, { id: 'export-csv' });
    }
  };

  const filterTests = (tests) => {
    return tests
      .filter(test => {
        if (searchTerm) {
          return test.url.toLowerCase().includes(searchTerm.toLowerCase());
        }
        return true;
      })
      .filter(test => {
        if (filterStatus === 'success') return test.is_success === 1;
        if (filterStatus === 'failed') return test.is_success === 0;
        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'timestamp') return new Date(b.timestamp) - new Date(a.timestamp);
        if (sortBy === 'response_time') return b.response_time - a.response_time;
        return 0;
      });
  };

  const filteredApiTests = filterTests(history.apiTests);
  const filteredLoadTests = history.loadTests.filter(test => {
    if (searchTerm) {
      return test.url.toLowerCase().includes(searchTerm.toLowerCase());
    }
    return true;
  });

  return (
    <div className="card">
      <div className="dashboard-header">
        <h2>📜 Test History</h2>
        <button className="btn btn-secondary" onClick={loadHistory} style={{ marginTop: 0, width: 'auto', padding: '8px 16px' }}>
          🔄 Refresh
        </button>
      </div>

      <div style={{ display: 'flex', gap: '10px', marginBottom: '15px', flexWrap: 'wrap' }}>
        <button
          className={`btn ${activeView === 'api' ? 'btn-primary' : 'btn-secondary'}`}
          onClick={() => setActiveView('api')}
          style={{ flex: '1', minWidth: '150px' }}
        >
          API Tests ({history.apiTests.length})
        </button>
        <button
          className={`btn ${activeView === 'load' ? 'btn-primary' : 'btn-secondary'}`}
          onClick={() => setActiveView('load')}
          style={{ flex: '1', minWidth: '150px' }}
        >
          Load Tests ({history.loadTests.length})
        </button>
      </div>

      {/* Filters and Search */}
      <div className="history-filters" style={{ marginBottom: '20px' }}>
        <input
          type="text"
          placeholder="🔍 Search by URL..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
          style={{ flex: 1, width: '100%', marginBottom: '10px' }}
        />
        {activeView === 'api' && (
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              style={{ flex: 1, padding: '8px', borderRadius: '8px', border: '1px solid var(--border-light)', background: 'var(--bg-card)', color: 'var(--text-dark)' }}
            >
              <option value="all">All Status</option>
              <option value="success">Success Only</option>
              <option value="failed">Failed Only</option>
            </select>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              style={{ flex: 1, padding: '8px', borderRadius: '8px', border: '1px solid var(--border-light)', background: 'var(--bg-card)', color: 'var(--text-dark)' }}
            >
              <option value="timestamp">Sort by Date</option>
              <option value="response_time">Sort by Response Time</option>
            </select>
          </div>
        )}
      </div>

      <div className="export-buttons">
        <button className="btn btn-secondary" onClick={handleExportPdf}>
          📄 Export PDF
        </button>
        <button className="btn btn-secondary" onClick={handleExportCsv}>
          📊 Export CSV
        </button>
      </div>

      {loading && <div className="spinner"></div>}

      {!loading && activeView === 'api' && (
        <div className="result-box">
          {filteredApiTests.length === 0 ? (
            <p className="empty-state">
              {searchTerm || filterStatus !== 'all' ? 'No tests match your filters.' : 'No API tests recorded yet.'}
            </p>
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
                {filteredApiTests.map((test) => (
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
          {filteredLoadTests.length === 0 ? (
            <p className="empty-state">
              {searchTerm ? 'No tests match your search.' : 'No load tests recorded yet.'}
            </p>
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
                {filteredLoadTests.map((test) => (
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
