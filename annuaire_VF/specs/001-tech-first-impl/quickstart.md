# Quickstart Guide

**Feature**: Technical Foundation & Minimal Runnable MVP  
**Date**: 2026-03-19  
**Estimated Setup Time**: 10 minutes

## Overview

This guide will help you set up and run the Annuaire application locally. The application consists of:
- **Backend**: Node.js/TypeScript Express server with health check endpoint (port 3001)
- **Frontend**: React/TypeScript application with landing page (port 5173)

---

## Prerequisites

Before starting, ensure you have the following installed:

| Tool | Minimum Version | Check Command | Installation |
|------|----------------|---------------|--------------|
| **Node.js** | 18.0.0 | `node --version` | [nodejs.org](https://nodejs.org/) |
| **npm** | 9.0.0 | `npm --version` | Comes with Node.js |
| **Git** | 2.0.0 | `git --version` | [git-scm.com](https://git-scm.com/) |

**Verify your setup**:
```bash
node --version   # Should show v18.x.x or higher
npm --version    # Should show 9.x.x or higher
```

---

## Initial Setup

### Step 1: Clone the Repository

```bash
# Navigate to your workspace
cd ~/workspace

# Clone the repository
git clone <repository-url> annuaire
cd annuaire

# Checkout the feature branch
git checkout 001-tech-first-impl
```

### Step 2: Install Backend Dependencies

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Verify installation
npm list --depth=0
```

**Expected output**: Should list Express, TypeScript, Vitest, and related packages.

### Step 3: Install Frontend Dependencies

```bash
# Navigate to frontend directory (from project root)
cd ../frontend

# Install dependencies
npm install

# Verify installation
npm list --depth=0
```

**Expected output**: Should list React, Vite, TypeScript, Vitest, and related packages.

---

## Running the Application

### Option 1: Run Both Services (Recommended)

Open **two terminal windows/tabs**: 

#### Terminal 1 - Backend

```bash
cd backend
npm run dev
```

**Expected output**:
```
Server running on http://localhost:3001
Health check available at http://localhost:3001/api/health
```

#### Terminal 2 - Frontend

```bash
cd frontend
npm run dev
```

**Expected output**:
```
VITE v5.x.x  ready in XXX ms

➜  Local:   http://localhost:5173/
➜  Network: use --host to expose
➜  press h + enter to show help
```

### Step 4: Access the Application

Open your browser and navigate to:

```
http://localhost:5173
```

**You should see**:
- Landing page with the provided image (imageLanding.svg)
- Button labeled "accéder à l'annuaire"
- Button is **enabled** (backend health check succeeding)

**Test the button**:
- Click the button → Alert displays "en cours de dev" ✅

---

## Testing Backend Availability

### Test 1: Direct Backend Health Check

While backend is running, open a new terminal and test the health endpoint:

```bash
curl http://localhost:3001/api/health
```

**Expected response**:
```json
{
  "status": "healthy",
  "timestamp": "2026-03-19T14:23:17.456Z",
  "message": "Backend service is running"
}
```

### Test 2: Frontend Proxy

While both services are running, test via frontend proxy:

```bash
curl http://localhost:5173/api/health
```

**Expected response**: Same JSON as above (proxied through Vite to backend)

### Test 3: Button State Changes

1. **Start with both services running** → Button should be **enabled** ✅
2. **Stop the backend** (Ctrl+C in backend terminal) → Wait 5-10 seconds → Button should become **disabled** ❌
3. **Restart the backend** (`npm run dev`) → Wait 5-10 seconds → Button should become **enabled** again ✅

This demonstrates the dynamic backend integration!

---

## Running Tests

### Backend Tests

```bash
cd backend

# Run all tests once
npm test

# Run tests in watch mode (recommended during development)
npm run test:watch

# Run tests with coverage
npm run test:coverage
```

**Expected output**:
```
✓ GET /api/health (3)
  ✓ should return 200 and healthy status
  ✓ should respond within 500ms
  ✓ should return valid JSON structure

Test Files  1 passed (1)
Tests  3 passed (3)
```

### Frontend Tests

```bash
cd frontend

# Run all tests once
npm test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage
npm run test:coverage
```

**Expected output**:
```
✓ LandingPage component (4)
  ✓ renders with image and button
  ✓ button is disabled when backend unavailable
  ✓ button is enabled when backend available
  ✓ shows alert when clicking enabled button

Test Files  1 passed (1)
Tests  4 passed (4)
```

---

## Building for Production

### Backend Build

```bash
cd backend
npm run build
```

**Output**: Compiled JavaScript files in `backend/dist/`

**Run production build**:
```bash
npm run start
```

### Frontend Build

```bash
cd frontend
npm run build
```

**Output**: Optimized production files in `frontend/dist/`

**Preview production build**:
```bash
npm run preview
```

---

## Troubleshooting

### Issue: Port Already in Use

**Problem**: `Error: listen EADDRINUSE: address already in use :::3001`

**Solution**:
```bash
# Find process using port 3001
lsof -i :3001

# Kill the process
kill -9 <PID>

# Or use a different port in backend/src/server.ts
```

### Issue: Frontend Can't Reach Backend

**Problem**: Button stays disabled even when backend is running

**Checklist**:
1. ✅ Backend is running on port 3001 (`http://localhost:3001/api/health` responds)
2. ✅ Frontend is running on port 5173
3. ✅ Vite proxy is configured in `frontend/vite.config.ts`
4. ✅ Check browser console for errors (F12 → Console tab)

**Debug**:
```bash
# Check if backend is reachable
curl http://localhost:3001/api/health

# Check if proxy is working
curl http://localhost:5173/api/health
```

### Issue: TypeScript Errors

**Problem**: `error TS2307: Cannot find module...`

**Solution**:
```bash
# Re-install dependencies
rm -rf node_modules package-lock.json
npm install

# Ensure tsconfig.json is correct
cat tsconfig.json
```

### Issue: Tests Failing

**Problem**: Tests fail with module resolution errors

**Solution**:
```bash
# Ensure devDependencies are installed
npm install

# Check vitest.config.ts configuration
cat vitest.config.ts

# Run tests with verbose output
npm test -- --reporter=verbose
```

### Issue: imageLanding.svg Not Displaying

**Problem**: Landing page shows broken image icon

**Checklist**:
1. ✅ File exists at `specs/001-tech-first-impl/imageLanding.svg`
2. ✅ File is copied to `frontend/src/assets/imageLanding.svg`
3. ✅ Import path in component is correct

**Debug**:
```bash
# Check if file exists
ls -la frontend/src/assets/imageLanding.svg

# Check browser console for 404 errors
```

---

## Development Workflow

### Making Changes

1. **Make code changes** in `backend/src/` or `frontend/src/`
2. **Save file** → Dev server auto-reloads (Hot Module Replacement)
3. **Check browser** → Changes reflect immediately
4. **Run tests** → Ensure nothing breaks

### Test-First Approach (Constitution Principle I)

1. **Write test** for new functionality
2. **Run test** → Should **fail** (red)
3. **Implement** minimum code to make test pass
4. **Run test** → Should **pass** (green)
5. **Refactor** code while keeping tests green

**Example**:
```bash
# Terminal 1: Keep tests running in watch mode
cd backend
npm run test:watch

# Terminal 2: Add feature
# 1. Write test in tests/
# 2. See test fail (red)
# 3. Implement in src/
# 4. See test pass (green)
```

---

## Common Commands Cheat Sheet

### Backend

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server with auto-reload |
| `npm test` | Run tests once |
| `npm run test:watch` | Run tests in watch mode |
| `npm run build` | Compile TypeScript to JavaScript |
| `npm run start` | Run production build |
| `npm run lint` | (Future) Run ESLint |

### Frontend

| Command | Description |
|---------|-------------|
| `npm run dev` | Start Vite dev server |
| `npm test` | Run tests once |
| `npm run test:watch` | Run tests in watch mode |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |
| `npm run lint` | (Future) Run ESLint |

---

## Next Steps

Once you have the application running:

1. ✅ **Verify all acceptance criteria** from [spec.md](spec.md)
2. ✅ **Run all tests** and ensure they pass
3. ✅ **Test backend-frontend integration** (button state changes)
4. ✅ **Review code** against constitution principles
5. ⏭️ **Proceed to next feature** (contact CRUD operations)

---

## Architecture Overview

```
┌─────────────────────────────────────────────────────┐
│                    Browser                          │
│  ┌──────────────────────────────────────────────┐  │
│  │  React App (http://localhost:5173)           │  │
│  │  ┌────────────────────────────────────────┐  │  │
│  │  │  LandingPage Component                 │  │  │
│  │  │  - Displays imageLanding.svg           │  │  │
│  │  │  - Button: "accéder à l'annuaire"      │  │  │
│  │  │  - Polls /api/health every 3-5 sec     │  │  │
│  │  └────────────────────────────────────────┘  │  │
│  └──────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────┘
                       ↓ HTTP GET /api/health
                       ↓ (Proxied by Vite)
┌─────────────────────────────────────────────────────┐
│  Express Server (http://localhost:3001)             │
│  ┌──────────────────────────────────────────────┐  │
│  │  GET /api/health → HealthResponse            │  │
│  │  {                                           │  │
│  │    "status": "healthy",                      │  │
│  │    "timestamp": "2026-03-19T10:30:45.123Z"   │  │
│  │  }                                           │  │
│  └──────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────┘
```

---

## Success Checklist

Before considering this feature complete, verify:

- [ ] Backend starts successfully on port 3001
- [ ] Frontend starts successfully on port 5173
- [ ] Landing page displays with image
- [ ] Health check endpoint returns valid JSON
- [ ] Button is enabled when backend is up
- [ ] Button is disabled when backend is down
- [ ] Clicking enabled button shows "en cours de dev" alert
- [ ] All backend tests pass
- [ ] All frontend tests pass
- [ ] Setup time is under 10 minutes
- [ ] README instructions are accurate

---

**Estimated Time to Complete Setup**: **< 10 minutes** ⏱️  
**Successfully meets**: Success Criterion SC-001 ✅

---

For more technical details, see:
- [spec.md](spec.md) - Feature specification
- [plan.md](plan.md) - Implementation plan
- [data-model.md](data-model.md) - Data structures
- [contracts/health.md](contracts/health.md) - API contract
