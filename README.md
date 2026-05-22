# CCEP MACH Microservice Exercise



## Candidate Name

**Candidate Name:** SOUMYAJIT BANERJEE

A modern, scalable health goals management platform built with MACH principles (Microservices, API-first, Cloud-native, Headless). This repository demonstrates a complete micro-frontend architecture with independent services.

## 🏗️ Architecture Overview

```
┌─────────────────────────────────────────────────────────┐
│                    Users' Browsers                       │
└──────────────────────────┬──────────────────────────────┘
                           │
                ┌──────────▼─────────────┐
                │  Shell Application     │
                │ (Module Federation)    │
                │  - React               │
                │  - Webpack 5           │
                └──────────────┬─────────┘
                               │
                ┌──────────────┴────────────────┐
                │                               │
        ┌───────▼───────────┐        ┌──────────▼─────────┐
        │  Health MFE       │        │  Other MFEs        │
        │ (Module Remote)   │        │  (Future Services) │
        │  - React          │        │                    │
        │  - Webpack 5      │        └────────────────────┘
        └───────┬───────────┘
                │
        ┌───────▼──────────────────┐
        │   API Gateway            │
        │   Port: 3000             │
        └───────┬──────────────────┘
                │
        ┌───────▼──────────────────────┐
        │  Health Goals Microservice   │
        │  - Node.js + Express         │
        │  - RESTful API               │
        │  - Joi Validation            │
        │  - Swagger Docs              │
        └───────┬──────────────────────┘
                │
        ┌───────▼──────────────────────┐
        │   Data Layer                 │
        │   - In-Memory (Dev)          │
        │   - MongoDB (Production)     │
        └──────────────────────────────┘
```

## 📁 Project Structure

```
mach-health-platform/
│
├── backend/                          # Health Goals Microservice
│   ├── src/
│   │   ├── app.js                   # Express application setup
│   │   ├── server.js                # Server entry point
│   │   ├── routes.js                # API endpoint handlers
│   │   ├── models.js                # HealthGoal data model
│   │   ├── validation.js            # Joi validation schemas
│   │   ├── database.js              # Data persistence layer
│   │   ├── swagger.js               # OpenAPI documentation
│   │   └── routes.test.js           # Comprehensive test suite
│   ├── package.json
│   ├── jest.config.js               # Jest testing configuration
│   └── README.md                    # Backend documentation
│
├── frontend/                         # React Micro-Frontends
│   │
│   ├── shell/                       # Shell Application (Host)
│   │   ├── src/
│   │   │   ├── App.jsx              # Main shell component
│   │   │   └── index.jsx            # Entry point
│   │   ├── webpack.config.js        # Webpack configuration with Module Federation
│   │   └── package.json
│   │
│   └── health-mfe/                  # Health MFE (Remote)
│       ├── src/
│       │   └── App.jsx              # Health goals MFE component
│       ├── webpack.config.js        # Webpack configuration with Module Federation
│       └── package.json
│
└── docs/
    └── architecture.md              # Detailed architecture diagrams and MACH principles
```

## 🚀 Quick Start

### Prerequisites
- Node.js 14+
- npm 6+

### Option 1: Run Backend Service Only

```bash
# Backend Setup
cd backend
npm install
npm start

# The API runs on http://localhost:3000
# Swagger docs available at http://localhost:3000/api-docs
```

### Option 2: Run Full Stack (Backend + Frontend)

```bash
# Backend
cd backend
npm install
npm start

# In another terminal - Frontend (Shell App)
cd frontend/shell
npm install
npm start
# Shell runs on http://localhost:3001 (configured in webpack)

# In another terminal - Health MFE
cd frontend/health-mfe
npm install
npm start
# Health MFE runs on http://localhost:3002 (configured in webpack)
```

## 🧪 Testing

### Backend Tests

```bash
cd backend

# Run all tests
npm test

# Run tests in watch mode (auto-rerun on file changes)
npm run test:watch

# Run tests with coverage report
npm run test:coverage
```

## 📡 API Reference

### Base URL
```
http://localhost:3000/health-goals
```

### Core Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/health-goals` | Create a new health goal |
| GET | `/health-goals` | List all goals (with pagination & filters) |
| GET | `/health-goals/{id}` | Get a specific goal |
| PUT | `/health-goals/{id}` | Update entire goal |
| PATCH | `/health-goals/{id}` | Partially update goal |
| DELETE | `/health-goals/{id}` | Delete a goal |
| GET | `/health-goals/stats/summary` | Get statistics |

### Query Parameters for GET /health-goals

### Example Requests

```bash
# Create a goal
curl -X POST http://localhost:3000/health-goals \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Walk 10,000 steps",
    "category": "fitness",
    "targetValue": 10000,
    "unit": "steps",
    "startDate": "2026-01-27T00:00:00Z",
    "priority": "high"
  }'

# List goals with pagination
curl "http://localhost:3000/health-goals?page=1&limit=10"

# Filter by category
curl "http://localhost:3000/health-goals?category=fitness&status=active"

# Get single goal
curl http://localhost:3000/health-goals/{id}

# Update goal
curl -X PUT http://localhost:3000/health-goals/{id} \
  -H "Content-Type: application/json" \
  -d '{"status": "completed"}'

# Partial update
curl -X PATCH http://localhost:3000/health-goals/{id} \
  -H "Content-Type: application/json" \
  -d '{"priority": "low"}'

# Delete goal
curl -X DELETE http://localhost:3000/health-goals/{id}

# Get statistics
curl http://localhost:3000/health-goals/stats/summary
```

## 🏛️ MACH Principles Implementation

### 1. **Microservices** ✅
- **Independent Deployable**: Health Goals Service can be deployed separately
- **Single Responsibility**: Manages only health goal resources
- **Scalable**: Can run multiple instances behind a load balancer
- **Loosely Coupled**: Communicates via HTTP API

### 2. **API-First** ✅
- **OpenAPI/Swagger**: Auto-generated interactive documentation
- **Consistent Response Format**: All endpoints follow standard patterns
- **Validation**: Joi schemas validate all inputs
- **Versioning Ready**: URL structure supports API versioning (e.g., `/v2/health-goals`)

### 3. **Cloud-Native** ✅
- **Stateless**: No server-side sessions or memory state
- **12-Factor App**: Environment configuration via variables
- **Container-Ready**: Can be Dockerized easily
- **Health Checks**: Endpoints available for monitoring
- **Horizontal Scaling**: Any instance can handle any request

### 4. **Headless** ✅
- **Decoupled Frontend**: React MFEs communicate via HTTP
- **Multiple Presentation Layers**: API serves web, mobile, third-party clients
- **Module Federation**: Micro-frontends can be independently deployed
- **Framework Agnostic**: Frontend can use React, Vue, Angular, or custom code

## 📚 Documentation

### Backend Documentation
See [backend/README.md](./backend/README.md) for:
- Detailed API reference
- Setup instructions
- Design decisions
- Database schema
- Testing guide

### Architecture & MACH Principles
See [docs/architecture.md](./docs/architecture.md) for:
- System architecture diagram (Mermaid)
- Data flow diagrams
- MACH principles deep dive
- Integration points

### Frontend Documentation
See [frontend/README.md](./frontend/README.md) for complete frontend guide:
- **Quick Start**: [frontend/QUICK-START.md](./frontend/QUICK-START.md) - Get running in 5 minutes
- **Architecture**: [frontend/docs/ARCHITECTURE.md](./frontend/docs/ARCHITECTURE.md) - System design and Module Federation
- **Development**: [frontend/docs/DEVELOPMENT.md](./frontend/docs/DEVELOPMENT.md) - Component patterns, hooks, styling
- Module Federation setup
- Custom hooks and state management
- API integration patterns
- CRUD operation examples

## 🛠️ Development

### Environment Variables

Create `.env` files in respective folders:

**backend/.env**
```bash
PORT=3000
NODE_ENV=development
DATABASE_URL=mongodb://localhost:27017/health-goals  # For MongoDB
```

**frontend/shell/.env**
```bash
REACT_APP_API_URL=http://localhost:3000
```

**frontend/health-mfe/.env**
```bash
REACT_APP_API_URL=http://localhost:3000
```

### Development Scripts

**Backend:**
```bash
npm start          # Start service
npm test           # Run tests
npm run test:watch # Watch mode
npm run dev        # Start with nodemon (auto-reload)
```

**Frontend:**
```bash
npm start          # Start development server with hot reload
npm run build      # Build for production
npm test           # Run tests
```

## 📦 Technologies Used

### Backend
- **Node.js**: JavaScript runtime
- **Express**: Web framework
- **Joi**: Input validation
- **UUID**: ID generation
- **Swagger/OpenAPI**: API documentation
- **Jest**: Testing framework
- **Supertest**: HTTP testing

### Frontend
- **React**: UI library
- **Webpack 5**: Module bundler
- **Module Federation**: Micro-frontend architecture
- **Babel**: JavaScript transpiler

### Infrastructure Ready
- **Docker**: Container support
- **MongoDB**: Production database (replaceable)
- **Kubernetes**: Orchestration ready
- **CI/CD**: GitHub Actions ready

#
## 📞 Support

For issues, feature requests, or questions:
1. Check existing [issues](https://github.com/your-org/mach-health-platform/issues)
2. Create a new issue with detailed description
3. Include steps to reproduce for bugs

---

**Happy Building! 🚀**

This MACH architecture provides the foundation for a scalable, maintainable health platform. Feel free to extend and customize based on your needs!
