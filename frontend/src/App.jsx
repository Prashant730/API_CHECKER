import React, { useState, useEffect } from 'react';
import { Toaster } from 'react-hot-toast';
import { ThemeProvider, useTheme } from './context/ThemeContext';
import { CollectionsProvider } from './context/CollectionsContext';
import Dashboard from './components/Dashboard';
import StatusChecker from './components/StatusChecker';
import LoadTester from './components/LoadTester';
import PricingDetector from './components/PricingDetector';
import SecurityChecker from './components/SecurityChecker';
import BatchTester from './components/BatchTester';
import History from './components/History';
import Collections from './components/Collections';

function AppContent() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isLoaded, setIsLoaded] = useState(false);
  const [selectedEndpoint, setSelectedEndpoint] = useState(null);
  const { isDark, toggleTheme } = useTheme();

  useEffect(() => {
    setIsLoaded(true);

    // Keyboard shortcuts
    const handleKeyPress = (e) => {
      if (e.ctrlKey || e.metaKey) {
        if (e.key === 'd') {
          e.preventDefault();
          toggleTheme();
        } else if (e.key === 'k') {
          e.preventDefault();
          document.querySelector('.search-input')?.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [toggleTheme]);

  const tabs = [
    { id: 'dashboard', label: 'Dashboard', icon: '📊' },
    { id: 'status', label: 'Status Check', icon: '🔍' },
    { id: 'load', label: 'Load Test', icon: '⚡'},
    { id: 'pricing', label: 'Pricing', icon: '💰' },
    { id: 'security', label: 'Security', icon: '🔒' },
    { id: 'batch', label: 'Batch Test', icon: '📊' },
    { id: 'collections', label: 'Collections', icon: '📁' },
    { id: 'history', label: 'History', icon: '📜' }
  ];

  const handleSelectEndpoint = (endpoint) => {
    setSelectedEndpoint(endpoint);
    setActiveTab('status');
  };

  const renderContent = () => {
    const components = {
      dashboard: <Dashboard />,
      status: <StatusChecker selectedEndpoint={selectedEndpoint} />,
      load: <LoadTester selectedEndpoint={selectedEndpoint} />,
      pricing: <PricingDetector selectedEndpoint={selectedEndpoint} />,
      security: <SecurityChecker selectedEndpoint={selectedEndpoint} />,
      batch: <BatchTester />,
      collections: <Collections onSelectEndpoint={handleSelectEndpoint} />,
      history: <History />
    };
    return (
      <div className="tab-content" key={activeTab}>
        {components[activeTab]}
      </div>
    );
  };

  return (
    <div className={`app ${isLoaded ? 'loaded' : ''}`}>
      <Toaster
        position="bottom-right"
        toastOptions={{
          duration: 3000,
          style: {
            background: 'var(--bg-card)',
            color: 'var(--text-dark)',
            border: '1px solid var(--border-light)',
            borderRadius: '12px',
            padding: '16px',
          },
          success: {
            iconTheme: {
              primary: 'var(--success)',
              secondary: '#fff',
            },
          },
          error: {
            iconTheme: {
              primary: 'var(--error)',
              secondary: '#fff',
            },
          },
        }}
      />

      {/* Animated Background */}
      <div className="bg-animation">
        <div className="bg-gradient"></div>
        <div className="bg-grid"></div>
        <div className="floating-orb orb-1"></div>
        <div className="floating-orb orb-2"></div>
        <div className="floating-orb orb-3"></div>
      </div>

      {/* Sidebar */}
      <aside className="sidebar">
        <div className="sidebar-header">
          <div className="sidebar-logo">
            <svg viewBox="0 0 100 100" className="sidebar-logo-svg">
              <circle cx="50" cy="50" r="50" fill="#1a9b8c"/>
              <polygon points="55,15 30,55 45,55 40,85 70,42 52,42" fill="white"/>
            </svg>
          </div>
          <h1 className="sidebar-title">API Checker Tool</h1>
          <p className="sidebar-subtitle">Professional API Testing, Monitoring & Analysis Platform</p>

          <div className="sidebar-stats">
            <div className="sidebar-stat">
              <span className="sidebar-stat-value">8</span>
              <span className="sidebar-stat-label">TOOLS</span>
            </div>
            <div className="sidebar-stat-divider"></div>
            <div className="sidebar-stat">
              <span className="sidebar-stat-value">∞</span>
              <span className="sidebar-stat-label">APIS</span>
            </div>
            <div className="sidebar-stat-divider"></div>
            <div className="sidebar-stat">
              <span className="sidebar-stat-value">24/7</span>
              <span className="sidebar-stat-label">MONITORING</span>
            </div>
          </div>
        </div>

        <nav className="sidebar-nav">
          {tabs.map((tab, index) => (
            <button
              key={tab.id}
              className={`sidebar-tab ${activeTab === tab.id ? 'active' : ''}`}
              onClick={() => setActiveTab(tab.id)}
              style={{ animationDelay: `${index * 0.05}s` }}
            >
              <span className="sidebar-tab-icon">{tab.icon}</span>
              <span className="sidebar-tab-label">{tab.label}</span>
            </button>
          ))}
        </nav>

        <div className="sidebar-footer">
          <button
            className="sidebar-theme-toggle"
            onClick={toggleTheme}
            title="Toggle theme (Ctrl+D)"
          >
            {isDark ? '☀️' : '🌙'}
            <span>Toggle Theme</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="main-content">
        <div className="content-wrapper">
          {renderContent()}
        </div>

        <footer className="content-footer">
          <p>Built with ⚡ for developers • API Checker v3.0</p>
          <p style={{ fontSize: '0.75rem', marginTop: '5px', opacity: 0.7 }}>
            Shortcuts: Ctrl+D (Theme) • Ctrl+K (Search) • Ctrl+Enter (Run Test)
          </p>
        </footer>
      </main>
    </div>
  );
}

function App() {
  return (
    <ThemeProvider>
      <CollectionsProvider>
        <AppContent />
      </CollectionsProvider>
    </ThemeProvider>
  );
}

export default App;
