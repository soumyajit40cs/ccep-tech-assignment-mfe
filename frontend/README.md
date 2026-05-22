# Frontend Documentation

Complete guide to the MACH Health Platform React SPA with Micro Frontends.

## 📋 Table of Contents

- [Architecture](#architecture)
- [Setup](#setup)
- [Running](#running)
- [Features](#features)
- [Component Structure](#component-structure)
- [API Integration](#api-integration)
- [Module Federation](#module-federation)
- [CRUD Operations](#crud-operations)
- [Development](#development)

## 🏗️ Architecture

### Project Structure

```
frontend/
├── shell/                       # Host Application (Shell)
│   ├── src/
│   │   ├── App.jsx             # Main app with routing
│   │   ├── index.jsx           # Entry point
│   │   └── styles/
│   │       └── shell.css       # Navigation styling
│   ├── public/
│   │   └── index.html          # HTML template
│   ├── webpack.config.js       # Webpack with Module Federation
│   └── package.json
│
└── health-mfe/                  # Remote Micro Frontend
    ├── src/
    │   ├── App.jsx             # Main health goals app
    │   ├── index.jsx           # Entry point
    │   ├── services/
    │   │   └── api.js          # API client
    │   ├── hooks/
    │   │   └── index.js        # Custom React hooks
    │   ├── components/
    │   │   └── index.js        # Reusable components
    │   └── styles/
    │       └── global.css      # Global styling
    ├── public/
    │   └── index.html          # HTML template
    ├── webpack.config.js       # Webpack with Module Federation
    └── package.json
```

### Technology Stack

- **React 18** - UI library
- **React Router 6** - Routing (shell app)
- **Webpack 5** - Module bundler
- **Module Federation** - Micro-frontend architecture
- **Babel** - JavaScript transpiler
- **CSS** - Styling (no frameworks, pure CSS)

## 🚀 Setup

### Prerequisites

- Node.js 14+
- npm 6+

### Installation

```bash
# Install shell dependencies
cd frontend/shell
npm install

# Install health-mfe dependencies
cd ../health-mfe
npm install
```

## ▶️ Running

### Start Both Apps (Recommended)

```bash
# Terminal 1: Start Health MFE (Remote)
cd frontend/health-mfe
npm start
# Runs on http://localhost:3002

# Terminal 2: Start Shell App (Host)
cd frontend/shell
npm start
# Runs on http://localhost:3001

# Terminal 3: Start Backend (in another directory)
cd backend
npm start
# Runs on http://localhost:3000
```

### Access Points

- **Shell App**: http://localhost:3001
- **Health MFE**: http://localhost:3002 (standalone)
- **Backend API**: http://localhost:3000
- **Swagger UI**: http://localhost:3000/api-docs

## ✨ Features

### CRUD Operations

All health goals operations fully implemented:

**✅ Create**
- Form with validation
- Required fields: title, category, startDate
- Optional fields: description, targetValue, unit, endDate, priority

**✅ Read**
- List view with pagination
- Detailed goal cards
- Filtering by category and status
- Statistics dashboard

**✅ Update**
- Full update (PUT) - edit all fields
- Partial update (PATCH) - change status, priority, etc.
- Modal-based UI
- Form validation

**✅ Delete**
- Confirmation dialog
- Instant UI update

### Advanced Features

- **Pagination** - Page through goals with limit parameter
- **Filtering** - Filter by category and status
- **Search** - Filter combinations
- **Statistics** - Dashboard with totals and breakdowns
- **Status Management** - Mark goals as active, completed, paused, cancelled
- **Priority Levels** - Low, medium, high priority settings
- **Responsive Design** - Works on desktop and mobile
- **Error Handling** - User-friendly error messages
- **Loading States** - Visual feedback during operations
- **Empty States** - Helpful messages when no data

## 🧩 Component Structure

### Core Components

#### GoalForm
Form for creating and editing health goals
```jsx
<GoalForm 
  initialData={goal}
  onSubmit={handleSubmit}
  loading={isLoading}
  error={error}
/>
```

#### GoalCard
Displays individual goal with actions
```jsx
<GoalCard
  goal={goal}
  onEdit={handleEdit}
  onDelete={handleDelete}
  onStatusChange={handleStatusChange}
/>
```

#### StatsPanel
Shows statistics and breakdown
```jsx
<StatsPanel stats={stats} />
```

#### Modal
Reusable modal component
```jsx
<Modal title="Create Goal" onClose={closeModal}>
  {children}
</Modal>
```

#### Pagination
Navigation through paginated results
```jsx
<Pagination 
  pagination={pagination}
  onPageChange={handlePageChange}
/>
```

#### Alert
User notifications
```jsx
<Alert 
  type="success"
  message="Goal created!"
  onClose={handleClose}
/>
```

## 🔌 API Integration

### API Service Layer

File: `health-mfe/src/services/api.js`

Complete REST client for backend communication:

```javascript
import { healthGoalsAPI } from './services/api';

// Get goals with pagination and filters
const result = await healthGoalsAPI.getGoals(page, limit, { category: 'fitness' });

// Get single goal
const goal = await healthGoalsAPI.getGoal(goalId);

// Create goal
const newGoal = await healthGoalsAPI.createGoal({
  title: "Walk 10k steps",
  category: "fitness",
  startDate: "2026-01-27T00:00:00Z"
});

// Update goal (full)
await healthGoalsAPI.updateGoal(goalId, updatedData);

// Update goal (partial)
await healthGoalsAPI.patchGoal(goalId, { status: 'completed' });

// Delete goal
await healthGoalsAPI.deleteGoal(goalId);

// Get statistics
const stats = await healthGoalsAPI.getStatistics();
```

### Error Handling

```javascript
try {
  const result = await healthGoalsAPI.createGoal(data);
} catch (error) {
  // error.status: HTTP status code
  // error.message: User-friendly message
  // error.data: Response data
}
```

## 🎭 Module Federation

### How It Works

**Shell App (Host)**
- Runs on port 3001
- Loads Health MFE as remote
- Provides shared dependencies (React, React Router)
- Handles navigation

**Health MFE (Remote)**
- Runs on port 3002
- Exposes App component
- Can run standalone
- Uses shared dependencies from host

### Webpack Configuration

Shell webpack.config.js:
```javascript
new ModuleFederationPlugin({
  name: 'shell',
  remotes: {
    healthMfe: 'healthMfe@http://localhost:3002/remoteEntry.js'
  },
  shared: { react: {...}, 'react-dom': {...} }
})
```

Health MFE webpack.config.js:
```javascript
new ModuleFederationPlugin({
  name: 'healthMfe',
  filename: 'remoteEntry.js',
  exposes: { './App': './src/App' },
  shared: { react: {...}, 'react-dom': {...} }
})
```

### Adding New Remotes

To add another micro-frontend:

1. Create new app with Module Federation
2. Add to shell remotes:
```javascript
remotes: {
  healthMfe: 'healthMfe@http://localhost:3002/remoteEntry.js',
  newMfe: 'newMfe@http://localhost:3003/remoteEntry.js'
}
```
3. Load in shell routing
4. Ensure port doesn't conflict

## 🔄 CRUD Operations

### Create Goal

```javascript
// 1. Click "New Goal" button
// 2. Form modal opens
// 3. Fill form fields
// 4. Submit triggers:
const result = await createGoal(formData);

// 5. Goals list reloads
// 6. Statistics refresh
// 7. Success alert shown
```

### Read Goals

```javascript
// On component mount:
useEffect(() => {
  loadGoals(page, filters);
}, []);

// Load with filters:
loadGoals(1, { category: 'fitness', status: 'active' });

// Pagination:
loadGoals(pageNumber, filters);
```

### Update Goal

```javascript
// Option 1: Full update (PUT)
await updateGoal(goalId, {
  title: "New title",
  category: "nutrition",
  startDate: "2026-01-27T00:00:00Z"
  // All required fields must be provided
});

// Option 2: Partial update (PATCH) - recommended for single field
await patchGoal(goalId, { status: 'completed' });
await patchGoal(goalId, { priority: 'high' });

// UI updates immediately
// Goals list reloads
// Statistics refresh
```

### Delete Goal

```javascript
// 1. Click delete button
// 2. Confirmation dialog
// 3. If confirmed:
await deleteGoal(goalId);

// 4. Goal removed from UI
// 5. List updates
// 6. Statistics refresh
```

## 🎓 Development

### Custom Hooks

#### useHealthGoals
Main hook for goals management
```javascript
const {
  goals,           // Array of goal objects
  loading,         // Boolean - is fetching
  error,          // Error message or null
  pagination,     // {page, limit, total, pages}
  loadGoals,      // (page, filters) => Promise
  createGoal,     // (data) => Promise
  updateGoal,     // (id, data) => Promise
  patchGoal,      // (id, updates) => Promise
  deleteGoal,     // (id) => Promise
} = useHealthGoals();
```

#### useGoal
Fetch single goal
```javascript
const { goal, loading, error, refetch } = useGoal(goalId);
```

#### useStatistics
Fetch statistics
```javascript
const { stats, loading, error, refetch } = useStatistics();
```

#### useAsync
Generic async operation handler
```javascript
const { execute, status, value, error } = useAsync(asyncFunction);
```

### Styling

All styles in `styles/global.css` with classes:

```css
/* Components */
.card, .btn, .form-group, .badge, .alert

/* Utilities */
.flex, .flex-between, .grid, .text-center, .mb-2, etc.

/* States */
.loading, .spinner, .empty-state

/* Colors */
Primary: #667eea
Secondary: #764ba2
Success: #4caf50
Danger: #f44336
Warning: #ff9800
```

Add custom styles to `styles/global.css` or component files.

### Adding New Features

Example: Add goal progress tracking

1. **Update API Service**:
```javascript
// In health-mfe/src/services/api.js
async updateProgress(id, progress) {
  return request(`${HEALTH_GOALS_ENDPOINT}/${id}/progress`, {
    method: 'POST',
    body: JSON.stringify({ progress })
  });
}
```

2. **Create Component**:
```jsx
function ProgressBar({ goal, onUpdate }) {
  return (
    <div>
      <input 
        type="range" 
        max="100"
        value={goal.progress}
        onChange={(e) => onUpdate(e.target.value)}
      />
      <span>{goal.progress}%</span>
    </div>
  );
}
```

3. **Use in App**:
```jsx
<ProgressBar 
  goal={goal}
  onUpdate={(progress) => updateProgress(goal.id, progress)}
/>
```

4. **Update Hook**:
```javascript
const updateProgress = useCallback(async (id, progress) => {
  const result = await healthGoalsAPI.updateProgress(id, progress);
  // Update state
}, []);
```

## 📱 Responsive Design

Mobile-friendly breakpoints:

```css
/* Desktop: Full width grid */
.grid { grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); }

/* Tablet (768px and below) */
@media (max-width: 768px) {
  .grid-2 { grid-template-columns: 1fr; }
  .nav-menu { position: absolute; }
  /* etc */
}
```

## 🧪 Testing (Future)

Recommended testing setup:

```bash
# Install testing dependencies
npm install --save-dev jest @testing-library/react @testing-library/jest-dom

# Example test
test('should create a goal', async () => {
  render(<GoalForm onSubmit={handleSubmit} />);
  const titleInput = screen.getByPlaceholderText(/Goal Title/);
  fireEvent.change(titleInput, { target: { value: 'Test Goal' } });
  fireEvent.click(screen.getByText(/Create Goal/));
  expect(handleSubmit).toHaveBeenCalled();
});
```

## 🔗 Environment Variables

Create `.env` files:

```bash
# frontend/health-mfe/.env
REACT_APP_API_URL=http://localhost:3000

# frontend/shell/.env
REACT_APP_MFE_URL=http://localhost:3002
```

Load in code:
```javascript
const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:3000';
```

## 🚀 Production Build

```bash
# Build shell
cd frontend/shell
npm run build
# Creates dist/ folder

# Build health-mfe
cd ../health-mfe
npm run build
# Creates dist/ folder with remoteEntry.js

# Deploy to CDN
# Update remoteEntry.js URL in shell webpack.config.js
```

## 📚 Additional Resources

- [React Docs](https://react.dev)
- [React Router](https://reactrouter.com)
- [Webpack Module Federation](https://webpack.js.org/concepts/module-federation/)
- [Module Federation Examples](https://github.com/module-federation/examples)

---

**Happy coding! 🎉**
