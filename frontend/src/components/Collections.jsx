import React, { useState } from 'react';
import { useCollections } from '../context/CollectionsContext';
import toast from 'react-hot-toast';

function Collections({ onSelectEndpoint }) {
  const { collections, addToCollection, removeFromCollection, updateCollection, clearCollections } = useCollections();
  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({});
  const [showAddForm, setShowAddForm] = useState(false);
  const [newEndpoint, setNewEndpoint] = useState({
    name: '',
    url: '',
    method: 'GET',
    apiKey: ''
  });

  const handleAdd = () => {
    if (!newEndpoint.url) {
      toast.error('URL is required');
      return;
    }
    addToCollection(newEndpoint);
    toast.success('Endpoint added to collection!');
    setNewEndpoint({ name: '', url: '', method: 'GET', apiKey: '' });
    setShowAddForm(false);
  };

  const handleDelete = (id) => {
    if (window.confirm('Remove this endpoint from collection?')) {
      removeFromCollection(id);
      toast.success('Endpoint removed');
    }
  };

  const handleEdit = (endpoint) => {
    setEditingId(endpoint.id);
    setEditForm(endpoint);
  };

  const handleUpdate = () => {
    updateCollection(editingId, editForm);
    toast.success('Endpoint updated');
    setEditingId(null);
  };

  const handleTest = (endpoint) => {
    onSelectEndpoint(endpoint);
    toast.success('Loaded into tester!');
  };

  const handleExport = () => {
    const dataStr = JSON.stringify(collections, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'api-collections.json';
    link.click();
    toast.success('Collections exported!');
  };

  const handleImport = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const imported = JSON.parse(event.target.result);
        if (Array.isArray(imported)) {
          imported.forEach(endpoint => addToCollection(endpoint));
          toast.success(`Imported ${imported.length} endpoints!`);
        }
      } catch (error) {
        toast.error('Invalid JSON file');
      }
    };
    reader.readAsText(file);
  };

  return (
    <div className="card">
      <div className="dashboard-header">
        <h2>📁 Endpoint Collections</h2>
        <div style={{ display: 'flex', gap: '10px' }}>
          <button
            className="btn btn-secondary"
            onClick={() => setShowAddForm(!showAddForm)}
            style={{ marginTop: 0, width: 'auto', padding: '8px 16px' }}
          >
            ➕ Add New
          </button>
          {collections.length > 0 && (
            <>
              <button
                className="btn btn-secondary"
                onClick={handleExport}
                style={{ marginTop: 0, width: 'auto', padding: '8px 16px' }}
              >
                📤 Export
              </button>
              <label className="btn btn-secondary" style={{ marginTop: 0, width: 'auto', padding: '8px 16px', cursor: 'pointer' }}>
                📥 Import
                <input type="file" accept=".json" onChange={handleImport} style={{ display: 'none' }} />
              </label>
            </>
          )}
        </div>
      </div>

      {showAddForm && (
        <div className="result-box" style={{ marginBottom: '20px' }}>
          <h3 style={{ marginBottom: '15px' }}>Add New Endpoint</h3>
          <div className="input-group">
            <label>Name (Optional)</label>
            <input
              type="text"
              placeholder="My API Endpoint"
              value={newEndpoint.name}
              onChange={(e) => setNewEndpoint({ ...newEndpoint, name: e.target.value })}
            />
          </div>
          <div className="input-group">
            <label>URL</label>
            <input
              type="text"
              placeholder="https://api.example.com/endpoint"
              value={newEndpoint.url}
              onChange={(e) => setNewEndpoint({ ...newEndpoint, url: e.target.value })}
            />
          </div>
          <div className="input-group">
            <label>Method</label>
            <select value={newEndpoint.method} onChange={(e) => setNewEndpoint({ ...newEndpoint, method: e.target.value })}>
              <option value="GET">GET</option>
              <option value="POST">POST</option>
              <option value="PUT">PUT</option>
              <option value="DELETE">DELETE</option>
              <option value="PATCH">PATCH</option>
            </select>
          </div>
          <div className="input-group">
            <label>API Key (Optional)</label>
            <input
              type="password"
              placeholder="Your API key"
              value={newEndpoint.apiKey}
              onChange={(e) => setNewEndpoint({ ...newEndpoint, apiKey: e.target.value })}
            />
          </div>
          <div style={{ display: 'flex', gap: '10px' }}>
            <button className="btn btn-primary" onClick={handleAdd}>Save</button>
            <button className="btn btn-secondary" onClick={() => setShowAddForm(false)}>Cancel</button>
          </div>
        </div>
      )}

      {collections.length === 0 ? (
        <div className="empty-state">
          <div style={{ fontSize: '3rem', marginBottom: '10px' }}>📁</div>
          <p>No saved endpoints yet.</p>
          <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>
            Click "Add New" to start building your collection!
          </p>
        </div>
      ) : (
        <div className="collections-grid">
          {collections.map((endpoint) => (
            <div key={endpoint.id} className="collection-item">
              {editingId === endpoint.id ? (
                <div className="edit-form">
                  <input
                    type="text"
                    value={editForm.name}
                    onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                    placeholder="Name"
                    style={{ marginBottom: '8px' }}
                  />
                  <input
                    type="text"
                    value={editForm.url}
                    onChange={(e) => setEditForm({ ...editForm, url: e.target.value })}
                    placeholder="URL"
                    style={{ marginBottom: '8px' }}
                  />
                  <select
                    value={editForm.method}
                    onChange={(e) => setEditForm({ ...editForm, method: e.target.value })}
                    style={{ marginBottom: '8px' }}
                  >
                    <option value="GET">GET</option>
                    <option value="POST">POST</option>
                    <option value="PUT">PUT</option>
                    <option value="DELETE">DELETE</option>
                    <option value="PATCH">PATCH</option>
                  </select>
                  <div style={{ display: 'flex', gap: '5px' }}>
                    <button className="btn btn-primary" onClick={handleUpdate} style={{ padding: '6px 12px', fontSize: '0.85rem' }}>
                      Save
                    </button>
                    <button className="btn btn-secondary" onClick={() => setEditingId(null)} style={{ padding: '6px 12px', fontSize: '0.85rem' }}>
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <div className="collection-header">
                    <span className={`method-badge method-${endpoint.method.toLowerCase()}`}>
                      {endpoint.method}
                    </span>
                    <div className="collection-name">{endpoint.name || 'Unnamed'}</div>
                  </div>
                  <div className="collection-url">{endpoint.url}</div>
                  <div className="collection-meta">
                    Added: {new Date(endpoint.createdAt).toLocaleDateString()}
                  </div>
                  <div className="collection-actions">
                    <button className="icon-btn" onClick={() => handleTest(endpoint)} title="Test">
                      ▶️
                    </button>
                    <button className="icon-btn" onClick={() => handleEdit(endpoint)} title="Edit">
                      ✏️
                    </button>
                    <button className="icon-btn" onClick={() => handleDelete(endpoint.id)} title="Delete">
                      🗑️
                    </button>
                  </div>
                </>
              )}
            </div>
          ))}
        </div>
      )}

      {collections.length > 0 && (
        <button
          className="btn btn-secondary"
          onClick={() => {
            if (window.confirm('Clear all collections?')) {
              clearCollections();
              toast.success('Collections cleared');
            }
          }}
          style={{ marginTop: '20px' }}
        >
          🗑️ Clear All Collections
        </button>
      )}
    </div>
  );
}

export default Collections;
