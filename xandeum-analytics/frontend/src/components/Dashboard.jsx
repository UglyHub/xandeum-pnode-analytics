import React from 'react';
import { Server, Activity, Globe, TrendingUp, Cpu, HardDrive } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import './Dashboard.css';

const Dashboard = ({ pnodes, overview, lastUpdate }) => {
  // Calculate metrics
  const onlineNodes = pnodes.filter(n => n.online).length;
  const offlineNodes = pnodes.filter(n => !n.online).length;
  
  // Calculate average stats from online nodes
  const onlinePnodes = pnodes.filter(n => n.online && n.stats);
  const avgCPU = onlinePnodes.length > 0 
    ? (onlinePnodes.reduce((sum, n) => sum + (n.stats?.stats?.cpu_percent || 0), 0) / onlinePnodes.length).toFixed(1)
    : 0;
  
  const totalStorage = onlinePnodes.reduce((sum, n) => sum + (n.stats?.file_size || 0), 0);
  const avgUptime = onlinePnodes.length > 0
    ? (onlinePnodes.reduce((sum, n) => sum + (n.stats?.stats?.uptime || 0), 0) / onlinePnodes.length)
    : 0;

  // Version distribution data
  const versionData = overview?.versionDistribution 
    ? Object.entries(overview.versionDistribution).map(([version, count]) => ({
        version,
        count
      }))
    : [];

  // Status distribution for pie chart
  const statusData = [
    { name: 'Online', value: onlineNodes, color: '#10b981' },
    { name: 'Offline', value: offlineNodes, color: '#ef4444' }
  ];

  // Format bytes to readable format
  const formatBytes = (bytes) => {
    if (bytes === 0) return '0 B';
    const k = 1024;
    const sizes = ['B', 'KB', 'MB', 'GB', 'TB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  // Format uptime
  const formatUptime = (seconds) => {
    const days = Math.floor(seconds / 86400);
    const hours = Math.floor((seconds % 86400) / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    return `${days}d ${hours}h ${minutes}m`;
  };

  return (
    <div className="dashboard">
      {/* Stats Grid */}
      <div className="stats-grid fade-in">
        <div className="stat-card glass-card">
          <div className="stat-icon" style={{ color: '#00d4ff' }}>
            <Server size={24} />
          </div>
          <div className="stat-content">
            <div className="stat-value">{pnodes.length}</div>
            <div className="stat-label">Total pNodes</div>
            <div className="stat-detail mono">
              <span className="status-online">{onlineNodes} online</span>
              {' • '}
              <span>{offlineNodes} offline</span>
            </div>
          </div>
        </div>

        <div className="stat-card glass-card">
          <div className="stat-icon" style={{ color: '#10b981' }}>
            <Activity size={24} />
          </div>
          <div className="stat-content">
            <div className="stat-value">{avgCPU}%</div>
            <div className="stat-label">Avg CPU Usage</div>
            <div className="stat-detail mono">
              Network average
            </div>
          </div>
        </div>

        <div className="stat-card glass-card">
          <div className="stat-icon" style={{ color: '#f59e0b' }}>
            <HardDrive size={24} />
          </div>
          <div className="stat-content">
            <div className="stat-value">{formatBytes(totalStorage)}</div>
            <div className="stat-label">Total Storage</div>
            <div className="stat-detail mono">
              Across all nodes
            </div>
          </div>
        </div>

        <div className="stat-card glass-card">
          <div className="stat-icon" style={{ color: '#8b5cf6' }}>
            <TrendingUp size={24} />
          </div>
          <div className="stat-content">
            <div className="stat-value">{formatUptime(avgUptime)}</div>
            <div className="stat-label">Avg Uptime</div>
            <div className="stat-detail mono">
              Network average
            </div>
          </div>
        </div>
      </div>

      {/* Charts Section */}
      <div className="charts-grid">
        {/* Version Distribution */}
        <div className="chart-card glass-card fade-in">
          <h3 className="chart-title">
            <Globe size={20} />
            Version Distribution
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={versionData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" />
              <XAxis 
                dataKey="version" 
                stroke="#9ca3af" 
                style={{ fontFamily: 'JetBrains Mono', fontSize: '12px' }}
              />
              <YAxis 
                stroke="#9ca3af"
                style={{ fontFamily: 'JetBrains Mono', fontSize: '12px' }}
              />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#111827', 
                  border: '1px solid #00d4ff40',
                  borderRadius: '8px',
                  fontFamily: 'JetBrains Mono'
                }}
              />
              <Bar dataKey="count" fill="#00d4ff" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Status Distribution */}
        <div className="chart-card glass-card fade-in">
          <h3 className="chart-title">
            <Activity size={20} />
            Node Status
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={statusData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, value }) => `${name}: ${value}`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
              >
                {statusData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#111827', 
                  border: '1px solid #00d4ff40',
                  borderRadius: '8px',
                  fontFamily: 'JetBrains Mono'
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recent Activity / Top Performers */}
      <div className="activity-section glass-card fade-in">
        <h3 className="section-title">
          <Cpu size={20} />
          Top Performing Nodes (by Uptime)
        </h3>
        <div className="activity-list">
          {onlinePnodes
            .sort((a, b) => (b.stats?.stats?.uptime || 0) - (a.stats?.stats?.uptime || 0))
            .slice(0, 5)
            .map((node, idx) => (
              <div key={node.address} className="activity-item">
                <div className="activity-rank">{idx + 1}</div>
                <div className="activity-details">
                  <div className="mono">{node.address}</div>
                  <div className="activity-meta">
                    <span>v{node.version}</span>
                    <span>•</span>
                    <span>{formatUptime(node.stats?.stats?.uptime || 0)}</span>
                    <span>•</span>
                    <span>{node.stats?.stats?.cpu_percent?.toFixed(1)}% CPU</span>
                  </div>
                </div>
                <div className="activity-badge status-online">
                  ● Online
                </div>
              </div>
            ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
