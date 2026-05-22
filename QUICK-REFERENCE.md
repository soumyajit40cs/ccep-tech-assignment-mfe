# Quick Reference Card

## 🚀 Get Started (5 minutes)

```bash
# Terminal 1: Backend
cd backend && npm install && npm start

# Terminal 2: Frontend - Health MFE
cd frontend/health-mfe && npm install && npm start

# Terminal 3: Frontend - Shell App
cd frontend/shell && npm install && npm start

# Then open: http://localhost:3001
```

## 🔗 Important Links

| What | Where |
|------|-------|
| **Get Started** | [QUICK-START.md](./frontend/QUICK-START.md) |
| **Complete Guide** | [README.md](./README.md) |
| **Architecture** | [ARCHITECTURE.md](./frontend/docs/ARCHITECTURE.md) |
| **Development** | [DEVELOPMENT.md](./frontend/docs/DEVELOPMENT.md) |
| **Documentation Index** | [INDEX.md](./INDEX.md) |
| **API Docs** | http://localhost:3000/api-docs |

## 🌐 Ports & URLs

| Service | Port | URL |
|---------|------|-----|
| **Backend API** | 3000 | http://localhost:3000 |
| **Shell App** | 3001 | http://localhost:3001 |
| **Health MFE** | 3002 | http://localhost:3002 |
| **Swagger Docs** | 3000 | http://localhost:3000/api-docs |

## 📁 Key Files

### Backend
| File | Purpose |
|------|---------|
| `routes.js` | API endpoints (7 routes) |
| `models.js` | HealthGoal data model |
| `validation.js` | Joi validation schemas |
| `database.js` | Data persistence |

### Frontend - Health MFE
| File | Purpose | Lines |
|------|---------|-------|
| `src/App.jsx` | Main CRUD app | 200+ |
| `src/services/api.js` | HTTP client | 115 |
| `src/hooks/index.js` | State management | 210 |
| `src/components/index.js` | React components | 370 |
| `src/styles/global.css` | Styling | 500+ |

### Frontend - Shell
| File | Purpose |
|------|---------|
| `src/App.jsx` | Router + Navigation |
| `src/styles/shell.css` | Shell styling |
| `webpack.config.js` | Module Federation host |

## 🎯 CRUD Operations

### Create
```javascript
// Button click
const result = await createGoal({
  title: "Walk 10k steps",
  category: "fitness",
  startDate: "2026-01-27T00:00:00Z"
});
```

### Read
```javascript
// List with pagination
const result = await getGoals(page, limit, filters);
// Single goal
const goal = await getGoal(goalId);
```

### Update
```javascript
// Full update (PUT)
await updateGoal(goalId, updatedData);
// Partial update (PATCH)
await patchGoal(goalId, { status: 'completed' });
```

### Delete
```javascript
await deleteGoal(goalId);
```

## 📊 API Endpoints

```
POST   /health-goals              # Create
GET    /health-goals              # List (with pagination)
GET    /health-goals/:id          # Single
PUT    /health-goals/:id          # Full update
PATCH  /health-goals/:id          # Partial update
DELETE /health-goals/:id          # Delete
GET    /health-goals/stats/summary # Stats
```

## 🎨 Component API

### GoalForm
```jsx
<GoalForm 
  initialData={goal}
  onSubmit={handleSubmit}
  loading={isLoading}
  error={error}
/>
```

### GoalCard
```jsx
<GoalCard
  goal={goal}
  onEdit={handleEdit}
  onDelete={handleDelete}
  onStatusChange={handleStatusChange}
/>
```

### Modal
```jsx
<Modal title="Title" isOpen={true} onClose={closeModal}>
  Content here
</Modal>
```

### Alert
```jsx
<Alert type="success" message="Done!" onClose={close} />
```

## 🪝 Custom Hooks API

### useHealthGoals
```javascript
const {
  goals,           // Array of goals
  loading,         // Boolean
  error,          // Error message
  pagination,     // {page, limit, total, pages}
  loadGoals,      // (page, filters) => Promise
  createGoal,     // (data) => Promise
  updateGoal,     // (id, data) => Promise
  patchGoal,      // (id, updates) => Promise
  deleteGoal,     // (id) => Promise
} = useHealthGoals();
```

### useGoal
```javascript
const { goal, loading, error, refetch } = useGoal(goalId);
```

### useStatistics
```javascript
const { stats, loading, error, refetch } = useStatistics();
```

### useAsync
```javascript
const { execute, status, value, error } = useAsync(asyncFn, immediate);
```

## 🎨 CSS Classes

### Components
```css
.card             /* Card container */
.btn, .btn-primary, .btn-danger
.form-group       /* Form field container */
.badge            /* Status badges */
.alert, .alert-success, .alert-error
.modal, .modal-overlay
.pagination
```

### Utilities
```css
.flex             /* Flexbox container */
.grid             /* CSS Grid container */
.text-center      /* Center text */
.mb-2, .mt-1      /* Margin utilities */
.loading          /* Disabled state */
.spinner          /* Loading spinner */
.empty-state      /* No data state */
```

## 🔍 Filtering

### By Category
```javascript
loadGoals(1, { category: 'fitness' });
// Options: fitness, nutrition, mental-health, sleep, hydration, other
```

### By Status
```javascript
loadGoals(1, { status: 'active' });
// Options: active, completed, paused, cancelled
```

### Combined
```javascript
loadGoals(1, { category: 'fitness', status: 'active' });
```

## 🧪 Common Tasks

### Add a Feature
1. Update API service (`api.js`)
2. Create/update hook (`hooks/index.js`)
3. Create component (`components/index.js`)
4. Use in `App.jsx`

### Change Port
```bash
PORT=3011 npm start  # Health MFE or Shell App
```

### Debug API Calls
```javascript
console.log('API call:', response);
```

### Check Module Federation
```javascript
console.log(window.healthMfe);  // In shell browser console
```

## ❌ Troubleshooting

### Port Already in Use
```bash
lsof -i :3001
kill -9 <PID>
```

### Dependencies Not Installed
```bash
rm -rf node_modules
npm install
```

### Module Not Found
- Check imports are correct
- Check file names match
- Restart dev server

### Blank Page
- Hard refresh: Cmd+Shift+R or Ctrl+Shift+R
- Check browser console
- Check network tab

### CORS Error
- Ensure backend is running
- Check API URL in .env
- Verify webpack remotes config

## 📚 Documentation Quick Links

| Topic | File |
|-------|------|
| Setup | [QUICK-START.md](./frontend/QUICK-START.md) |
| Features | [README.md](./frontend/README.md) |
| Architecture | [ARCHITECTURE.md](./frontend/docs/ARCHITECTURE.md) |
| Patterns | [DEVELOPMENT.md](./frontend/docs/DEVELOPMENT.md) |
| Full Index | [INDEX.md](./INDEX.md) |

## ✅ Checklist Before Going Live

- [ ] Both frontend apps running
- [ ] Backend running on 3000
- [ ] Can create a goal
- [ ] Can read/list goals
- [ ] Can edit a goal
- [ ] Can delete a goal
- [ ] Pagination works
- [ ] Filters work
- [ ] Statistics show
- [ ] Responsive on mobile
- [ ] No console errors
- [ ] .env files configured
- [ ] Documentation reviewed

## 🚀 Next Steps

1. ✅ Run all 3 servers
2. ✅ Test CRUD operations
3. ✅ Read documentation
4. ✅ Study code
5. ⏭️ Add authentication
6. ⏭️ Add tests
7. ⏭️ Deploy to production

---

**Keep this card handy!** Print it or bookmark [INDEX.md](./INDEX.md) for full documentation.

Last Updated: January 27, 2026
