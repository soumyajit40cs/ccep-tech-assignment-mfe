# Frontend Architecture

Complete technical architecture of the MACH Health Platform frontend.

## System Overview

```
┌─────────────────────────────────────────────────────────────┐
│                    Browser (Port 3001)                      │
│                                                              │
│  ┌────────────────────────────────────────────────────┐    │
│  │              Shell App (Host)                      │    │
│  │                                                    │    │
│  │  ┌──────────────────────────────────────────────┐ │    │
│  │  │    Router / Navigation                       │ │    │
│  │  │  ┌────────────────────────────────────────┐ │ │    │
│  │  │  │  Suspense Boundary                     │ │ │    │
│  │  │  │  ┌──────────────────────────────────┐ │ │ │    │
│  │  │  │  │   Health MFE Remote              │ │ │ │    │
│  │  │  │  │   (Loaded from :3002)            │ │ │ │    │
│  │  │  │  └──────────────────────────────────┘ │ │ │    │
│  │  │  └────────────────────────────────────────┘ │ │    │
│  │  └──────────────────────────────────────────────┘ │    │
│  │                                                    │    │
│  └────────────────────────────────────────────────────┘    │
│                                                              │
└─────────────────────────────────────────────────────────────┘
                            ↓ (Module Federation)
┌─────────────────────────────────────────────────────────────┐
│                  Health MFE (Port 3002)                     │
│                                                              │
│  ┌────────────────────────────────────────────────────┐    │
│  │              App Component                         │    │
│  │                                                    │    │
│  │  ┌──────────────────────────────────────────────┐ │    │
│  │  │  useHealthGoals Hook (State Management)      │ │    │
│  │  │  ├─ goals[]                                  │ │    │
│  │  │  ├─ loading, error                          │ │    │
│  │  │  └─ CRUD methods                            │ │    │
│  │  └──────────────────────────────────────────────┘ │    │
│  │                       ↓                           │    │
│  │  ┌──────────────────────────────────────────────┐ │    │
│  │  │  Components                                  │ │    │
│  │  │  ├─ GoalForm (Create/Edit)                  │ │    │
│  │  │  ├─ GoalCard (Display)                      │ │    │
│  │  │  ├─ StatsPanel (Analytics)                  │ │    │
│  │  │  ├─ Modal, Alert, Pagination                │ │    │
│  │  │  └─ Filter controls                         │ │    │
│  │  └──────────────────────────────────────────────┘ │    │
│  │                       ↓                           │    │
│  │  ┌──────────────────────────────────────────────┐ │    │
│  │  │  API Service (health-goals API)              │ │    │
│  │  │  ├─ getGoals()                               │ │    │
│  │  │  ├─ createGoal()                             │ │    │
│  │  │  ├─ updateGoal()                             │ │    │
│  │  │  ├─ patchGoal()                              │ │    │
│  │  │  ├─ deleteGoal()                             │ │    │
│  │  │  └─ getStatistics()                          │ │    │
│  │  └──────────────────────────────────────────────┘ │    │
│  │                       ↓                           │    │
│  │  ┌──────────────────────────────────────────────┐ │    │
│  │  │  Global Styles & Utilities                   │ │    │
│  │  │  ├─ Component styles                        │ │    │
│  │  │  ├─ Utility classes                         │ │    │
│  │  │  ├─ Color palette                           │ │    │
│  │  │  └─ Responsive breakpoints                  │ │    │
│  │  └──────────────────────────────────────────────┘ │    │
│  │                                                    │    │
│  └────────────────────────────────────────────────────┘    │
│                                                              │
└─────────────────────────────────────────────────────────────┘
                            ↓ (HTTP)
┌─────────────────────────────────────────────────────────────┐
│              Backend API Server (Port 3000)                 │
│                                                              │
│  ┌────────────────────────────────────────────────────┐    │
│  │  Express.js REST API                              │    │
│  │  ├─ POST   /health-goals                          │    │
│  │  ├─ GET    /health-goals                          │    │
│  │  ├─ GET    /health-goals/:id                      │    │
│  │  ├─ PUT    /health-goals/:id                      │    │
│  │  ├─ PATCH  /health-goals/:id                      │    │
│  │  ├─ DELETE /health-goals/:id                      │    │
│  │  └─ GET    /health-goals/stats/summary            │    │
│  │                                                    │    │
│  │  Joi Validation, Error Handling, Swagger Docs     │    │
│  └────────────────────────────────────────────────────┘    │
│                                                              │
└─────────────────────────────────────────────────────────────┘
```

## Module Federation Architecture

### Webpack Configuration

**Shell (Host) - Port 3001**
```javascript
// webpack.config.js
new ModuleFederationPlugin({
  name: 'shell',
  remotes: {
    healthMfe: 'healthMfe@http://localhost:3002/remoteEntry.js'
  },
  shared: {
    react: { singleton: true, requiredVersion: '^18.2.0' },
    'react-dom': { singleton: true, requiredVersion: '^18.2.0' },
    'react-router-dom': { singleton: true }
  }
})
```

**Health MFE (Remote) - Port 3002**
```javascript
// webpack.config.js
new ModuleFederationPlugin({
  name: 'healthMfe',
  filename: 'remoteEntry.js',
  exposes: {
    './App': './src/App'
  },
  shared: {
    react: { singleton: true, requiredVersion: '^18.2.0' },
    'react-dom': { singleton: true, requiredVersion: '^18.2.0' },
    'react-router-dom': { singleton: true }
  }
})
```

### Loading Mechanism

```javascript
// Shell/App.jsx
const HealthMfeApp = React.lazy(() => import('healthMfe/App'));

<Suspense fallback={<div>Loading...</div>}>
  <HealthMfeApp />
</Suspense>
```

## Data Flow

### Creating a Goal

```
User Input
    ↓
GoalForm Component
    ↓
onSubmit(formData)
    ↓
useHealthGoals.createGoal(data)
    ↓
API Service - POST /health-goals
    ↓
Backend Validation & Storage
    ↓
Response with new goal
    ↓
Update goals state
    ↓
Component re-renders
    ↓
UI shows new goal + success alert
```

### Updating a Goal (PATCH - Status Change)

```
User clicks status button
    ↓
onStatusChange(goalId, newStatus)
    ↓
useHealthGoals.patchGoal(id, {status})
    ↓
API Service - PATCH /health-goals/:id
    ↓
Backend partial update
    ↓
Response with updated goal
    ↓
Update specific goal in state
    ↓
Component re-renders
    ↓
UI shows updated status
```

### Deleting a Goal

```
User clicks delete
    ↓
Confirmation dialog
    ↓
onConfirm()
    ↓
useHealthGoals.deleteGoal(id)
    ↓
API Service - DELETE /health-goals/:id
    ↓
Backend removes goal
    ↓
Response { success: true }
    ↓
Remove from goals state
    ↓
Component re-renders
    ↓
UI removes goal card
```

## State Management

### Custom Hooks Pattern

No Redux/Context needed - using custom hooks for simplicity:

```
App Component
    ↓
useHealthGoals() - Main state management
    ├─ useState(goals, loading, error, pagination)
    ├─ useCallback(loadGoals, createGoal, etc.)
    └─ useEffect(load on mount)
    
useGoal(id) - Single goal fetch
    ├─ useState(goal, loading, error)
    └─ useEffect(fetch by id)

useStatistics() - Stats aggregation
    ├─ useState(stats, loading, error)
    └─ useEffect(fetch stats)

useAsync() - Generic async handler
    ├─ Manages: data, loading, error
    └─ Generic pattern for any async operation
```

## Component Hierarchy

```
App (Health MFE)
├─ Header/Title
├─ Filters Container
│  ├─ Category Filter
│  └─ Status Filter
├─ Action Buttons
│  └─ New Goal Button
├─ Main Content
│  ├─ StatsPanel
│  │  ├─ Total Stats
│  │  └─ Category Breakdown
│  ├─ Goals Grid
│  │  └─ GoalCard (repeated)
│  │     ├─ Title & Description
│  │     ├─ Progress Indicators
│  │     └─ Action Buttons
│  │        ├─ Edit
│  │        ├─ Delete
│  │        └─ Status Change
│  └─ Pagination Controls
│     ├─ Previous Button
│     ├─ Page Info
│     └─ Next Button
├─ Modals
│  ├─ Modal (Create/Edit)
│  │  └─ GoalForm
│  └─ Confirmation Modal (Delete)
└─ Alerts
   ├─ Success Alert
   ├─ Error Alert
   └─ Loading Indicator
```

## API Service Layer

### Request/Response Pattern

```javascript
// Health API Service Pattern
const request = async (url, options) => {
  try {
    const response = await fetch(url, {
      headers: { 'Content-Type': 'application/json' },
      ...options
    });
    
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    
    return response.json();
  } catch (error) {
    throw {
      status: error.status || 'NETWORK_ERROR',
      message: error.message,
      data: error.data
    };
  }
};

// Each API method wraps the request
export const healthGoalsAPI = {
  async getGoals(page = 1, limit = 10, filters = {}) {
    const query = new URLSearchParams({
      page,
      limit,
      ...filters
    }).toString();
    return request(`${API_URL}/health-goals?${query}`);
  },
  
  async createGoal(data) {
    return request(`${API_URL}/health-goals`, {
      method: 'POST',
      body: JSON.stringify(data)
    });
  }
  // ... etc
};
```

## Styling Architecture

### CSS Organization

```css
/* Color Palette */
:root {
  --primary: #667eea;
  --secondary: #764ba2;
  --success: #4caf50;
  --danger: #f44336;
  --warning: #ff9800;
}

/* Component Classes */
.card { /* Card container */ }
.card-title { /* Card heading */ }
.card-body { /* Card content */ }
.btn { /* Base button */ }
.btn-primary { /* Primary button */ }
.form-group { /* Form field container */ }
.input, .textarea, .select { /* Form inputs */ }

/* Utilities */
.flex { display: flex; }
.grid { display: grid; }
.mb-2 { margin-bottom: 0.5rem; }
.text-center { text-align: center; }
.loading { pointer-events: none; opacity: 0.6; }

/* Responsive */
@media (max-width: 768px) {
  /* Mobile styles */
}
```

## Performance Considerations

### Optimization Techniques

1. **Lazy Loading**
   - Health MFE loaded on demand via Module Federation
   - Uses React.lazy() with Suspense

2. **Pagination**
   - Goals fetched in chunks (default 10 per page)
   - Reduces memory usage and API calls

3. **Error Boundaries**
   - Suspense for async loading
   - Try-catch in API calls
   - User-friendly error messages

4. **Code Splitting**
   - Each MFE is separate bundle
   - Shell app is separate bundle
   - Webpack Module Federation handles distribution

## Development Workflow

### Adding New Features

1. **API Endpoint** (backend)
   - Add route to backend
   - Add Joi validation
   - Update Swagger docs

2. **API Service** (frontend)
   - Add method to healthGoalsAPI
   - Include error handling
   - Export function

3. **Custom Hook** (frontend)
   - Create useFeatureName hook
   - Manage state with useState/useCallback
   - Use API service

4. **Component** (frontend)
   - Create functional component
   - Use custom hook
   - Render with styling

5. **App Integration** (frontend)
   - Import and use component
   - Add to JSX structure
   - Test in browser

## Testing Architecture

### Recommended Testing Strategy

```javascript
// Unit Test: Hook
test('useHealthGoals fetches goals', async () => {
  const { result } = renderHook(() => useHealthGoals());
  expect(result.current.goals).toBeDefined();
});

// Component Test
test('GoalCard renders goal data', () => {
  const goal = { id: 1, title: 'Test' };
  const { getByText } = render(<GoalCard goal={goal} />);
  expect(getByText('Test')).toBeInTheDocument();
});

// Integration Test
test('Create goal flow', async () => {
  render(<App />);
  fireEvent.click(screen.getByText('New Goal'));
  fireEvent.change(screen.getByPlaceholderText('Goal Title'), 
    { target: { value: 'Test' } });
  fireEvent.click(screen.getByText('Create Goal'));
  expect(await screen.findByText('Goal created!')).toBeInTheDocument();
});
```

## Security Considerations

1. **Environment Variables**
   - Never commit .env files
   - Use .env.example as template
   - API URLs configurable per environment

2. **API Communication**
   - All requests go through API service
   - Error responses don't expose sensitive data
   - Validate all user input on backend

3. **XSS Prevention**
   - React auto-escapes content
   - Use textContent for user input display
   - No dangerouslySetInnerHTML

4. **CORS**
   - Backend must allow requests from frontend origin
   - Configured in Express middleware

## Deployment Architecture

### Development
```
localhost:3001 (Shell) → localhost:3002 (Health MFE) → localhost:3000 (API)
```

### Production
```
cdn.example.com/shell/ → cdn.example.com/health-mfe/ → api.example.com
```

### Build Process
```
npm run build
  ↓
Generates dist/ with static assets
  ↓
Shell includes: index.html + bundle.js + shell.css
  ↓
Health MFE includes: remoteEntry.js + bundle.js + global.css
  ↓
Upload to CDN
  ↓
Update remote URLs in shell webpack config
```

---

See [Frontend README](./README.md) for detailed documentation.
