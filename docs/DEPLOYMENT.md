# Deployment Guide

This guide covers deploying the MACH Health Platform to production environments.

## Table of Contents

1. [Pre-Deployment Checklist](#pre-deployment-checklist)
2. [Backend Deployment](#backend-deployment)
3. [Frontend Deployment](#frontend-deployment)
4. [Docker Deployment](#docker-deployment)
5. [Environment Configuration](#environment-configuration)
6. [Monitoring](#monitoring)

## Pre-Deployment Checklist

- [ ] All tests passing (`npm test`)
- [ ] Code reviewed and merged to main branch
- [ ] Environment variables configured
- [ ] Database migrations completed (if applicable)
- [ ] Security review completed
- [ ] API documentation updated
- [ ] CORS origins configured
- [ ] Rate limiting enabled
- [ ] Error logging configured
- [ ] Backup strategy in place

## Backend Deployment

### Option 1: Traditional Server (Node.js)

#### Prerequisites
- Node.js 14+ installed
- npm or yarn
- Database access (MongoDB)

#### Deploy Steps

```bash
# SSH into server
ssh user@your-server.com

# Navigate to application directory
cd /app/mach-health-platform/backend

# Pull latest code
git pull origin main

# Install dependencies
npm install --production

# Build/prepare (if applicable)
npm run build

# Set environment variables
export PORT=3000
export NODE_ENV=production
export DATABASE_URL=mongodb://db-host:27017/health-goals

# Run application (use process manager)
npm start
```

#### Using PM2 Process Manager

```bash
# Install PM2 globally
npm install -g pm2

# Start application with PM2
pm2 start npm --name "health-goals-api" -- start

# Auto-restart on reboot
pm2 startup
pm2 save

# Monitor
pm2 monit
pm2 logs health-goals-api
```

#### Nginx Configuration

```nginx
upstream health_goals_api {
    server localhost:3000;
    server localhost:3001;  # For multiple instances
    keepalive 64;
}

server {
    listen 80;
    server_name api.yourdomain.com;

    # Redirect to HTTPS
    return 301 https://$server_name$request_uri;
}

server {
    listen 443 ssl http2;
    server_name api.yourdomain.com;

    ssl_certificate /etc/letsencrypt/live/api.yourdomain.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/api.yourdomain.com/privkey.pem;

    location / {
        proxy_pass http://health_goals_api;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;

        # Timeouts
        proxy_connect_timeout 60s;
        proxy_send_timeout 60s;
        proxy_read_timeout 60s;
    }

    # Health check endpoint
    location /health {
        access_log off;
        return 200 "healthy\n";
        add_header Content-Type text/plain;
    }
}
```

### Option 2: Heroku Deployment

#### Prerequisites
- Heroku CLI installed
- Heroku account

#### Deploy Steps

```bash
# Initialize Heroku app
heroku create your-app-name

# Add MongoDB addon
heroku addons:create mongolab:sandbox

# Deploy
git push heroku main

# View logs
heroku logs --tail

# Scale dynos
heroku ps:scale web=2
```

#### Procfile
```
web: npm start
```

## Backend Deployment (Kubernetes)

### Create Dockerfile

```dockerfile
FROM node:18-alpine

WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm ci --only=production

# Copy application code
COPY src/ ./src/

# Expose port
EXPOSE 3000

# Health check
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD node -e "require('http').get('http://localhost:3000/health', (r) => {if (r.statusCode !== 200) throw new Error(r.statusCode)})"

# Start application
CMD ["node", "src/server.js"]
```

### Build and Push

```bash
# Build image
docker build -t your-registry/health-goals-api:1.0.0 .

# Push to registry
docker push your-registry/health-goals-api:1.0.0

# Test locally
docker run -p 3000:3000 -e DATABASE_URL=mongodb://mongo:27017/health-goals your-registry/health-goals-api:1.0.0
```

### Kubernetes Deployment

```yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: health-goals-api
spec:
  replicas: 3
  selector:
    matchLabels:
      app: health-goals-api
  template:
    metadata:
      labels:
        app: health-goals-api
    spec:
      containers:
      - name: health-goals-api
        image: your-registry/health-goals-api:1.0.0
        ports:
        - containerPort: 3000
        env:
        - name: NODE_ENV
          value: "production"
        - name: DATABASE_URL
          valueFrom:
            secretKeyRef:
              name: health-goals-secrets
              key: database-url
        livenessProbe:
          httpGet:
            path: /health
            port: 3000
          initialDelaySeconds: 10
          periodSeconds: 30
        readinessProbe:
          httpGet:
            path: /health
            port: 3000
          initialDelaySeconds: 5
          periodSeconds: 10
        resources:
          requests:
            memory: "256Mi"
            cpu: "250m"
          limits:
            memory: "512Mi"
            cpu: "500m"
---
apiVersion: v1
kind: Service
metadata:
  name: health-goals-api-service
spec:
  type: LoadBalancer
  selector:
    app: health-goals-api
  ports:
  - protocol: TCP
    port: 80
    targetPort: 3000
```

## Frontend Deployment

### Build for Production

```bash
cd frontend/shell

# Create production build
npm run build

# Output directory
# shell/dist/
# health-mfe/dist/
```

### Option 1: Static Hosting (AWS S3 + CloudFront)

```bash
# Build both applications
cd frontend/shell && npm run build
cd ../health-mfe && npm run build

# Sync to S3
aws s3 sync dist/ s3://your-bucket-name/ --delete

# Invalidate CloudFront cache
aws cloudfront create-invalidation --distribution-id YOUR_ID --paths "/*"
```

### Option 2: Vercel Deployment

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
cd frontend/shell
vercel --prod
```

### Option 3: Netlify Deployment

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Deploy
cd frontend/shell
netlify deploy --prod --dir=dist
```

## Docker Deployment

### Docker Compose (Development)

```yaml
version: '3.8'

services:
  api:
    build: ./backend
    ports:
      - "3000:3000"
    environment:
      NODE_ENV: development
      DATABASE_URL: mongodb://mongodb:27017/health-goals
    depends_on:
      - mongodb
    volumes:
      - ./backend/src:/app/src

  mongodb:
    image: mongo:5
    ports:
      - "27017:27017"
    volumes:
      - mongodb_data:/data/db

  frontend:
    build: ./frontend/shell
    ports:
      - "3001:3000"
    environment:
      REACT_APP_API_URL: http://localhost:3000

volumes:
  mongodb_data:
```

Run with: `docker-compose up`

### Production Docker Compose

```yaml
version: '3.8'

services:
  api:
    image: your-registry/health-goals-api:1.0.0
    restart: always
    ports:
      - "3000:3000"
    environment:
      NODE_ENV: production
      DATABASE_URL: mongodb://mongodb:27017/health-goals
    depends_on:
      - mongodb
    networks:
      - health-network
    healthcheck:
      test: ["CMD", "curl", "-f", "http://localhost:3000/health"]
      interval: 30s
      timeout: 10s
      retries: 3

  mongodb:
    image: mongo:5
    restart: always
    environment:
      MONGO_INITDB_DATABASE: health-goals
    volumes:
      - mongodb_data:/data/db
    networks:
      - health-network
    ports:
      - "27017:27017"

  frontend:
    image: your-registry/health-frontend:1.0.0
    restart: always
    ports:
      - "80:3000"
    environment:
      REACT_APP_API_URL: https://api.yourdomain.com
    networks:
      - health-network

networks:
  health-network:
    driver: bridge

volumes:
  mongodb_data:
    driver: local
```

## Environment Configuration

### Production .env Example

```bash
# Backend Service
PORT=3000
NODE_ENV=production

# Database
DATABASE_URL=mongodb://username:password@mongo-host:27017/health-goals

# CORS
CORS_ORIGIN=https://yourdomain.com,https://www.yourdomain.com

# Logging
LOG_LEVEL=warn

# Security
API_KEY_REQUIRED=false  # Or implement if needed

# Frontend URLs
FRONTEND_URL=https://yourdomain.com
```

### Secrets Management

```bash
# Using AWS Secrets Manager
aws secretsmanager create-secret \
  --name health-goals/production \
  --secret-string file://secrets.json

# Using Kubernetes Secrets
kubectl create secret generic health-goals-secrets \
  --from-literal=database-url="mongodb://..."
```

## Monitoring

### Application Health Checks

Add health check endpoint:

```javascript
// src/routes.js
router.get("/health", (req, res) => {
  res.status(200).json({
    status: "healthy",
    timestamp: new Date(),
    uptime: process.uptime(),
    version: process.env.npm_package_version
  });
});
```

### Logging & Monitoring

Setup with Winston:

```bash
npm install winston
```

```javascript
// src/logger.js
const winston = require('winston');

module.exports = winston.createLogger({
  level: process.env.LOG_LEVEL || 'info',
  format: winston.format.json(),
  transports: [
    new winston.transports.File({ filename: 'error.log', level: 'error' }),
    new winston.transports.File({ filename: 'combined.log' })
  ]
});
```

### Monitoring Platforms

1. **New Relic**
   ```bash
   npm install newrelic
   # Add to top of app.js: require('newrelic');
   ```

2. **DataDog**
   ```bash
   npm install dd-trace
   # Export DD_TRACE_ENABLED=true
   ```

3. **Prometheus**
   ```bash
   npm install prom-client
   # Expose /metrics endpoint
   ```

## Performance Optimization

### Caching

```javascript
// Add Redis caching
npm install redis

const redis = require('redis');
const client = redis.createClient();

router.get('/health-goals', async (req, res) => {
  const cacheKey = `goals:page:${req.query.page || 1}`;
  
  // Check cache first
  const cached = await client.get(cacheKey);
  if (cached) {
    return res.json(JSON.parse(cached));
  }

  // Get from database
  const data = database.findAll();
  
  // Cache for 5 minutes
  await client.setex(cacheKey, 300, JSON.stringify(data));
  
  res.json(data);
});
```

### Database Optimization

```javascript
// Add indexes to MongoDB
db.healthgoals.createIndex({ "category": 1 });
db.healthgoals.createIndex({ "status": 1 });
db.healthgoals.createIndex({ "createdAt": -1 });
```

## Backup & Disaster Recovery

### Database Backups

```bash
# MongoDB backup
mongodump --uri "mongodb://user:pass@host:27017/health-goals" \
  --out /backups/health-goals-$(date +%Y%m%d)

# Scheduled backup (cron)
0 2 * * * /usr/local/bin/backup-health-goals.sh
```

### Restore from Backup

```bash
mongorestore --uri "mongodb://user:pass@host:27017" /backups/health-goals-20240127/
```

## Security Checklist

- [ ] HTTPS/TLS enabled
- [ ] Environment secrets not in code
- [ ] Database credentials secured
- [ ] CORS origins whitelisted
- [ ] Rate limiting enabled
- [ ] Input validation enforced
- [ ] SQL/NoSQL injection prevention
- [ ] CSRF tokens implemented
- [ ] Security headers set
- [ ] Regular security updates

---

For more information, see the [Development Guide](./DEVELOPMENT.md).
