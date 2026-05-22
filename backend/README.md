# Health Goals Microservice

A RESTful microservice for managing health goals in a MACH (Microservices, API-first, Cloud-native, Headless) architecture. Part of the Mach Health Platform ecosystem, designed to integrate with React micro-frontends via Module Federation.

## 📋 Table of Contents

- [Quick Start](#quick-start)
- [Architecture](#architecture)
- [API Reference](#api-reference)
- [Design Decisions](#design-decisions)
- [MACH Principles](#mach-principles)
- [Testing](#testing)
- [Development](#development)

## 🚀 Quick Start

### Prerequisites

- Node.js 14+ and npm

### Installation

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Start the service
npm start
```

The API will be available at `http://localhost:3000`

**Swagger Documentation** (Interactive API Explorer):
- Open `http://localhost:3000/api-docs` in your browser


### Request/Response Flow

```
HTTP Request
    ↓
Express Middleware (JSON parser)
    ↓
Route Handler
    ↓
Joi Validation
    ↓
Database Layer
    ↓
HealthGoal Model
    ↓
JSON Response (with proper status code)
```

### Data Model

A health goal contains:
- **id** (uuid): Unique identifier
- **title** (string, 3-100 chars): Goal name
- **description** (string, max 500 chars): Detailed description
- **category** (enum): fitness, nutrition, mental-health, sleep, hydration, other
- **targetValue** (number): Target to achieve
- **unit** (string): Measurement unit (steps, calories, hours, etc.)
- **startDate** (date): When goal begins
- **endDate** (date, optional): When goal ends
- **priority** (enum): low, medium, high
- **status** (enum): active, completed, paused, cancelled
- **createdAt** (timestamp): Auto-generated
- **updatedAt** (timestamp): Auto-updated

## 📡 API Reference

### Base URL
```
http://localhost:3000/health-goals
```


## 🎨 Design Decisions

### 1. **In-Memory Database (Development)**
- Current implementation uses an in-memory store for simplicity and speed
- **Future Enhancement**: Easy to swap with MongoDB, PostgreSQL, or any database
- **Database Layer** (`database.js`) acts as an abstraction, making migrations seamless

### 2. **Joi Validation**
- Validates all inputs before processing
- Provides detailed, user-friendly error messages
- Schema-based validation prevents invalid data from reaching the database

### 3. **RESTful Design**
- Standard HTTP methods: GET, POST, PUT, PATCH, DELETE
- Proper status codes: 200, 201, 400, 404, 500
- Resource-based URLs follow REST conventions

### 4. **Error Handling**
- Centralized error responses with consistent structure
- Validation errors include field-level details
- Server errors are caught and logged

### 5. **Pagination Support**
- List endpoints support `page` and `limit` query parameters
- Prevents fetching too much data at once
- Metadata includes total count, current page, and total pages

### 6. **Model-Based Architecture**
- HealthGoal class encapsulates business logic
- `toJSON()` method ensures consistent output format
- `update()` method handles partial updates safely

## 🏛️ MACH Principles

### Microservices
✅ **Single Responsibility**: Health Goals Service manages only goal-related resources
- Independently deployable and scalable
- Can be replicated across multiple servers
- Failure doesn't affect other services
