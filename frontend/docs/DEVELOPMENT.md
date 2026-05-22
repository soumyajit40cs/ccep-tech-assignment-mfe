# Frontend Development Guide

Complete guide for developing and extending the MACH Health Platform frontend.

## Table of Contents

- [Project Setup](#project-setup)
- [Component Patterns](#component-patterns)
- [Hook Patterns](#hook-patterns)
- [API Patterns](#api-patterns)
- [Styling Guide](#styling-guide)
- [Common Tasks](#common-tasks)
- [Debugging](#debugging)
- [Performance Tips](#performance-tips)

## Project Setup

### Directory Structure

```
frontend/
├── shell/                    # Host app
│   ├── src/
│   │   ├── App.jsx          # Router + Navigation
│   │   ├── index.jsx        # Entry point
│   │   └── styles/
│   │       └── shell.css
│   ├── public/
│   │   └── index.html
│   ├── webpack.config.js    # Module Federation host
│   ├── .babelrc
│   ├── package.json
│   └── .env.example
│
└── health-mfe/              # Remote micro-frontend
    ├── src/
    │   ├── App.jsx                  # Main app component
    │   ├── index.jsx                # Entry point
    │   ├── services/
    │   │   └── api.js               # API client
    │   ├── hooks/
    │   │   └── index.js             # Custom hooks
    │   ├── components/
    │   │   └── index.js             # Reusable components
    │   └── styles/
    │       └── global.css           # Global styles
    ├── public/
    │   └── index.html
    ├── webpack.config.js    # Module Federation remote
    ├── .babelrc
    ├── package.json
    └── .env.example
```

### Initial Setup

```bash
# 1. Install dependencies in both apps
cd frontend/shell
npm install

cd ../health-mfe
npm install

# 2. Copy environment files
cp .env.example .env

# 3. Verify webpack config
# Check webpack.config.js for correct ports and remotes

# 4. Start development servers
# Terminal 1: Health MFE
cd frontend/health-mfe
npm start

# Terminal 2: Shell App
cd frontend/shell
npm start

# Terminal 3: Backend (if not running)
cd backend
npm start
```

## Component Patterns

### Functional Component Pattern

```jsx
// src/components/index.js
export function MyComponent({ prop1, prop2, onAction }) {
  const [state, setState] = React.useState(null);
  
  const handleClick = () => {
    onAction?.(state);
  };
  
  return (
    <div className="my-component">
      <h2>{prop1}</h2>
      <p>{prop2}</p>
      <button onClick={handleClick} className="btn btn-primary">
        Take Action
      </button>
    </div>
  );
}
```

### Component with Props Validation

```jsx
export function GoalCard({ goal, onEdit, onDelete, onStatusChange }) {
  // Props are expected from parent
  // onEdit, onDelete, onStatusChange are callbacks
  
  if (!goal) return <div className="empty-state">No goal data</div>;
  
  return (
    <div className="card">
      <div className="card-header">
        <h3>{goal.title}</h3>
        <span className="badge">{goal.status}</span>
      </div>
      <div className="card-body">
        {/* Content */}
      </div>
      <div className="card-footer">
        <button onClick={() => onEdit(goal.id)}>Edit</button>
        <button onClick={() => onDelete(goal.id)}>Delete</button>
      </div>
    </div>
  );
}
```

### Modal Component Pattern

```jsx
export function Modal({ title, isOpen, onClose, children }) {
  if (!isOpen) return null;
  
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <h2>{title}</h2>
          <button className="modal-close" onClick={onClose}>×</button>
        </div>
        <div className="modal-body">
          {children}
        </div>
      </div>
    </div>
  );
}

// Usage:
<Modal title="Edit Goal" isOpen={showModal} onClose={() => setShowModal(false)}>
  <GoalForm initialData={goal} onSubmit={handleSubmit} />
</Modal>
```

### Form Component Pattern

```jsx
export function GoalForm({ initialData, onSubmit, loading, error }) {
  const [formData, setFormData] = React.useState(initialData || {
    title: '',
    category: 'fitness',
    startDate: '',
    description: '',
    priority: 'medium'
  });
  
  const [formError, setFormError] = React.useState('');
  
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };
  
  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Validate
    if (!formData.title.trim()) {
      setFormError('Title is required');
      return;
    }
    
    // Clear previous error
    setFormError('');
    
    // Submit
    onSubmit(formData);
  };
  
  return (
    <form className="form" onSubmit={handleSubmit}>
      {error && <div className="alert alert-error">{error}</div>}
      {formError && <div className="alert alert-error">{formError}</div>}
      
      <div className="form-group">
        <label htmlFor="title">Goal Title *</label>
        <input
          id="title"
          name="title"
          type="text"
          value={formData.title}
          onChange={handleChange}
          placeholder="Enter goal title"
          disabled={loading}
          required
        />
      </div>
      
      <div className="form-group">
        <label htmlFor="category">Category *</label>
        <select
          id="category"
          name="category"
          value={formData.category}
          onChange={handleChange}
          disabled={loading}
        >
          <option value="fitness">Fitness</option>
          <option value="nutrition">Nutrition</option>
          <option value="sleep">Sleep</option>
          <option value="mental">Mental Health</option>
        </select>
      </div>
      
      <button 
        type="submit" 
        className="btn btn-primary"
        disabled={loading}
      >
        {loading ? 'Saving...' : 'Submit'}
      </button>
    </form>
  );
}
```

## Hook Patterns

### Custom Hook - Data Fetching

```javascript
// Pattern: useResource hook
export function useHealthGoals() {
  const [goals, setGoals] = React.useState([]);
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState(null);
  const [pagination, setPagination] = React.useState({
    page: 1,
    limit: 10,
    total: 0,
    pages: 0
  });
  
  // Load goals with filters
  const loadGoals = React.useCallback(async (page = 1, filters = {}) => {
    setLoading(true);
    setError(null);
    
    try {
      const result = await healthGoalsAPI.getGoals(page, 10, filters);
      setGoals(result.data);
      setPagination(result.pagination);
    } catch (err) {
      setError(err.message);
      console.error('Failed to load goals:', err);
    } finally {
      setLoading(false);
    }
  }, []);
  
  // Create goal
  const createGoal = React.useCallback(async (data) => {
    try {
      await healthGoalsAPI.createGoal(data);
      // Reload goals to get new one
      await loadGoals(1);
      return { success: true };
    } catch (err) {
      setError(err.message);
      throw err;
    }
  }, [loadGoals]);
  
  // Update goal
  const updateGoal = React.useCallback(async (id, data) => {
    try {
      await healthGoalsAPI.updateGoal(id, data);
      // Reload or update state
      setGoals(prev => prev.map(g => g.id === id ? { ...g, ...data } : g));
      return { success: true };
    } catch (err) {
      setError(err.message);
      throw err;
    }
  }, []);
  
  // Partial update
  const patchGoal = React.useCallback(async (id, updates) => {
    try {
      const result = await healthGoalsAPI.patchGoal(id, updates);
      // Update in state
      setGoals(prev => prev.map(g => g.id === id ? result.data : g));
      return { success: true };
    } catch (err) {
      setError(err.message);
      throw err;
    }
  }, []);
  
  // Delete goal
  const deleteGoal = React.useCallback(async (id) => {
    try {
      await healthGoalsAPI.deleteGoal(id);
      // Remove from state
      setGoals(prev => prev.filter(g => g.id !== id));
      return { success: true };
    } catch (err) {
      setError(err.message);
      throw err;
    }
  }, []);
  
  // Load on mount
  React.useEffect(() => {
    loadGoals(1);
  }, [loadGoals]);
  
  return {
    goals,
    loading,
    error,
    pagination,
    loadGoals,
    createGoal,
    updateGoal,
    patchGoal,
    deleteGoal
  };
}
```

### Generic Async Hook

```javascript
// Pattern: useAsync hook for any async operation
export function useAsync(asyncFunction, immediate = true) {
  const [status, setStatus] = React.useState('idle'); // idle, pending, success, error
  const [value, setValue] = React.useState(null);
  const [error, setError] = React.useState(null);
  
  const execute = React.useCallback(async (...args) => {
    setStatus('pending');
    setValue(null);
    setError(null);
    
    try {
      const result = await asyncFunction(...args);
      setValue(result);
      setStatus('success');
      return result;
    } catch (err) {
      setError(err);
      setStatus('error');
      throw err;
    }
  }, [asyncFunction]);
  
  React.useEffect(() => {
    if (immediate) {
      execute();
    }
  }, [execute, immediate]);
  
  return { execute, status, value, error };
}

// Usage:
const { execute: fetchStats, value: stats, status, error } = useAsync(
  () => healthGoalsAPI.getStatistics(),
  true
);
```

### Custom Hook - Form Handling

```javascript
export function useForm(initialData, onSubmit) {
  const [values, setValues] = React.useState(initialData || {});
  const [errors, setErrors] = React.useState({});
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setValues(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    // Clear error for this field
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      await onSubmit(values);
    } catch (err) {
      setErrors({ submit: err.message });
    } finally {
      setIsSubmitting(false);
    }
  };
  
  const reset = () => {
    setValues(initialData || {});
    setErrors({});
  };
  
  return { values, errors, isSubmitting, handleChange, handleSubmit, reset };
}

// Usage:
const { values, handleChange, handleSubmit } = useForm(
  { title: '', category: 'fitness' },
  async (data) => await createGoal(data)
);
```

## API Patterns

### Service Layer Pattern

```javascript
// health-mfe/src/services/api.js

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:3000';

// Helper function for all requests
const request = async (url, options = {}) => {
  const response = await fetch(url, {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers
    },
    ...options
  });
  
  if (!response.ok) {
    throw {
      status: response.status,
      message: `HTTP ${response.status}`,
      data: await response.json()
    };
  }
  
  return response.json();
};

// Export API object with methods
export const healthGoalsAPI = {
  // GET
  async getGoals(page = 1, limit = 10, filters = {}) {
    const query = new URLSearchParams({
      page,
      limit,
      ...filters
    }).toString();
    return request(`${API_URL}/health-goals?${query}`);
  },
  
  // GET single
  async getGoal(id) {
    return request(`${API_URL}/health-goals/${id}`);
  },
  
  // POST
  async createGoal(data) {
    return request(`${API_URL}/health-goals`, {
      method: 'POST',
      body: JSON.stringify(data)
    });
  },
  
  // PUT (full update)
  async updateGoal(id, data) {
    return request(`${API_URL}/health-goals/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data)
    });
  },
  
  // PATCH (partial update)
  async patchGoal(id, updates) {
    return request(`${API_URL}/health-goals/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(updates)
    });
  },
  
  // DELETE
  async deleteGoal(id) {
    return request(`${API_URL}/health-goals/${id}`, {
      method: 'DELETE'
    });
  },
  
  // Additional endpoints
  async getStatistics() {
    return request(`${API_URL}/health-goals/stats/summary`);
  }
};
```

### Error Handling Pattern

```javascript
// Pattern: Consistent error handling
try {
  await healthGoalsAPI.createGoal(data);
  setSuccessMessage('Goal created successfully');
} catch (error) {
  // error.status: number (200-599)
  // error.message: string
  // error.data: object (server response)
  
  if (error.status === 400) {
    setFieldErrors(error.data.validation);
  } else if (error.status === 401) {
    // Handle auth error
    redirectToLogin();
  } else if (error.status === 500) {
    setError('Server error. Please try again later.');
  } else {
    setError(error.message);
  }
}
```

## Styling Guide

### CSS Class Naming Conventions

Use BEM-like naming for component-specific styles:

```css
/* Component container */
.card { }
.card-header { }
.card-body { }
.card-footer { }

/* Variants */
.card.card-featured { }
.btn.btn-primary { }
.btn.btn-secondary { }

/* States */
.btn:hover { }
.btn:disabled { }
.btn.loading { }

/* Utilities */
.flex { display: flex; }
.flex-center { display: flex; align-items: center; justify-content: center; }
.grid { display: grid; }
.mt-2 { margin-top: 0.5rem; }
```

### Color System

```css
/* In global.css */
:root {
  --primary: #667eea;       /* Main brand color */
  --secondary: #764ba2;     /* Secondary color */
  --success: #4caf50;       /* Success/positive */
  --danger: #f44336;        /* Danger/negative */
  --warning: #ff9800;       /* Warning */
  --info: #2196f3;          /* Information */
  --light: #f5f5f5;         /* Light backgrounds */
  --dark: #333;             /* Dark text */
  --border: #ddd;           /* Border color */
}
```

### Responsive Design

```css
/* Mobile first approach */
.grid {
  grid-template-columns: 1fr;
  gap: 1rem;
}

/* Tablet (768px+) */
@media (min-width: 768px) {
  .grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

/* Desktop (1024px+) */
@media (min-width: 1024px) {
  .grid {
    grid-template-columns: repeat(3, 1fr);
  }
}
```

## Common Tasks

### Task: Add New CRUD Feature

**1. Backend: Add API Endpoint** (skip if already exists)

```javascript
// backend/src/routes.js
router.post('/new-resource', validateNewResource, (req, res) => {
  // Implementation
});
```

**2. Frontend: Add API Service Method**

```javascript
// health-mfe/src/services/api.js
export const healthGoalsAPI = {
  // ... existing methods
  
  async createNewResource(data) {
    return request(`${API_URL}/new-resource`, {
      method: 'POST',
      body: JSON.stringify(data)
    });
  }
};
```

**3. Frontend: Create Custom Hook**

```javascript
// health-mfe/src/hooks/index.js
export function useNewResource() {
  const [items, setItems] = React.useState([]);
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState(null);
  
  const create = React.useCallback(async (data) => {
    setLoading(true);
    try {
      await healthGoalsAPI.createNewResource(data);
      // Reload items
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);
  
  return { items, loading, error, create };
}
```

**4. Frontend: Create Component**

```javascript
// health-mfe/src/components/index.js
export function NewResourceForm({ onSubmit, loading, error }) {
  // Component implementation
}
```

**5. Frontend: Use in App**

```javascript
// health-mfe/src/App.jsx
const { items, create } = useNewResource();

// In JSX:
<NewResourceForm onSubmit={create} loading={false} error={null} />
```

### Task: Add Filtering/Search

```javascript
// 1. Update hook to accept filters
const { loadGoals } = useHealthGoals();

// 2. Call with filters
const handleFilter = (filters) => {
  loadGoals(1, filters); // Reset to page 1
};

// 3. In API service (already implemented):
// getGoals accepts filters param and builds query string
```

### Task: Add Loading State UI

```jsx
// Pattern: Show loading state
{loading && <div className="loading"><span className="spinner"></span>Loading...</div>}

// Pattern: Show empty state
{!loading && goals.length === 0 && (
  <div className="empty-state">
    <p>No goals yet. Create your first goal!</p>
    <button onClick={handleCreate}>Create Goal</button>
  </div>
)}

// Pattern: Show error state
{error && (
  <div className="alert alert-error">
    <strong>Error:</strong> {error}
    <button onClick={retry}>Retry</button>
  </div>
)}
```

### Task: Format Date for Display

```javascript
// Utility function in App.jsx or utils file
const formatDate = (dateString) => {
  return new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  });
};

// Usage:
<span>{formatDate(goal.startDate)}</span>
```

## Debugging

### Enable Source Maps

```javascript
// .babelrc
{
  "env": {
    "development": {
      "sourceMaps": true
    }
  }
}

// webpack.config.js
module.exports = {
  devtool: 'source-map',
  // ...
};
```

### Console Logging Patterns

```javascript
// Log API calls
const result = await healthGoalsAPI.getGoals(1, 10);
console.log('Goals loaded:', result);

// Log state changes
React.useEffect(() => {
  console.log('Goals updated:', goals);
}, [goals]);

// Log errors
} catch (error) {
  console.error('Failed to create goal:', error);
  throw error;
}
```

### React DevTools

1. Install React DevTools browser extension
2. Inspect components in "Components" tab
3. View hooks in "Hooks" tab
4. Check props and state values
5. Time component renders with "Profiler"

### Network Debugging

1. Open DevTools → Network tab
2. Filter by "Fetch/XHR"
3. Check request/response headers
4. Verify API endpoint URLs
5. Check CORS errors

### Module Federation Debugging

```javascript
// In console, check if remote loaded:
console.log(window.healthMfe);

// Check remoteEntry.js loaded:
// DevTools → Network → Filter 'remoteEntry'
```

## Performance Tips

### Optimize Component Renders

```javascript
// 1. Use React.memo for components that don't need frequent updates
export const GoalCard = React.memo(({ goal, onEdit }) => {
  // Component
});

// 2. Use useCallback for stable function references
const handleEdit = React.useCallback((id) => {
  // Handle edit
}, [dependencies]);

// 3. Use useMemo for expensive computations
const totalGoals = React.useMemo(() => {
  return goals.reduce((sum, g) => sum + 1, 0);
}, [goals]);
```

### Optimize API Calls

```javascript
// 1. Debounce search/filter
const [searchTerm, setSearchTerm] = React.useState('');

React.useEffect(() => {
  const timer = setTimeout(() => {
    loadGoals(1, { search: searchTerm });
  }, 300); // Wait 300ms after typing stops
  
  return () => clearTimeout(timer);
}, [searchTerm, loadGoals]);

// 2. Use pagination instead of loading all data
// Load 10 at a time instead of 1000

// 3. Cache responses
const [cache, setCache] = React.useState({});
if (cache[query]) return cache[query];
```

### Bundle Size

```bash
# Analyze bundle
npm run build

# Check sizes
ls -lh dist/

# Use webpack-bundle-analyzer
npm install --save-dev webpack-bundle-analyzer
```

---

For more help, see [Architecture Documentation](./docs/ARCHITECTURE.md) or [Quick Start Guide](./QUICK-START.md)
