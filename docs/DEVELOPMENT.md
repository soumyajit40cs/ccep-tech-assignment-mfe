# Development Guide

This guide provides detailed instructions for developing and working with the MACH Health Platform.

## Table of Contents

1. [Setup](#setup)
2. [Architecture](#architecture)
3. [Development Workflow](#development-workflow)
4. [Testing](#testing)
5. [Debugging](#debugging)
6. [Adding Features](#adding-features)

## Setup

### Initial Setup

```bash
# Clone repository
git clone <repository-url>
cd mach-health-platform

# Backend setup
cd backend
npm install

# Copy environment file
cp .env.example .env

# Return to root
cd ..
```

### Start Development Servers

**Terminal 1 - Backend API:**
```bash
cd backend
npm run dev  # Uses nodemon for auto-reload
```

**Terminal 2 - Frontend Shell:**
```bash
cd frontend/shell
npm install
npm start
```

**Terminal 3 - Health MFE:**
```bash
cd frontend/health-mfe
npm install
npm start
```

## Architecture

### Microservice Architecture

Each service is independently deployable:

```
Health Goals Service (Backend)
├── Exposes REST API
├── Validates input (Joi)
├── Manages data persistence
└── Serves documentation (Swagger)

Shell App (Frontend)
├── Hosts Module Federation
├── Loads health-mfe remote
└── Provides navigation/layout

Health MFE (Frontend)
├── Displays health goals UI
├── Consumes REST API
└── Module Federation remote
```

### Data Flow

```
User Action (React)
    ↓
HTTP Request (Fetch API)
    ↓
Express Route Handler
    ↓
Joi Validation
    ↓
Database Operation
    ↓
JSON Response
    ↓
React State Update
    ↓
UI Re-render
```

## Development Workflow

### Backend Development

