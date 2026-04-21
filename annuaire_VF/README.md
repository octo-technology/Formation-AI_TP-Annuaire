# Annuaire - Technical Foundation MVP

Application d'annuaire avec backend Node.js/TypeScript et frontend React/TypeScript.

## 🚀 Quick Start (< 10 minutes)

### Prerequisites
- Node.js >= 18.0.0
- npm >= 9.0.0

### Setup & Run

**Terminal 1 - Backend**:
```bash
cd backend
npm install
npm run dev
```
→ Backend running on http://localhost:3001

**Terminal 2 - Frontend**:
```bash
cd frontend
npm install
npm run dev
```
→ Frontend running on http://localhost:5173

**Open browser**: http://localhost:5173

✅ **Success**: You should see the landing page with an enabled button  
🎯 **Interactive Test**: Click "Accéder à l'annuaire" → Alert shows "en cours de dev"  
🔄 **Health Monitoring**: Stop backend → Button disables automatically within 5s

---

## 📁 Structure du Projet

```
annuaire/
├── backend/          # Service backend avec endpoint health check
│   ├── src/
│   │   ├── routes/   # API routes (health.ts)
│   │   ├── types/    # TypeScript types
│   │   └── server.ts # Express app
│   ├── tests/        # Vitest tests
│   └── README.md     # Backend documentation
│
├── frontend/         # Application React avec landing page
│   ├── src/
│   │   ├── components/  # React components (LandingPage.tsx)
│   │   ├── services/    # API services (healthCheck.ts)
│   │   ├── styles/      # CSS styles
│   │   └── types/       # TypeScript types
│   ├── tests/           # Vitest + RTL tests
│   └── README.md        # Frontend documentation
│
└── specs/            # Spécifications et documentation
    └── 001-tech-first-impl/
        ├── spec.md           # Feature specification
        ├── plan.md           # Technical plan
        ├── tasks.md          # Implementation tasks
        └── quickstart.md     # Setup guide
```

---

## 🔧 Tech Stack

| Layer | Technology | Version |
|-------|-----------|---------|
| **Backend Runtime** | Node.js | 18 LTS |
| **Backend Framework** | Express | 4.18.2 |
| **Frontend Framework** | React | 18.2.0 |
| **Build Tool** | Vite | 5.0.10 |
| **Language** | TypeScript | 5.3.3 |
| **Testing** | Vitest + RTL | 1.1.0 |
| **Package Manager** | npm | 9+ |

**Key Architecture Decisions**:
- ✅ Mono-repo structure (backend/ + frontend/)
- ✅ Vite proxy eliminates CORS (`/api/*` → `localhost:3001`)
- ✅ TDD workflow (tests before implementation)
- ✅ TypeScript strict mode (full type safety)
- ✅ No linting initially (deferred for MVP)

---

## 🧪 Testing

### Run All Tests

```bash
# Backend tests (8 tests)
cd backend && npm test

# Frontend tests (10 tests)
cd frontend && npm test
```

**Test Coverage**:
- Backend: Health endpoint (200 status, JSON format, ISO 8601 timestamps, <500ms response, concurrency)
- Frontend: Component rendering, button states, health polling, error handling

**TDD Workflow** (Constitution Principle I):
1. Write failing tests FIRST (RED)
2. Implement minimal code to pass (GREEN)
3. Refactor while keeping tests green (REFACTOR)

### Watch Mode (Recommended for Development)

```bash
# Auto-rerun tests on file changes
cd backend && npm run test:watch
cd frontend && npm run test:watch
```

### Coverage Reports

```bash
cd backend && npm run test:coverage
cd frontend && npm run test:coverage
```

---

## 🎯 Features Implemented

### Backend (User Story 1)
✅ **Health Check Endpoint**: `GET /api/health`
- Returns: `{"status":"healthy","timestamp":"2026-03-19T...","message":"..."}`
- Response time: < 500ms
- Handles concurrent requests
- Port: 3001

### Frontend (User Story 2)
✅ **Landing Page**: Interactive UI with backend integration
- Displays `imageLanding.svg` asset
- Button: "Accéder à l'annuaire"
  - Enabled when backend available
  - Disabled when backend unavailable
- Health check polling every 5 seconds
- Click handler: Shows alert "en cours de dev"
- Port: 5173

---

## 📚 Documentation

| Document | Purpose |
|----------|---------|
| [Quickstart Guide](specs/001-tech-first-impl/quickstart.md) | 10-minute setup walkthrough |
| [Backend README](backend/README.md) | Backend API, testing, deployment |
| [Frontend README](frontend/README.md) | Frontend architecture, components, styling |
| [Feature Specification](specs/001-tech-first-impl/spec.md) | User stories, requirements, success criteria |
| [Technical Plan](specs/001-tech-first-impl/plan.md) | Architecture, tech stack, file structure |
| [Implementation Tasks](specs/001-tech-first-impl/tasks.md) | 55 tasks across 5 phases |
| [API Contract](specs/001-tech-first-impl/contracts/health.md) | Health endpoint specification |

---

## 🐛 Troubleshooting

### Port déjà utilisé

**Backend (3001)**:
```bash
lsof -i :3001
kill -9 <PID>
```

**Frontend (5173)**:
```bash
lsof -i :5173
kill -9 <PID>
```

### Le bouton reste désactivé

1. ✅ Vérifier que le backend est lancé: `curl http://localhost:3001/api/health`
2. ✅ Vérifier la console navigateur (F12) pour les erreurs
3. ✅ Attendre 5 secondes (polling interval)

### Tests échouent

```bash
# Réinstaller les dépendances
rm -rf node_modules package-lock.json
npm install
```

### TypeScript errors

```bash
# Vérifier la compilation
cd backend && npx tsc --noEmit
cd frontend && npx tsc --noEmit
```

---

## 🏗️ Build Production

### Backend
```bash
cd backend
npm run build    # Compile TypeScript → dist/
npm start        # Run production build
```

### Frontend
```bash
cd frontend
npm run build    # Vite build → dist/
npm run preview  # Preview production build
```

---

## 📖 Development Workflow

### Starting a Session
1. Pull latest code: `git pull origin 001-tech-first-impl`
2. Start backend: `cd backend && npm run dev`
3. Start frontend: `cd frontend && npm run dev`
4. Open browser: http://localhost:5173

### Making Changes (TDD Approach)
1. **Write test first** (test should FAIL)
2. **Run test**: `npm run test:watch`
3. **Implement minimal code** to make test pass
4. **Verify test passes** (GREEN)
5. **Refactor** if needed (keep tests green)

### Verifying Changes
```bash
# Run all tests
cd backend && npm test && cd ../frontend && npm test

# Manual integration test
# 1. Both services running
# 2. Open http://localhost:5173
# 3. Click button → Alert shows
# 4. Stop backend → Button disables
```

---

## 🎓 Constitution Principles

This project follows 5 core principles (see `.specify/memory/constitution.md`):

1. **Test-First Development** (NON-NEGOTIABLE): Write tests before implementation
2. **Code Quality**: Strict TypeScript, consistent patterns, clear documentation
3. **Data Integrity**: Type validation, error handling, data consistency
4. **UX First**: Responsive design, clear feedback, accessibility
5. **Simplicity**: Minimize dependencies, clear architecture, pragmatic solutions

---

## 📋 Project Status

**Version**: 1.0.0 (Technical Foundation MVP)  
**Branch**: `001-tech-first-impl`  
**Status**: ✅ **COMPLETE**

**Completion Summary**:
- 55/55 tasks completed
- 18/18 tests passing (8 backend + 10 frontend)
- 2/2 user stories implemented
- Backend + Frontend fully integrated
- Documentation complete

**Next Steps** (Future work):
- Add more features (contact management, search, etc.)
- Implement linting (ESLint + Prettier)
- Add CI/CD pipeline
- Deploy to production environment

---

## 📝 License

ISC

---

## 🤝 Contributing

1. Read the [Constitution](.specify/memory/constitution.md) (required)
2. Follow TDD workflow (tests first, always)
3. Maintain TypeScript strict mode
4. Document all changes
5. Ensure all tests pass before committing

---

**Questions?** See [quickstart.md](specs/001-tech-first-impl/quickstart.md) for detailed setup instructions.
