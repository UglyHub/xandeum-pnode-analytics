# 🚀 Xandeum pNode Analytics Platform

> **Comprehensive real-time analytics dashboard for monitoring Xandeum provider nodes (pNodes) network**

A production-grade, full-stack analytics platform built for the Xandeum network bounty. Features real-time pNode discovery, detailed metrics visualization, geographic distribution mapping, and an intuitive modern interface.

![Platform Preview](https://img.shields.io/badge/Status-Production_Ready-success)
![License](https://img.shields.io/badge/License-MIT-blue)
![React](https://img.shields.io/badge/React-18.2-61dafb)
![Node.js](https://img.shields.io/badge/Node.js-18+-green)

## ✨ Key Features

### 🎯 Core Functionality
- **Automatic pNode Discovery** - Uses gossip protocol to discover all pNodes in the network
- **Real-time Monitoring** - Auto-refresh every 30 seconds with manual refresh option
- **Detailed Statistics** - CPU usage, RAM, uptime, storage, network activity for each pNode
- **Geographic Visualization** - Interactive world map showing pNode distribution
- **Version Analytics** - Track pNode software versions across the network

### 💎 Advanced Features
- **Smart Search & Filtering** - Search by address/version, filter by status
- **Flexible Sorting** - Sort nodes by address, uptime, CPU, or version
- **Network Health Dashboard** - Overview metrics and performance charts
- **Top Performers Tracking** - Identify best-performing nodes by uptime
- **Responsive Design** - Works seamlessly on desktop, tablet, and mobile
- **Dark Cyber-Technical Theme** - Distinctive, production-grade UI design

### 🏗️ Architecture Highlights
- **Backend API Proxy** - Solves CORS issues, adds caching for performance
- **BFS Node Discovery** - Efficiently discovers entire network through gossip
- **Geographic IP Lookup** - Automatic location detection for visualization
- **Data Aggregation** - Parallel stats fetching with error handling
- **Modular Components** - Clean, maintainable React architecture

## 📋 Prerequisites

- Node.js 18+ and npm
- At least one accessible Xandeum pNode (or default bootstrap node)
- Modern web browser

## 🚀 Quick Start

### 1. Clone the Repository

```bash
git clone <your-repo-url>
cd xandeum-analytics
```

### 2. Install Dependencies

```bash
# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install
```

### 3. Configure (Optional)

Edit `backend/.env` to add custom pNode endpoints:

```env
PORT=3001
# CUSTOM_PNODES=http://your-node-ip:6000/rpc,http://another-node:6000/rpc
```

### 4. Start the Application

**Terminal 1 - Backend:**
```bash
cd backend
npm start
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```

### 5. Access the Dashboard

Open your browser to: **http://localhost:3000**

## 📁 Project Structure

```
xandeum-analytics/
├── backend/                 # Node.js/Express API server
│   ├── server.js           # Main server with pRPC proxy
│   ├── package.json        # Backend dependencies
│   └── .env                # Configuration (optional)
│
├── frontend/               # React dashboard application
│   ├── src/
│   │   ├── components/    # React components
│   │   │   ├── Dashboard.jsx      # Overview dashboard
│   │   │   ├── NodeList.jsx       # Searchable node list
│   │   │   ├── NodeCard.jsx       # Individual node display
│   │   │   ├── NetworkMap.jsx     # Geographic visualization
│   │   │   └── *.css              # Component styles
│   │   ├── styles/
│   │   │   └── global.css  # Global styles & theme
│   │   ├── App.jsx         # Main application
│   │   ├── App.css         # App layout styles
│   │   └── main.jsx        # React entry point
│   ├── index.html          # HTML template
│   ├── vite.config.js      # Vite configuration
│   └── package.json        # Frontend dependencies
│
└── README.md               # This file
```

## 🎨 Design Philosophy

The platform features a **Cyber-Technical** aesthetic with:
- **Dark theme** with electric blue/cyan accents
- **Animated grid background** representing network connectivity
- **Glassmorphism cards** with glow effects
- **Distinctive typography**: JetBrains Mono (data) + Outfit (headings)
- **Smooth animations** for data updates and interactions
- **Production-grade polish** avoiding generic AI aesthetics

## 🔌 API Endpoints

The backend exposes these REST endpoints:

### `GET /api/pnodes`
Returns basic list of all discovered pNodes

### `GET /api/pnodes/stats`
Returns detailed stats for all pNodes (CPU, RAM, uptime, storage, etc.)

### `GET /api/network/overview`
Returns network summary (total nodes, active count, version distribution)

### `GET /api/network/geo`
Returns geographic data for all pNodes (country, city, coordinates)

### `GET /api/health`
Health check endpoint

## 📊 Features Breakdown

### Dashboard View
- **Network Overview Cards**: Total nodes, avg CPU, total storage, avg uptime
- **Version Distribution Chart**: Bar chart showing pNode versions
- **Status Pie Chart**: Online vs offline nodes
- **Top Performers List**: Best nodes ranked by uptime

### Nodes View
- **Search Box**: Filter by address or version
- **Status Filter**: Show all, online only, or offline only
- **Sort Options**: By address, uptime, CPU, or version
- **Detailed Cards**: Each node shows:
  - Connection status with indicator
  - Version and last seen timestamp
  - CPU usage and RAM consumption
  - Uptime and storage capacity
  - Network stats (packets in/out, active streams)
  - Metadata (pages, total bytes)

### Network Map View
- **Geographic Stats**: Countries, mapped nodes, cities count
- **Visual World Map**: Animated dots showing node locations
- **Country List**: Grouped nodes by country with:
  - Node count per country
  - Cities list
  - Expandable node addresses

## 🛠️ Development

### Backend Development

```bash
cd backend
npm run dev  # Uses nodemon for auto-restart
```

### Frontend Development

```bash
cd frontend
npm run dev  # Vite dev server with HMR
```

### Build for Production

```bash
# Build frontend
cd frontend
npm run build

# Preview production build
npm run preview
```

## 🌐 Deployment Options

### Option 1: Traditional Hosting

1. **Backend**: Deploy to any Node.js hosting (Heroku, Railway, DigitalOcean)
2. **Frontend**: Build and deploy to Vercel, Netlify, or Cloudflare Pages

### Option 2: Docker (Coming Soon)

Docker configuration for containerized deployment.

### Option 3: All-in-One Server

Serve frontend build from Express:

```javascript
// Add to server.js
app.use(express.static(path.join(__dirname, '../frontend/dist')));
```

## 🐛 Troubleshooting

### Backend won't start
- Ensure port 3001 is available
- Check if Node.js version is 18+
- Verify dependencies: `npm install`

### Frontend shows API errors
- Ensure backend is running on port 3001
- Check browser console for CORS errors
- Verify pNode accessibility

### No nodes discovered
- Check if default bootstrap node is accessible
- Try adding custom pNode endpoints in backend/.env
- Verify pNode RPC is enabled on port 6000

### Map shows no nodes
- Geographic data requires successful pNode connection
- IP geolocation API may have rate limits
- Some nodes may not resolve to valid IPs

## 📝 Technical Notes

### pRPC Integration
- Uses JSON-RPC 2.0 over HTTP POST
- Default endpoint: `http://173.212.207.32:6000/rpc`
- Methods used: `get-version`, `get-stats`, `get-pods`

### Performance Optimizations
- 30-second cache on backend for repeated requests
- Parallel API calls using Promise.all
- BFS algorithm for efficient network discovery
- Lazy loading and animation delays for smooth UI

### Security Considerations
- Backend validates all pNode responses
- No sensitive data stored or transmitted
- CORS enabled for frontend-backend communication
- Error handling prevents crashes from bad pNode data

## 🤝 Contributing

This project was built for the Xandeum pNode Analytics bounty. Contributions welcome!

### Development Workflow
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

MIT License - feel free to use and modify

## 🙏 Acknowledgments

- **Xandeum Labs** for creating the scalable storage layer and bounty
- **Solana** ecosystem for the foundation
- Built with modern web technologies and best practices

## 📞 Support

For issues, questions, or feature requests:
- Open a GitHub issue
- Join the Xandeum Discord: https://discord.gg/uqRSmmM5m

---

**Built with ❤️ for the Xandeum Network**

*Empowering decentralized storage analytics*
