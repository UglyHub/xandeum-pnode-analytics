import React, { useState, useMemo } from 'react';
import { Search, Filter, ArrowUpDown } from 'lucide-react';
import NodeCard from './NodeCard';
import './NodeList.css';

const NodeList = ({ pnodes }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all'); // all, online, offline
  const [sortBy, setSortBy] = useState('address'); // address, uptime, cpu, version

  // Filter and sort nodes
  const filteredNodes = useMemo(() => {
    let filtered = [...pnodes];

    // Apply search filter
    if (searchTerm) {
      filtered = filtered.filter(node => 
        node.address.toLowerCase().includes(searchTerm.toLowerCase()) ||
        node.version.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Apply status filter
    if (filterStatus !== 'all') {
      filtered = filtered.filter(node => 
        filterStatus === 'online' ? node.online : !node.online
      );
    }

    // Apply sorting
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'uptime':
          return (b.stats?.stats?.uptime || 0) - (a.stats?.stats?.uptime || 0);
        case 'cpu':
          return (a.stats?.stats?.cpu_percent || 0) - (b.stats?.stats?.cpu_percent || 0);
        case 'version':
          return (a.version || '').localeCompare(b.version || '');
        case 'address':
        default:
          return a.address.localeCompare(b.address);
      }
    });

    return filtered;
  }, [pnodes, searchTerm, filterStatus, sortBy]);

  return (
    <div className="node-list-container">
      {/* Controls */}
      <div className="controls-bar glass-card fade-in">
        <div className="search-box">
          <Search size={18} />
          <input
            type="text"
            placeholder="Search by address or version..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="filter-group">
          <Filter size={18} />
          <select 
            value={filterStatus} 
            onChange={(e) => setFilterStatus(e.target.value)}
          >
            <option value="all">All Nodes</option>
            <option value="online">Online Only</option>
            <option value="offline">Offline Only</option>
          </select>
        </div>

        <div className="sort-group">
          <ArrowUpDown size={18} />
          <select 
            value={sortBy} 
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="address">Address</option>
            <option value="uptime">Uptime</option>
            <option value="cpu">CPU Usage</option>
            <option value="version">Version</option>
          </select>
        </div>
      </div>

      {/* Results count */}
      <div className="results-info fade-in mono">
        Showing {filteredNodes.length} of {pnodes.length} nodes
      </div>

      {/* Node Grid */}
      <div className="nodes-grid">
        {filteredNodes.length > 0 ? (
          filteredNodes.map((node, idx) => (
            <NodeCard 
              key={node.address} 
              node={node} 
              index={idx}
            />
          ))
        ) : (
          <div className="no-results">
            <p>No nodes found matching your criteria</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default NodeList;
