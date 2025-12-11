import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Activity, Server, Globe, RefreshCw, AlertCircle } from 'lucide-react';
import './styles/global.css';
import './App.css';
import Dashboard from './components/Dashboard';
import NodeList from './components/NodeList';
import NetworkMap from './components/NetworkMap';

function App() {
  const [view, setView] = useState('dashboard');
  const [pnodes, setPnodes] = useState([]);
  const [overview, setOverview] = useState(null);
  const [geoData, setGeoData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [lastUpdate, setLastUpdate] = useState(null);
  const [autoRefresh, setAutoRefresh] = useState(true);

  // Fetch all data
  const fetchData = async () => {
    try {
      setError(null);
      
      // Fetch in parallel
      const [nodesRes, overviewRes, geoRes] = await Promise.all([
        axios.get('/api/pnodes/stats'),
        axios.get('/api/network/overview'),
        axios.get('/api/network/geo')
      ]);

      setPnodes(nodesRes.data.pnodes || []);
      setOverview(overviewRes.data.overview);
      setGeoData(geoRes.data.nodes || []);
      setLastUpdate(new Date());
      setLoading(false);
    } catch (err) {
      console.error('Error fetching data:', err);
      setError(err.message);
      setLoading(false);
    }
  };

  // Initial load
  useEffect(() => {
    fetchData();
  }, []);

  // Auto-refresh every 30 seconds
  useEffect(() => {
    if (!autoRefresh) return;
    
    const interval = setInterval(() => {
      fetchData();
    }, 30000);

    return () => clearInterval(interval);
  }, [autoRefresh]);

  // Manual refresh
  const handleRefresh = () => {
    setLoading(true);
    fetchData();
  };

  return (
    <div className="app">
      {/* Header */}
      <header className="header">
        <div className="header-content">
          <div className="header-left">
            <div className="logo">
              <Server className="logo-icon" size={32} />
              <div>
                <h1 className="logo-text">Xandeum Analytics</h1>
                <p className="logo-subtitle">pNode Network Explorer</p>
              </div>
            </div>
          </div>
          
          <nav className="nav">
            <button 
              className={`nav-btn ${view === 'dashboard' ? 'active' : ''}`}
              onClick={() => setView('dashboard')}
            >
              <Activity size={18} />
              Dashboard
            </button>
            <button 
              className={`nav-btn ${view === 'nodes' ? 'active' : ''}`}
              onClick={() => setView('nodes')}
            >
              <Server size={18} />
              Nodes
            </button>
            <button 
              className={`nav-btn ${view === 'map' ? 'active' : ''}`}
              onClick={() => setView('map')}
            >
              <Globe size={18} />
              Network Map
            </button>
          </nav>

          <div className="header-right">
            <button 
              className={`refresh-btn ${loading ? 'spinning' : ''}`}
              onClick={handleRefresh}
              disabled={loading}
            >
              <RefreshCw size={18} />
            </button>
            <button 
              className={`auto-refresh-toggle ${autoRefresh ? 'active' : ''}`}
              onClick={() => setAutoRefresh(!autoRefresh)}
              title={autoRefresh ? 'Auto-refresh ON' : 'Auto-refresh OFF'}
            >
              <Activity size={18} />
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="main-content">
        {error && (
          <div className="error-banner fade-in">
            <AlertCircle size={20} />
            <span>Error loading data: {error}</span>
            <button onClick={handleRefresh}>Retry</button>
          </div>
        )}

        {loading && !pnodes.length ? (
          <div className="loading-container">
            <div className="loading-spinner"></div>
            <p>Discovering pNodes in the network...</p>
          </div>
        ) : (
          <>
            {view === 'dashboard' && (
              <Dashboard 
                pnodes={pnodes} 
                overview={overview}
                lastUpdate={lastUpdate}
              />
            )}
            {view === 'nodes' && (
              <NodeList pnodes={pnodes} />
            )}
            {view === 'map' && (
              <NetworkMap geoData={geoData} />
            )}
          </>
        )}
      </main>

      {/* Footer */}
      <footer className="footer">
        <p className="mono">
          {lastUpdate && `Last updated: ${lastUpdate.toLocaleTimeString()}`}
          {' • '}
          <span className={pnodes.length > 0 ? 'status-online' : ''}>
            {pnodes.length} pNodes discovered
          </span>
        </p>
        <p>Built for Xandeum Network • Open Source</p>
      </footer>
    </div>
  );
}

export default App;
