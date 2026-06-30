import React, { useState, useEffect } from 'react';
import { getHistory } from '../services/api';
import { AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

function Dashboard() {
  const [stats, setStats] = useState({
    totalTests: 0,
    todayTests: 0,
    successRate: 0,
    avgResponseTime: 0,
    totalLoadTests: 0
  });
  const [recentTests, setRecentTests] = useState([]);
  const [chartData, setChartData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      const data = await getHistory(100);

      // Calculate stats
      const today = new Date().toDateString();
      const todayTests = data.apiTests.filter(t => new Date(t.timestamp).toDateString() === today);
      const successfulTests = data.apiTests.filter(t => t.is_success === 1);
      const avgTime = data.apiTests.length > 0
        ? data.apiTests.reduce((sum, t) => sum + t.response_time, 0) / data.apiTests.length
        : 0;

      setStats({
        totalTests: data.apiTests.length,
        todayTests: todayTests.length,
        successRate: data.apiTests.length > 0 ? Math.round((successfulTests.length / data.apiTests.length) * 100) : 0,
        avgResponseTime: Math.round(avgTime),
        totalLoadTests: data.loadTests.length
      });

      setRecentTests(data.apiTests.slice(0, 5));

      // Prepare chart data - group by date
      const dateGroups = {};
      data.apiTests.forEach(test => {
        const date = new Date(test.timestamp).toLocaleDateString();
        if (!dateGroups[date]) {
          dateGroups[date] = { date, tests: 0, avgTime: 0, success: 0 };
        }
        dateGroups[date].tests++;
        dateGroups[date].avgTime += test.response_time;
        if (test.is_success) dateGroups[date].success++;
      });

      const chartArray = Object.values(dateGroups).map(group => ({
        date: group.date,
        tests: group.tests,
        avgTime: Math.round(group.avgTime / group.tests),
        successRate: Math.round((group.success / group.tests) * 100)
      })).slice(-7);

      setChartData(chartArray);
    } catch (error) {
      console.error('Error loading dashboard:', error);
    } finally {
      setLoading(false);
    }
  };

  const pieData = [
    { name: 'Success', value: stats.successRate },
    { name: 'Failed', value: 100 - stats.successRate }
  ];

  const COLORS = ['#28a745', '#dc3545'];

  return (
    <div className="card dashboard-card">
      <div className="dashboard-header">
        <h2>📊 Dashboard Overview</h2>
        <button className="btn btn-secondary" onClick={loadDashboardData} style={{ marginTop: 0, width: 'auto', padding: '8px 16px' }}>
          🔄 Refresh
        </button>
      </div>

      {loading ? (
        <div className="loading">
          <div className="spinner"></div>
          <p>Loading dashboard...</p>
        </div>
      ) : (
        <>
          {/* Stats Cards */}
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-icon">🎯</div>
              <div className="stat-content">
                <div className="stat-value">{stats.totalTests}</div>
                <div className="stat-label">Total Tests</div>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-icon">📅</div>
              <div className="stat-content">
                <div className="stat-value">{stats.todayTests}</div>
                <div className="stat-label">Tests Today</div>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-icon">✅</div>
              <div className="stat-content">
                <div className="stat-value">{stats.successRate}%</div>
                <div className="stat-label">Success Rate</div>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-icon">⚡</div>
              <div className="stat-content">
                <div className="stat-value">{stats.avgResponseTime}ms</div>
                <div className="stat-label">Avg Response</div>
              </div>
            </div>
          </div>

          {/* Charts Section */}
          {chartData.length > 0 && (
            <div className="charts-grid">
              <div className="chart-card">
                <h3>Response Time Trend (Last 7 Days)</h3>
                <ResponsiveContainer width="100%" height={250}>
                  <AreaChart data={chartData}>
                    <defs>
                      <linearGradient id="colorTime" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#838CE5" stopOpacity={0.8}/>
                        <stop offset="95%" stopColor="#838CE5" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="var(--border-light)" />
                    <XAxis dataKey="date" stroke="var(--text-muted)" style={{ fontSize: '12px' }} />
                    <YAxis stroke="var(--text-muted)" style={{ fontSize: '12px' }} />
                    <Tooltip
                      contentStyle={{
                        background: 'var(--bg-card)',
                        border: '1px solid var(--border-light)',
                        borderRadius: '8px'
                      }}
                    />
                    <Area type="monotone" dataKey="avgTime" stroke="#838CE5" fillOpacity={1} fill="url(#colorTime)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>

              <div className="chart-card">
                <h3>Success Rate Distribution</h3>
                <ResponsiveContainer width="100%" height={250}>
                  <PieChart>
                    <Pie
                      data={pieData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, value }) => `${name}: ${value}%`}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {pieData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>

              <div className="chart-card chart-full-width">
                <h3>Daily Test Volume</h3>
                <ResponsiveContainer width="100%" height={250}>
                  <BarChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="var(--border-light)" />
                    <XAxis dataKey="date" stroke="var(--text-muted)" style={{ fontSize: '12px' }} />
                    <YAxis stroke="var(--text-muted)" style={{ fontSize: '12px' }} />
                    <Tooltip
                      contentStyle={{
                        background: 'var(--bg-card)',
                        border: '1px solid var(--border-light)',
                        borderRadius: '8px'
                      }}
                    />
                    <Legend />
                    <Bar dataKey="tests" fill="#50207A" name="Total Tests" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          )}

          {/* Recent Activity */}
          <div className="recent-activity">
            <h3>Recent Test Activity</h3>
            {recentTests.length === 0 ? (
              <p className="empty-state">No tests recorded yet. Start testing APIs to see activity here!</p>
            ) : (
              <div className="activity-list">
                {recentTests.map((test) => (
                  <div key={test.id} className="activity-item">
                    <div className={`activity-status ${test.is_success ? 'success' : 'error'}`}>
                      {test.is_success ? '✓' : '✗'}
                    </div>
                    <div className="activity-content">
                      <div className="activity-url">{test.url}</div>
                      <div className="activity-meta">
                        {test.method} • {test.status_code} • {test.response_time}ms • {new Date(test.timestamp).toLocaleString()}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Quick Actions */}
          <div className="quick-actions">
            <h3>Quick Actions</h3>
            <div className="action-buttons">
              <button className="action-btn" onClick={() => window.location.hash = '#status'}>
                <span className="action-icon">🔍</span>
                <span>Test API</span>
              </button>
              <button className="action-btn" onClick={() => window.location.hash = '#load'}>
                <span className="action-icon">⚡</span>
                <span>Load Test</span>
              </button>
              <button className="action-btn" onClick={() => window.location.hash = '#security'}>
                <span className="action-icon">🔒</span>
                <span>Security Scan</span>
              </button>
              <button className="action-btn" onClick={() => window.location.hash = '#history'}>
                <span className="action-icon">📜</span>
                <span>View History</span>
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

export default Dashboard;
