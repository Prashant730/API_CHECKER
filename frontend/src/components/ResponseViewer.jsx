import React, { useState } from 'react';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus, vs } from 'react-syntax-highlighter/dist/esm/styles/prism';
import { useTheme } from '../context/ThemeContext';
import toast from 'react-hot-toast';

function ResponseViewer({ response, contentType = 'application/json' }) {
  const { isDark } = useTheme();
  const [view, setView] = useState('pretty'); // 'pretty' or 'raw'
  const [searchTerm, setSearchTerm] = useState('');

  if (!response) {
    return (
      <div className="empty-state" style={{ padding: '40px' }}>
        <div style={{ fontSize: '3rem', marginBottom: '10px' }}>📄</div>
        <p>No response to display</p>
      </div>
    );
  }

  const getLanguage = () => {
    if (contentType.includes('json')) return 'json';
    if (contentType.includes('xml')) return 'xml';
    if (contentType.includes('html')) return 'html';
    if (contentType.includes('javascript')) return 'javascript';
    return 'text';
  };

  const formatResponse = () => {
    try {
      if (typeof response === 'string') {
        if (contentType.includes('json')) {
          return JSON.stringify(JSON.parse(response), null, 2);
        }
        return response;
      }
      return JSON.stringify(response, null, 2);
    } catch (e) {
      return String(response);
    }
  };

  const formattedResponse = formatResponse();
  const language = getLanguage();

  const copyToClipboard = () => {
    navigator.clipboard.writeText(formattedResponse);
    toast.success('Response copied to clipboard!');
  };

  const downloadResponse = () => {
    const blob = new Blob([formattedResponse], { type: contentType });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `response.${language === 'json' ? 'json' : 'txt'}`;
    link.click();
    toast.success('Response downloaded!');
  };

  const highlightSearch = (text) => {
    if (!searchTerm) return text;
    const regex = new RegExp(`(${searchTerm})`, 'gi');
    return text.split(regex).map((part, i) =>
      regex.test(part) ? `**${part}**` : part
    ).join('');
  };

  const filteredResponse = searchTerm
    ? formattedResponse.split('\n').filter(line =>
        line.toLowerCase().includes(searchTerm.toLowerCase())
      ).join('\n')
    : formattedResponse;

  return (
    <div className="response-viewer">
      <div className="response-toolbar">
        <div className="toolbar-left">
          <button
            className={`toolbar-btn ${view === 'pretty' ? 'active' : ''}`}
            onClick={() => setView('pretty')}
          >
            ✨ Pretty
          </button>
          <button
            className={`toolbar-btn ${view === 'raw' ? 'active' : ''}`}
            onClick={() => setView('raw')}
          >
            📝 Raw
          </button>
        </div>
        <div className="toolbar-right">
          <input
            type="text"
            placeholder="Search in response..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
          <button className="toolbar-btn" onClick={copyToClipboard} title="Copy">
            📋
          </button>
          <button className="toolbar-btn" onClick={downloadResponse} title="Download">
            💾
          </button>
        </div>
      </div>

      <div className="response-content">
        {view === 'pretty' ? (
          <SyntaxHighlighter
            language={language}
            style={isDark ? vscDarkPlus : vs}
            customStyle={{
              margin: 0,
              borderRadius: '0 0 8px 8px',
              fontSize: '0.85rem',
              maxHeight: '500px'
            }}
            showLineNumbers
          >
            {filteredResponse}
          </SyntaxHighlighter>
        ) : (
          <pre className="raw-response">{filteredResponse}</pre>
        )}
      </div>

      <div className="response-stats">
        <span>Size: {new Blob([formattedResponse]).size} bytes</span>
        <span>Lines: {formattedResponse.split('\n').length}</span>
        <span>Type: {language.toUpperCase()}</span>
      </div>
    </div>
  );
}

export default ResponseViewer;
