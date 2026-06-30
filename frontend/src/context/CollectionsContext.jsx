import React, { createContext, useContext, useState, useEffect } from 'react';

const CollectionsContext = createContext();

export function CollectionsProvider({ children }) {
  const [collections, setCollections] = useState(() => {
    const saved = localStorage.getItem('apiCollections');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('apiCollections', JSON.stringify(collections));
  }, [collections]);

  const addToCollection = (endpoint) => {
    const newEndpoint = {
      id: Date.now(),
      url: endpoint.url,
      method: endpoint.method || 'GET',
      name: endpoint.name || endpoint.url,
      apiKey: endpoint.apiKey || '',
      createdAt: new Date().toISOString()
    };
    setCollections([...collections, newEndpoint]);
    return newEndpoint;
  };

  const removeFromCollection = (id) => {
    setCollections(collections.filter(e => e.id !== id));
  };

  const updateCollection = (id, updates) => {
    setCollections(collections.map(e => e.id === id ? { ...e, ...updates } : e));
  };

  const clearCollections = () => {
    setCollections([]);
  };

  return (
    <CollectionsContext.Provider value={{
      collections,
      addToCollection,
      removeFromCollection,
      updateCollection,
      clearCollections
    }}>
      {children}
    </CollectionsContext.Provider>
  );
}

export function useCollections() {
  const context = useContext(CollectionsContext);
  if (!context) {
    throw new Error('useCollections must be used within CollectionsProvider');
  }
  return context;
}
