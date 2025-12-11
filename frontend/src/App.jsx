import React, { useState, useEffect } from 'react';
import StatusChecker from './components/StatusChecker';
import LoadTester from './components/LoadTester';
import PricingDetector from './components/PricingDetector';
import SecurityChecker from './components/SecurityChecker';
import BatchTester from './components/BatchTester';
import History from './components/History';

function App() {
  const [activeTab, setActiveTab] = useState('status');
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  const tabs = [
    { id: 'status', label: 'Status Check', icon: '🔍' },
    { id: 'load', label: 'Load Test', icon: '⚡'},
    { id: 'pricing', label: 'Pricing', icon: '💰' },
    { id: 'security', label: 'Security', icon: '🔒' },
    { id: 'batch', label: 'Batch Test', icon: '📊' },
    { id: 'history', label: 'History', icon: '📜' }
  ];

  const renderContent = () => {
    const components = {
      status: <StatusChecker />,
      load: <LoadTester />,
      pricing: <PricingDetector />,
      security: <SecurityChecker />,
      batch: <BatchTester />,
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
      {/* Animated Background */}
      <div className="bg-animation">
        <div className="bg-gradient"></div>
        <div className="bg-grid"></div>
        <div className="floating-orb orb-1"></div>
        <div className="floating-orb orb-2"></div>
        <div className="floating-orb orb-3"></div>
      </div>

      <header className="header">
        <div className="header-icon">
          <svg viewBox="0 0 100 100" className="header-logo-svg">
            <circle cx="50" cy="50" r="50" fill="#1a9b8c"/>
            <polygon points="55,15 30,55 45,55 40,85 70,42 52,42" fill="white"/>
          </svg>
        </div>
        <h1>API Checker Tool</h1>
        <p>Professional API Testing, Monitoring & Analysis Platform</p>
        <div className="header-stats">
          <div className="stat-item">
            <span className="stat-value">6</span>
            <span className="stat-label">Tools</span>
          </div>
          <div className="stat-divider"></div>
          <div className="stat-item">
            <span className="stat-value">∞</span>
            <span className="stat-label">APIs</span>
          </div>
          <div className="stat-divider"></div>
          <div className="stat-item">
            <span className="stat-value">24/7</span>
            <span className="stat-label">Monitoring</span>
          </div>
        </div>
      </header>

      <nav className="tabs-container">
        <div className="tabs">
          {tabs.map((tab, index) => (
            <button
              key={tab.id}
              className={`tab ${activeTab === tab.id ? 'active' : ''}`}
              onClick={() => setActiveTab(tab.id)}
              style={{ animationDelay: `${index * 0.05}s` }}
            >
              <span className="tab-icon">{tab.icon}</span>
              <span className="tab-label">{tab.label}</span>
            </button>
          ))}
        </div>
      </nav>

      <main className="dashboard">
        {renderContent()}
      </main>

      <footer className="footer">
        <p>Built with ⚡ for developers • API Checker v2.0</p>
      </footer>
    </div>
  );
}

export default App;
