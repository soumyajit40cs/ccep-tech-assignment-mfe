# MACH Health Platform - Architecture

## System Overview

```mermaid
graph TB
    Client["Web Browser"]
    Shell["Shell Application<br/>Module Federation Host"]
    HealthMFE["Health Goals MFE<br/>Module Federation Remote"]
    
    APIGateway["API Gateway<br/>Port 3000"]
    HealthService["Health Goals Microservice<br/>REST API"]
    HealthDB["NoSQL Database<br/>MongoDB"]
    
    OtherServices["Other Microservices<br/>User Service, etc"]
    
    Client -->|Loads| Shell
    Shell -->|Loads Module| HealthMFE
    Shell -->|CRUD Requests| APIGateway
    HealthMFE -->|CRUD Requests| APIGateway
    
    APIGateway -->|Routes| HealthService
    APIGateway -->|Routes| OtherServices
    
    HealthService -->|Read/Write| HealthDB
    OtherServices -->|Read/Write| OtherServices
    
    style Shell fill:#3498db,stroke:#2c3e50,color:#fff
    style HealthMFE fill:#2ecc71,stroke:#2c3e50,color:#fff
    style HealthService fill:#e74c3c,stroke:#2c3e50,color:#fff
    style HealthDB fill:#f39c12,stroke:#2c3e50,color:#fff
    style APIGateway fill:#9b59b6,stroke:#2c3e50,color:#fff
```

## MACH Principles Implementation

### 1. **Microservices**
- **Health Goals Service**: Independent, single-responsibility service managing health goal resources
- **Decoupled**: Can be deployed, scaled, and updated independently
- **Technology agnostic**: Uses REST API for inter-service communication

### 2. **API-First**
- RESTful API with clear contract (OpenAPI/Swagger)
- Versioning-ready endpoints
- Standard HTTP status codes and JSON responses
- Comprehensive API documentation at `/api-docs`

### 3. **Cloud-Native**
- Containerizable (ready for Docker)
- Environment-based configuration (PORT, DATABASE_URL)
- Stateless design (no session dependencies)
- Health check endpoints for orchestration

### 4. **Headless**
- Frontend completely decoupled via Module Federation
- Multiple micro-frontends can consume the same API
- API serves multiple clients (web, mobile, third-party)
- No server-side rendering coupling

## Service Architecture

```
Health Goals Microservice
├── Models (Data Structure)
├── Validation (Joi Schemas)
├── Database Layer (MongoDB/NoSQL Operations)
├── Routes (HTTP Endpoints)
├── Error Handling (Middleware)
└── Logging (Request/Response Tracking)
```

## Data Flow

### Create Health Goal
```
User Input (React MFE)
    ↓
POST /health-goals (JSON)
    ↓
Joi Validation
    ↓
Database Layer
    ↓
MongoDB Insert
    ↓
201 Response + Created Resource
```

### Retrieve Health Goals
```
GET /health-goals
    ↓
Database Layer Query
    ↓
Return All Goals
    ↓
200 Response + Array
```

### Update Health Goal
```
PUT /health-goals/{id} (JSON)
    ↓
Joi Validation
    ↓
Find & Update in Database
    ↓
200 Response + Updated Resource
```

### Delete Health Goal
```
DELETE /health-goals/{id}
    ↓
Find & Delete in Database
    ↓
204 No Content Response
```

## Integration Points

### Frontend Integration (Module Federation)
- Health MFE communicates via HTTP requests
- Shell App coordinates between MFEs
- Both share the same API endpoint

### Database Integration
- MongoDB (production) or in-memory store (development)
- Mongoose ODM ready for implementation
- Connection pooling for scalability

### Monitoring & Logging
- Swagger UI for API exploration
- Request logging middleware
- Error tracking and reporting
