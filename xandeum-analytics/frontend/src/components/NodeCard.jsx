import React from 'react';
import { Server, Activity, Clock, Cpu, HardDrive, Wifi, WifiOff } from 'lucide-react';
import './NodeCard.css';

const NodeCard = ({ node, index }) => {
  const formatBytes = (bytes) => {
    if (!bytes || bytes === 0) return '0 B';
    const k = 1024;
    const sizes = ['B', 'KB', 'MB', 'GB', 'TB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const formatUptime = (seconds) => {
    if (!seconds) return 'N/A';
    const days = Math.floor(seconds / 86400);
    const hours = Math.floor((seconds % 86400) / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    if (days > 0) return `${days}d ${hours}h`;
    if (hours > 0) return `${hours}h ${minutes}m`;
    return `${minutes}m`;
  };

  const formatLastSeen = (timestamp) => {
    if (!timestamp) return 'Unknown';
    const now = Date.now() / 1000;
    const diff = now - timestamp;
    
    if (diff < 60) return 'Just now';
    if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
    if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
    return `${Math.floor(diff / 86400)}d ago`;
  };

  const stats = node.stats?.stats;
  const metadata = node.stats?.metadata;

  return (
    <div 
      className={`node-card glass-card fade-in ${node.online ? 'online' : 'offline'}`}
      style={{ animationDelay: `${index * 0.05}s` }}
    >
      {/* Header */}
      <div className="node-header">
        <div className="node-status-indicator">
          {node.online ? (
            <Wifi className="status-online" size={20} />
          ) : (
            <WifiOff className="status-offline" size={20} />
          )}
        </div>
        <div className="node-info">
          <div className="node-address mono">{node.address}</div>
          <div className="node-version">
            <Server size={14} />
            v{node.version}
          </div>
        </div>
      </div>

      {/* Last Seen */}
      <div className="node-last-seen">
        <Clock size={14} />
        <span>Last seen: {formatLastSeen(node.last_seen_timestamp)}</span>
      </div>

      {/* Stats Grid */}
      {node.online && stats ? (
        <div className="node-stats">
          <div className="stat-item">
            <div className="stat-icon">
              <Cpu size={16} />
            </div>
            <div>
              <div className="stat-label">CPU</div>
              <div className="stat-value">{stats.cpu_percent?.toFixed(1)}%</div>
            </div>
          </div>

          <div className="stat-item">
            <div className="stat-icon">
              <Activity size={16} />
            </div>
            <div>
              <div className="stat-label">RAM</div>
              <div className="stat-value">
                {formatBytes(stats.ram_used)} / {formatBytes(stats.ram_total)}
              </div>
            </div>
          </div>

          <div className="stat-item">
            <div className="stat-icon">
              <Clock size={16} />
            </div>
            <div>
              <div className="stat-label">Uptime</div>
              <div className="stat-value">{formatUptime(stats.uptime)}</div>
            </div>
          </div>

          <div className="stat-item">
            <div className="stat-icon">
              <HardDrive size={16} />
            </div>
            <div>
              <div className="stat-label">Storage</div>
              <div className="stat-value">{formatBytes(node.stats.file_size)}</div>
            </div>
          </div>

          {/* Network Stats */}
          <div className="stat-item full-width">
            <div className="network-stats">
              <div>
                <span className="network-label">Packets In:</span>
                <span className="mono">{stats.packets_received || 0}/s</span>
              </div>
              <div>
                <span className="network-label">Packets Out:</span>
                <span className="mono">{stats.packets_sent || 0}/s</span>
              </div>
              <div>
                <span className="network-label">Streams:</span>
                <span className="mono">{stats.active_streams || 0}</span>
              </div>
            </div>
          </div>

          {/* Metadata */}
          {metadata && (
            <div className="stat-item full-width metadata">
              <div className="metadata-item">
                <span>Pages:</span>
                <span className="mono">{metadata.total_pages?.toLocaleString() || 0}</span>
              </div>
              <div className="metadata-item">
                <span>Bytes:</span>
                <span className="mono">{formatBytes(metadata.total_bytes)}</span>
              </div>
            </div>
          )}
        </div>
      ) : (
        <div className="node-offline-message">
          <WifiOff size={24} />
          <p>Node is currently offline or unreachable</p>
        </div>
      )}
    </div>
  );
};

export default NodeCard;
