# Quick Start Guide

Get the MACH Health Platform running in 5 minutes.

## Prerequisites

- Node.js 14+ ([Download](https://nodejs.org))
- npm 6+ (included with Node.js)
- Backend running on port 3000

## 1️⃣ Setup Backend (if not already running)

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Start server
npm start
# Runs on http://localhost:3000
```

## 2️⃣ Setup Frontend - Health MFE (Remote)

```bash
# Navigate to health-mfe
cd frontend/health-mfe

# Install dependencies
npm install

# Copy environment file
cp .env.example .env

# Start development server
npm start
# Runs on http://localhost:3002
# Keep this terminal running

# ✅ Health MFE is ready
```

## 3️⃣ Setup Frontend - Shell App (Host)

In a **new terminal window**:

```bash
# Navigate to shell app
cd frontend/shell

# Install dependencies
npm install

# Copy environment file
cp .env.example .env

# Start development server
npm start
# Runs on http://localhost:3001
# Keep this terminal running

# ✅ Shell app is ready
```

## 4️⃣ Access Application

Open your browser:

```
http://localhost:3001
```

You should see:
- Navigation bar at top
- "Health Goals" section loaded from Health MFE
- Fully functional CRUD interface

## 5️⃣ Test CRUD Operations

### Create a Goal
1. Click "New Goal" button
2. Fill in form:
   - Title: "Walk 10k steps"
   - Category: "Fitness"
   - Start Date: Today
   - Priority: High
3. Click "Create Goal"
4. See success notification
5. Goal appears in list

### Read Goals
- See list on page load
- Filter by category dropdown
- Filter by status dropdown
- Click next/previous for pagination

### Update a Goal
1. Click "Edit" on any goal card
2. Modal opens with current data
3. Change fields (e.g., status to "Completed")
4. Click "Save"
5. Goal updates immediately

### Delete a Goal
1. Click "Delete" on any goal card
2. Confirm in dialog
3. Goal removed from list

## 📂 Port Overview

| Service | Port | URL |
|---------|------|-----|
| Backend API | 3000 | http://localhost:3000 |
| Health MFE | 3002 | http://localhost:3002 |
| Shell App | 3001 | http://localhost:3001 |
| Swagger Docs | 3000 | http://localhost:3000/api-docs |

## 🛠️ Available Commands

### Health MFE
```bash
cd frontend/health-mfe

npm start              # Start dev server
npm run build          # Build for production
npm run serve          # Serve production build
```

### Shell App
```bash
cd frontend/shell

npm start              # Start dev server
npm run build          # Build for production
npm run serve          # Serve production build
```

## 🐛 Troubleshooting

### "Can't connect to backend"
- Ensure backend is running: `cd backend && npm start`
- Check .env file has `REACT_APP_API_URL=http://localhost:3000`

### "Failed to load remote"
- Ensure Health MFE is running on port 3002
- Check browser console for CORS errors
- Verify no port conflicts

### "Port already in use"
Kill the process on that port:
```bash
# macOS/Linux
lsof -i :3001
kill -9 <PID>

# Or use different port
PORT=3011 npm start
```

### "Module not found errors"
```bash
# Clear node_modules and reinstall
rm -rf node_modules
npm install
```

### "Blank page or no styles"
- Hard refresh: `Cmd+Shift+R` (Mac) or `Ctrl+Shift+R` (Windows)
- Check browser console for JavaScript errors

## 📚 Next Steps

1. **Read Full Documentation**: See [frontend/README.md](./README.md)
2. **Backend Documentation**: See [backend/README.md](../backend/README.md)
3. **API Reference**: Visit http://localhost:3000/api-docs
4. **Explore Components**: Check `frontend/health-mfe/src/components/index.js`
5. **Custom Hooks**: Check `frontend/health-mfe/src/hooks/index.js`

## 🎉 You're Ready!

Start managing health goals with a modern React SPA and Module Federation!

For detailed setup, see [Frontend README](./README.md)
