# Quick Start Guide: Task Management Application

**Feature**: Task Management Application
**Branch**: `001-task-management-app`
**Created**: 2026-01-04

## Overview

This guide provides step-by-step instructions to set up and run the task management application locally for development.

## Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js**: Version 20.x LTS or higher ([Download](https://nodejs.org/))
- **npm** or **pnpm**: Package manager (npm comes with Node.js, or install pnpm: `npm install -g pnpm`)
- **PostgreSQL**: Version 16+ ([Download](https://www.postgresql.org/download/))
- **Git**: For version control
- **Docker** (Optional): For containerized development

Verify installations:
```bash
node --version  # Should be v20.x.x or higher
npm --version   # Should be 10.x.x or higher
psql --version  # Should be 16.x or higher
```

## Project Structure

```
task-management-app/
├── backend/              # Node.js/Fastify backend
│   ├── src/
│   ├── tests/
│   ├── prisma/          # Database schema and migrations
│   └── package.json
├── frontend/            # React frontend
│   ├── src/
│   ├── tests/
│   └── package.json
├── shared/              # Shared TypeScript types
│   └── types/
├── docker-compose.yml   # Local development with Docker
└── README.md
```

## Setup Instructions

### Option 1: Local Development (Recommended for First Time)

#### Step 1: Clone the Repository

```bash
git clone <repository-url>
cd task-management-app
```

#### Step 2: Set Up PostgreSQL Database

Create a new PostgreSQL database:

```bash
# Connect to PostgreSQL (default user is usually 'postgres')
psql -U postgres

# Inside psql shell:
CREATE DATABASE taskmanagement_dev;
CREATE USER taskmanagement_user WITH PASSWORD 'your_secure_password';
GRANT ALL PRIVILEGES ON DATABASE taskmanagement_dev TO taskmanagement_user;
\q
```

#### Step 3: Backend Setup

```bash
cd backend

# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Edit .env with your database credentials
# Example .env contents:
# DATABASE_URL="postgresql://taskmanagement_user:your_secure_password@localhost:5432/taskmanagement_dev"
# JWT_SECRET="your-super-secret-jwt-key-change-this-in-production"
# JWT_REFRESH_SECRET="your-refresh-token-secret"
# NODE_ENV="development"
# PORT=3000

# Run database migrations
npx prisma migrate dev

# Seed database with sample data (optional)
npx prisma db seed

# Start backend development server
npm run dev
```

Backend should now be running at `http://localhost:3000`

#### Step 4: Frontend Setup

Open a new terminal:

```bash
cd frontend

# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Edit .env with backend API URL
# Example .env contents:
# VITE_API_URL=http://localhost:3000/api/v1
# VITE_WS_URL=http://localhost:3000

# Start frontend development server
npm run dev
```

Frontend should now be running at `http://localhost:5173`

#### Step 5: Access the Application

1. Open browser to `http://localhost:5173`
2. Register a new account or use seed credentials (if you ran the seed command):
   - Email: `demo@example.com`
   - Password: `DemoPass123!`

---

### Option 2: Docker Development (Faster Setup)

#### Step 1: Clone the Repository

```bash
git clone <repository-url>
cd task-management-app
```

#### Step 2: Start All Services with Docker Compose

```bash
# Build and start all containers (backend, frontend, PostgreSQL, Redis)
docker-compose up --build

# Or run in background:
docker-compose up -d
```

Services will start:
- Frontend: `http://localhost:5173`
- Backend API: `http://localhost:3000`
- PostgreSQL: `localhost:5432`
- Redis (optional): `localhost:6379`

#### Step 3: Run Database Migrations

```bash
# Execute migrations inside backend container
docker-compose exec backend npx prisma migrate dev

# Seed database (optional)
docker-compose exec backend npx prisma db seed
```

#### Step 4: Access the Application

Open browser to `http://localhost:5173` and register/login.

#### Stopping Services

```bash
# Stop all containers
docker-compose down

# Stop and remove volumes (resets database)
docker-compose down -v
```

---

## Development Workflow

### Running Tests

**Backend Tests:**
```bash
cd backend

# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Run with coverage
npm run test:coverage

# Run specific test file
npm test -- src/services/auth.test.ts
```

**Frontend Tests:**
```bash
cd frontend

# Run unit/component tests
npm test

# Run E2E tests (requires app running)
npm run test:e2e

# Run E2E in UI mode
npm run test:e2e:ui
```

### Database Management

**Prisma Commands:**

```bash
cd backend

# Create a new migration
npx prisma migrate dev --name add_custom_fields

# Apply migrations to production
npx prisma migrate deploy

# Reset database (WARNING: deletes all data)
npx prisma migrate reset

# Open Prisma Studio (database GUI)
npx prisma studio
# Access at http://localhost:5555
```

### Linting and Formatting

**Backend:**
```bash
cd backend

# Run ESLint
npm run lint

# Fix auto-fixable issues
npm run lint:fix

# Format with Prettier
npm run format
```

**Frontend:**
```bash
cd frontend

# Run ESLint
npm run lint

# Fix and format
npm run lint:fix
npm run format
```

### Hot Reload

Both backend and frontend support hot reload:

- **Backend**: Fastify watches for file changes and auto-restarts
- **Frontend**: Vite provides instant HMR (Hot Module Replacement)

Just save files and see changes immediately!

---

## Common Tasks

### Creating a New Database Migration

1. Modify `backend/prisma/schema.prisma`
2. Run migration:
   ```bash
   cd backend
   npx prisma migrate dev --name descriptive_migration_name
   ```
3. Prisma automatically generates TypeScript types

### Adding a New API Endpoint

1. Define route in `backend/src/api/routes/`
2. Implement handler in `backend/src/services/`
3. Add tests in `backend/tests/`
4. Update OpenAPI spec in `specs/001-task-management-app/contracts/openapi.yaml`

### Adding a New Frontend Component

1. Create component in `frontend/src/components/`
2. Add tests in same directory (`ComponentName.test.tsx`)
3. Export from component index if reusable
4. Use in pages or other components

### Real-time Feature Development

1. Define WebSocket event in `contracts/websocket-events.md`
2. Implement server handler in `backend/src/realtime/`
3. Implement client listener in `frontend/src/services/websocket.ts`
4. Test with multiple browser windows

---

## Troubleshooting

### Database Connection Issues

**Error:** `Connection refused` or `ECONNREFUSED`

**Solution:**
- Ensure PostgreSQL is running: `pg_ctl status` or `systemctl status postgresql`
- Check `DATABASE_URL` in `.env` file
- Verify PostgreSQL is listening on port 5432: `netstat -an | grep 5432`

### Port Already in Use

**Error:** `Port 3000 is already in use`

**Solution:**
```bash
# Find process using port 3000
lsof -i :3000

# Kill the process
kill -9 <PID>

# Or change port in backend/.env
PORT=3001
```

### Frontend Not Connecting to Backend

**Error:** `Network Error` or `CORS error`

**Solution:**
- Ensure backend is running at `http://localhost:3000`
- Check `VITE_API_URL` in `frontend/.env`
- Clear browser cache and cookies
- Check browser console for specific CORS errors

### Database Migrations Failed

**Error:** Migration conflicts or schema drift

**Solution:**
```bash
cd backend

# Reset database (WARNING: loses data)
npx prisma migrate reset

# Or resolve manually:
npx prisma db push
npx prisma generate
```

### WebSocket Not Connecting

**Error:** Real-time updates not working

**Solution:**
- Check browser console for Socket.io connection errors
- Verify `VITE_WS_URL` in `frontend/.env`
- Ensure no proxy/firewall blocking WebSocket connections
- Check Network tab in DevTools for `ws://` or `wss://` connections

---

## Environment Variables

### Backend (.env)

```bash
# Database
DATABASE_URL="postgresql://user:password@localhost:5432/taskmanagement_dev"

# JWT Authentication
JWT_SECRET="your-secret-key-min-32-characters"
JWT_REFRESH_SECRET="your-refresh-secret"
JWT_ACCESS_EXPIRES_IN="15m"
JWT_REFRESH_EXPIRES_IN="7d"

# Server
NODE_ENV="development"
PORT=3000
CORS_ORIGIN="http://localhost:5173"

# Redis (Optional)
REDIS_URL="redis://localhost:6379"

# Email (for invitations, password reset)
SMTP_HOST="smtp.mailtrap.io"
SMTP_PORT=2525
SMTP_USER="your-smtp-user"
SMTP_PASS="your-smtp-password"
EMAIL_FROM="noreply@taskmanagement.local"
```

### Frontend (.env)

```bash
# API Configuration
VITE_API_URL="http://localhost:3000/api/v1"
VITE_WS_URL="http://localhost:3000"

# Feature Flags (optional)
VITE_ENABLE_ANALYTICS=false
VITE_ENABLE_DEBUG=true
```

---

## API Documentation

### Swagger UI (Interactive API Docs)

Once backend is running, access interactive API documentation:

**URL:** `http://localhost:3000/api/docs`

Features:
- Browse all endpoints
- Test API calls directly in browser
- View request/response schemas
- Copy cURL commands

### OpenAPI Specification

Raw OpenAPI spec file:
- Location: `specs/001-task-management-app/contracts/openapi.yaml`
- Import into Postman/Insomnia for testing

---

## Database Schema Visualization

View database schema in Prisma Studio:

```bash
cd backend
npx prisma studio
```

Open `http://localhost:5555` to:
- Browse all tables
- View relationships
- Edit data (development only!)
- Run queries

---

## Performance Optimization

### Development Tips

1. **Enable source maps**: Already configured in Vite for debugging
2. **Use React DevTools**: Install browser extension for component profiling
3. **Database query logging**: Set `log: ['query']` in Prisma client (dev only)
4. **Monitor WebSocket connections**: Use Socket.io Admin UI

### Production Build

```bash
# Backend
cd backend
npm run build
npm run start

# Frontend
cd frontend
npm run build
# Outputs to frontend/dist/
```

---

## Next Steps

Now that your development environment is set up:

1. **Explore the codebase**: Start with `backend/src/app.ts` and `frontend/src/main.tsx`
2. **Review design docs**: Read `specs/001-task-management-app/` for architecture details
3. **Run tests**: `npm test` in both backend and frontend
4. **Create a project**: Register, create a project, add tasks
5. **Test real-time**: Open multiple browser windows and see live updates
6. **Read contracts**: Review `contracts/openapi.yaml` and `contracts/websocket-events.md`

## Additional Resources

- **Project Spec**: `specs/001-task-management-app/spec.md`
- **Implementation Plan**: `specs/001-task-management-app/plan.md`
- **Data Model**: `specs/001-task-management-app/data-model.md`
- **Research Decisions**: `specs/001-task-management-app/research.md`

## Getting Help

- Check `TROUBLESHOOTING.md` for common issues
- Review test files for usage examples
- Browse Swagger API docs at `/api/docs`
- Open an issue in the repository

---

**Happy coding!** 🚀
