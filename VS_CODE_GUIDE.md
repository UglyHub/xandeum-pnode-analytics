# 💻 VS Code Setup Guide - Xandeum Analytics

## ✅ Yes, VS Code is Perfect!

VS Code is the **recommended** editor for this project. Here's your complete setup guide.

---

## 🚀 Quick Setup in VS Code

### Step 1: Open Project in VS Code

**Option A - Drag & Drop:**
1. Download/extract the `xandeum-analytics` folder
2. Drag the folder onto VS Code icon
3. It opens as a workspace

**Option B - File Menu:**
1. File → Open Folder
2. Navigate to `xandeum-analytics`
3. Click "Open"

**Option C - Command Line:**
```bash
cd path/to/xandeum-analytics
code .
```

---

## 📁 What You'll See in VS Code

Your Explorer sidebar will show:
```
XANDEUM-ANALYTICS
├── 📁 backend
│   ├── server.js
│   ├── package.json
│   └── .env
├── 📁 frontend
│   ├── 📁 src
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
├── 📄 README.md
├── 📄 GITHUB_GUIDE.md
├── 📄 WINNING_STRATEGY.md
└── 📄 QUICK_START.md
```

---

## 🔧 Recommended VS Code Extensions

### Essential (Install These):

1. **ES7+ React/Redux/React-Native snippets**
   - ID: `dsznajder.es7-react-js-snippets`
   - Why: React component shortcuts

2. **ESLint** (Optional but good)
   - ID: `dbaeumer.vscode-eslint`
   - Why: Code quality

3. **Prettier** (Optional)
   - ID: `esbenp.prettier-vscode`
   - Why: Auto-formatting

### Install Extensions:
1. Click Extensions icon (left sidebar) or press `Ctrl+Shift+X` (Windows) / `Cmd+Shift+X` (Mac)
2. Search for extension name
3. Click "Install"

---

## 🎯 Running the Project in VS Code

### Method 1: Integrated Terminal (RECOMMENDED)

**Step 1: Open Two Terminals**

1. Press `` Ctrl+` `` (backtick) to open terminal
2. Click the **"+"** button to create second terminal
3. Or: Terminal → New Terminal

You'll now have:
- Terminal 1 → Backend
- Terminal 2 → Frontend

**Step 2: Start Backend (Terminal 1)**
```bash
cd backend
npm install
npm start
```

You should see:
```
🚀 Xandeum Analytics Backend running on port 3001
📊 API available at http://localhost:3001/api
```

**Step 3: Start Frontend (Terminal 2)**

Click on Terminal 2 tab, then:
```bash
cd frontend
npm install
npm run dev
```

You should see:
```
  VITE v5.0.8  ready in XXX ms

  ➜  Local:   http://localhost:3000/
  ➜  press h to show help
```

**Step 4: Open Browser**
- Click the `http://localhost:3000` link (Ctrl+Click / Cmd+Click)
- Or manually go to: http://localhost:3000

🎉 **You should see your dashboard!**

---

### Method 2: VS Code Tasks (Advanced)

Create `.vscode/tasks.json`:
```json
{
  "version": "2.0.0",
  "tasks": [
    {
      "label": "Start Backend",
      "type": "shell",
      "command": "cd backend && npm start",
      "isBackground": true,
      "problemMatcher": []
    },
    {
      "label": "Start Frontend",
      "type": "shell",
      "command": "cd frontend && npm run dev",
      "isBackground": true,
      "problemMatcher": []
    },
    {
      "label": "Start All",
      "dependsOn": ["Start Backend", "Start Frontend"],
      "problemMatcher": []
    }
  ]
}
```

Then: Terminal → Run Task → Start All

---

## 🎨 VS Code Tips for This Project

### Split Editor View

1. **View Code & Browser Side-by-Side:**
   - Drag browser window to half screen
   - VS Code on other half
   - See changes in real-time

2. **Split VS Code Editors:**
   - Right-click file tab → "Split Right"
   - View multiple files at once
   - Example: `App.jsx` and `Dashboard.jsx` side-by-side

### Quick Navigation

**Keyboard Shortcuts:**
- `Ctrl+P` → Quick file open (type filename)
- `Ctrl+Shift+F` → Search across all files
- `Ctrl+B` → Toggle sidebar
- `Ctrl+J` → Toggle terminal
- `F2` → Rename symbol

**Breadcrumbs:**
- Click breadcrumb trail at top
- Navigate folder structure quickly

---

## 🔍 Exploring the Code in VS Code

### Backend Files (Start Here)

1. **Open `backend/server.js`:**
   - See the complete API implementation
   - BFS network discovery algorithm
   - pRPC integration

2. **Key Functions to Review:**
   - `callPRPC()` → Makes pRPC calls
   - `discoverAllPNodes()` → Network discovery
   - `getLocationFromIP()` → Geographic lookup

### Frontend Files

1. **Open `frontend/src/App.jsx`:**
   - Main application structure
   - Navigation logic
   - State management

2. **Components to Explore:**
   - `components/Dashboard.jsx` → Overview page
   - `components/NodeList.jsx` → Node list with search
   - `components/NodeCard.jsx` → Individual node display
   - `components/NetworkMap.jsx` → Geographic visualization

3. **Styles:**
   - `styles/global.css` → Theme and animations
   - Each component has its own CSS file

---

## 🐛 Debugging in VS Code

### View Backend Logs

In Terminal 1 (backend), you'll see:
```
🚀 Xandeum Analytics Backend running on port 3001
Failed to query http://...: Connection refused
...
```

### View Frontend Console

1. Open DevTools in browser (F12)
2. Console tab shows errors/logs
3. Network tab shows API calls

### Common Issues & Solutions

**Port Already in Use:**
```bash
# Find process using port
lsof -i :3001  # For backend
lsof -i :3000  # For frontend

# Kill it
kill -9 <PID>
```

**Module Not Found:**
```bash
# Reinstall dependencies
cd backend  # or frontend
rm -rf node_modules package-lock.json
npm install
```

**API Errors:**
- Check Terminal 1 (backend) for error messages
- Verify backend is running on port 3001
- Check browser console (F12) for detailed errors

---

## 📝 Editing & Customization in VS Code

### Want to Change Colors?

1. Open `frontend/src/styles/global.css`
2. Find `:root` section at top
3. Change CSS variables:
```css
--accent-primary: #00d4ff;  /* Change this! */
--accent-secondary: #0096ff; /* And this! */
```

### Want to Modify Features?

**Add More Stats:**
1. Open `backend/server.js`
2. Find `/api/network/overview` endpoint
3. Add your calculations

**Change Dashboard Layout:**
1. Open `frontend/src/components/Dashboard.jsx`
2. Modify the grid structure
3. Add/remove stat cards

### IntelliSense & Autocomplete

VS Code will show:
- ✅ Function suggestions
- ✅ Component props
- ✅ CSS class names
- ✅ Import paths

Just start typing and press `Tab` to accept!

---

## 📦 Installing Dependencies in VS Code

### First Time Setup:

**Terminal 1:**
```bash
cd backend
npm install
```

**Terminal 2:**
```bash
cd frontend
npm install
```

You'll see progress in the terminal. Takes 1-2 minutes per folder.

### What Gets Installed?

**Backend:**
- express (web server)
- axios (HTTP requests)
- cors (API access)
- node-cache (performance)

**Frontend:**
- react (UI framework)
- recharts (charts/graphs)
- axios (API calls)
- lucide-react (icons)

---

## 🌐 Testing in VS Code

### Live Development:

1. **Make Changes:**
   - Edit any `.jsx` or `.css` file
   - Save with `Ctrl+S`

2. **Auto-Reload:**
   - Frontend: Hot reload (instant)
   - Backend: Restart with `rs` in terminal

3. **See Results:**
   - Browser updates automatically
   - Check for errors in terminal

### Testing Different Views:

1. Dashboard: Click "Dashboard" in header
2. Nodes: Click "Nodes" in header  
3. Map: Click "Network Map" in header

Try search, filters, sorting!

---

## 📤 GitHub Integration in VS Code

### Built-in Git Support:

1. **Source Control Icon** (left sidebar) or `Ctrl+Shift+G`
2. See all changed files
3. Stage files with "+"
4. Write commit message
5. Click ✓ to commit

### Following the GITHUB_GUIDE.md:

**Instead of Terminal:**
```bash
git add README.md
git commit -m "message"
```

**Use VS Code:**
1. Click Source Control icon
2. Stage files (click + next to file)
3. Write message in box at top
4. Click ✓ Commit button
5. Click "..." → Push

**Recommended: Use Terminal for GitHub**
- Follow GITHUB_GUIDE.md exactly
- Copy/paste commands from guide
- More control over strategic commits

---

## 🎯 VS Code Workflow for This Project

### Daily Development:

1. **Open VS Code**
2. **Open Folder** → xandeum-analytics
3. **Open 2 Terminals** (Ctrl+`)
4. **Terminal 1:** `cd backend && npm start`
5. **Terminal 2:** `cd frontend && npm run dev`
6. **Open Browser** → localhost:3000
7. **Make Changes** → Edit files
8. **Test** → See changes live
9. **Commit** → Use Source Control or terminal

### Before Submitting:

1. **Test Everything Works:**
   - All three views load
   - Search/filters work
   - No console errors

2. **Check Code Quality:**
   - No `console.log()` spam
   - Files are saved
   - Comments are clear

3. **Follow GITHUB_GUIDE.md:**
   - Strategic commits
   - Professional messages
   - Push to GitHub

---

## 🚀 VS Code Shortcuts Cheat Sheet

### Essential:
- `Ctrl+P` → Open file
- `Ctrl+Shift+P` → Command palette
- `Ctrl+` ` → Toggle terminal
- `Ctrl+B` → Toggle sidebar
- `Ctrl+/` → Comment line
- `Ctrl+S` → Save file
- `Ctrl+Shift+F` → Search all files

### Windows/Linux vs Mac:
Replace `Ctrl` with `Cmd` on Mac

---

## 💡 Pro Tips

### 1. Use Multiple Terminals
- Terminal 1: Backend (always running)
- Terminal 2: Frontend (always running)
- Terminal 3: Git commands
- Terminal 4: Testing/misc

### 2. Workspace Settings
Create `.vscode/settings.json`:
```json
{
  "editor.formatOnSave": true,
  "editor.tabSize": 2,
  "files.autoSave": "afterDelay"
}
```

### 3. Zen Mode
- `Ctrl+K Z` → Distraction-free coding
- Press `Esc` twice to exit

### 4. Color Theme
- `Ctrl+K Ctrl+T` → Change theme
- Try "Dark+ (default dark)" or "One Dark Pro"

---

## ✅ Checklist: Am I Ready?

Before starting development:
- [ ] VS Code installed and updated
- [ ] Node.js 18+ installed (`node --version`)
- [ ] Project folder opened in VS Code
- [ ] Can see file tree in Explorer
- [ ] Can open integrated terminal
- [ ] Extensions installed (optional)

Before submitting:
- [ ] Backend runs without errors
- [ ] Frontend displays correctly
- [ ] Tested all three views
- [ ] No console errors
- [ ] Followed GITHUB_GUIDE.md
- [ ] Pushed to GitHub

---

## 🎉 You're All Set!

VS Code is perfect for this project because:
- ✅ Integrated terminal (run backend + frontend)
- ✅ IntelliSense for React/JavaScript
- ✅ Built-in Git integration
- ✅ File explorer and search
- ✅ Live editing with hot reload
- ✅ Debugging tools
- ✅ Extensions for React

**Start with:**
1. Open project in VS Code
2. Follow QUICK_START.md
3. Use integrated terminal
4. Develop with confidence!

---

## 📞 Need Help?

- **VS Code Docs:** https://code.visualstudio.com/docs
- **Keyboard Shortcuts:** Help → Keyboard Shortcuts Reference
- **Project Docs:** README.md, QUICK_START.md

**You've got everything you need to win! 🏆**

Good luck with the bounty! 🚀
