require('dotenv').config();
const express = require('express');
const cors = require('cors');
const axios = require('axios');
const NodeCache = require('node-cache');

const app = express();
const PORT = process.env.PORT || 3001;

// Cache with 30 second TTL (balances freshness with performance)
const cache = new NodeCache({ stdTTL: 30 });

// Middleware
app.use(cors());
app.use(express.json());

// Default pNode endpoints to try
// The bootstrap node and some public nodes
const DEFAULT_PNODES = [
  'http://173.212.207.32:6000/rpc',  // Default bootstrap node
  'http://127.0.0.1:6000/rpc',       // Local node if available
];

// Helper function to make pRPC calls
async function callPRPC(endpoint, method, params = null) {
  const payload = {
    jsonrpc: "2.0",
    method: method,
    id: 1
  };
  if (params) payload.params = params;

  try {
    const response = await axios.post(endpoint, payload, {
      headers: { 'Content-Type': 'application/json' },
      timeout: 5000 // 5 second timeout
    });
    return response.data;
  } catch (error) {
    throw new Error(`pRPC call failed: ${error.message}`);
  }
}

// Helper to get IP location data (for geo-visualization)
async function getLocationFromIP(ip) {
  try {
    // Remove port if present
    const cleanIP = ip.split(':')[0];
    
    // Use ip-api.com free API (no key required)
    const response = await axios.get(`http://ip-api.com/json/${cleanIP}?fields=status,country,countryCode,region,city,lat,lon,isp`, {
      timeout: 3000
    });
    
    if (response.data.status === 'success') {
      return {
        country: response.data.country,
        countryCode: response.data.countryCode,
        region: response.data.region,
        city: response.data.city,
        lat: response.data.lat,
        lon: response.data.lon,
        isp: response.data.isp
      };
    }
  } catch (error) {
    console.error('IP location lookup failed:', error.message);
  }
  return null;
}

// Discover all pNodes in the network by querying gossip
async function discoverAllPNodes() {
  const cacheKey = 'all_pnodes';
  const cached = cache.get(cacheKey);
  if (cached) return cached;

  const discoveredPNodes = new Map();
  const toCheck = [...DEFAULT_PNODES];
  const checked = new Set();

  // BFS to discover all pNodes through gossip
  while (toCheck.length > 0 && checked.size < 100) { // Limit to 100 for safety
    const endpoint = toCheck.shift();
    if (checked.has(endpoint)) continue;
    checked.add(endpoint);

    try {
      const result = await callPRPC(endpoint, 'get-pods');
      if (result.result && result.result.pods) {
        for (const pod of result.result.pods) {
          const podEndpoint = `http://${pod.address.replace(':9001', ':6000')}/rpc`;
          if (!discoveredPNodes.has(pod.address)) {
            discoveredPNodes.set(pod.address, {
              ...pod,
              endpoint: podEndpoint
            });
            toCheck.push(podEndpoint);
          }
        }
      }
    } catch (error) {
      console.error(`Failed to query ${endpoint}:`, error.message);
    }
  }

  const allPNodes = Array.from(discoveredPNodes.values());
  cache.set(cacheKey, allPNodes);
  return allPNodes;
}

// API Routes

// Get all pNodes with basic info
app.get('/api/pnodes', async (req, res) => {
  try {
    const pnodes = await discoverAllPNodes();
    res.json({ success: true, pnodes, count: pnodes.length });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Get detailed stats for all pNodes
app.get('/api/pnodes/stats', async (req, res) => {
  try {
    const pnodes = await discoverAllPNodes();
    
    // Fetch stats for each pNode in parallel
    const statsPromises = pnodes.map(async (pnode) => {
      try {
        const [statsResult, versionResult] = await Promise.all([
          callPRPC(pnode.endpoint, 'get-stats'),
          callPRPC(pnode.endpoint, 'get-version')
        ]);
        
        return {
          address: pnode.address,
          version: versionResult.result?.version || pnode.version,
          last_seen: pnode.last_seen,
          last_seen_timestamp: pnode.last_seen_timestamp,
          stats: statsResult.result || null,
          online: true
        };
      } catch (error) {
        return {
          address: pnode.address,
          version: pnode.version,
          last_seen: pnode.last_seen,
          last_seen_timestamp: pnode.last_seen_timestamp,
          stats: null,
          online: false,
          error: error.message
        };
      }
    });

    const allStats = await Promise.all(statsPromises);
    
    res.json({ success: true, pnodes: allStats, count: allStats.length });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Get network overview/summary
app.get('/api/network/overview', async (req, res) => {
  try {
    const pnodes = await discoverAllPNodes();
    
    // Calculate network metrics
    const totalNodes = pnodes.length;
    const now = Date.now() / 1000;
    const recentlyActive = pnodes.filter(p => 
      p.last_seen_timestamp && (now - p.last_seen_timestamp) < 300 // Active in last 5 min
    ).length;

    // Get version distribution
    const versionCounts = {};
    pnodes.forEach(p => {
      const v = p.version || 'unknown';
      versionCounts[v] = (versionCounts[v] || 0) + 1;
    });

    res.json({
      success: true,
      overview: {
        totalNodes,
        recentlyActive,
        versionDistribution: versionCounts,
        lastUpdated: new Date().toISOString()
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Get geographic distribution of pNodes
app.get('/api/network/geo', async (req, res) => {
  try {
    const pnodes = await discoverAllPNodes();
    
    // Get location for each unique IP
    const geoPromises = pnodes.map(async (pnode) => {
      const ip = pnode.address.split(':')[0];
      const location = await getLocationFromIP(ip);
      return {
        address: pnode.address,
        version: pnode.version,
        last_seen_timestamp: pnode.last_seen_timestamp,
        location
      };
    });

    const geoData = await Promise.all(geoPromises);
    
    res.json({ success: true, nodes: geoData });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Xandeum Analytics Backend running on port ${PORT}`);
  console.log(`📊 API available at http://localhost:${PORT}/api`);
});
