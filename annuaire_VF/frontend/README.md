# Annuaire Frontend

Frontend application for Annuaire built with React, TypeScript, and Vite.

## Features

- **Landing Page**: Welcome page with image and call-to-action button
- **Health Check Integration**: Automatically polls backend every 5 seconds
- **Dynamic Button State**: Button enabled/disabled based on backend availability
- **TypeScript**: Full type safety with React 18
- **Fast Development**: Hot module replacement with Vite
- **Comprehensive Tests**: Unit tests with Vitest and React Testing Library

## Tech Stack

- **UI Library**: React 18.2.0
- **Language**: TypeScript 5.3.3
- **Build Tool**: Vite 5.0.10
- **Testing**: Vitest 1.1.0 + React Testing Library
- **Styling**: Vanilla CSS (no framework)

## Prerequisites

- Node.js >= 18.0.0
- npm >= 9.0.0
- **Backend service running** on `http://localhost:3001`

## Installation

```bash
npm install
```

## Development

Start the development server:

```bash
npm run dev
```

The frontend will start on `http://localhost:5173`

### API Proxy

Vite automatically proxies `/api/*` requests to `http://localhost:3001` (backend).

This eliminates CORS issues during development.

### Hot Module Replacement (HMR)

Changes to `.tsx`, `.ts`, `.css` files are reflected instantly without full page reload.

## Building

Build the application for production:

```bash
npm run build
```

Output will be in the `dist/` directory.

Preview the production build:

```bash
npm run preview
```

## Testing

Run all tests:

```bash
npm test
```

Run tests in watch mode:

```bash
npm run test:watch
```

Run tests with coverage:

```bash
npm run test:coverage
```

### Test Coverage

The test suite covers:
- Landing page renders with image
- Button presence and labeling
- Button disabled when backend unavailable
- Button enabled when backend available
- Alert shown on button click ("en cours de dev")
- Disabled button does nothing on click
- Health check service calls /api/health
- Network error handling

All tests follow TDD methodology and are located in `tests/`.

## Project Structure

```
frontend/
├── src/
│   ├── components/
│   │   └── LandingPage.tsx    # Main landing page component
│   ├── services/
│   │   └── healthCheck.ts     # Health check API service
│   ├── styles/
│   │   └── App.css            # Application styles
│   ├── types/
│   │   └── health.ts          # TypeScript type definitions
│   ├── assets/
│   │   └── imageLanding.svg   # Landing page image
│   ├── App.tsx                # Root component
│   ├── main.tsx               # Application entry point
│   └── vite-env.d.ts          # Vite/SVG type declarations
├── tests/
│   ├── setup.ts               # Test configuration
│   ├── LandingPage.test.tsx   # Landing page tests
│   └── healthCheck.test.ts    # Health check service tests
├── public/                     # Static assets
├── index.html                 # HTML entry point
├── package.json               # Dependencies and scripts
├── tsconfig.json              # TypeScript configuration
├── tsconfig.node.json         # TypeScript config for Vite
├── vite.config.ts             # Vite + Vitest configuration
└── README.md                  # This file
```

## Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start development server on port 5173 |
| `npm run build` | Build for production (outputs to dist/) |
| `npm run preview` | Preview production build locally |
| `npm test` | Run all tests once |
| `npm run test:watch` | Run tests in watch mode |
| `npm run test:coverage` | Run tests with coverage report |

## Configuration

### Port

Default port: `5173`

Override in `vite.config.ts`:
```typescript
server: {
  port: 3000
}
```

### Backend URL

The frontend assumes the backend runs on `http://localhost:3001`.

To change this, update the proxy configuration in `vite.config.ts`:
```typescript
server: {
  proxy: {
    '/api': {
      target: 'http://localhost:4000', // Change to your backend URL
      changeOrigin: true,
    },
  },
}
```

## Features Walkthrough

### Landing Page

The landing page displays:
1. **Image**: `imageLanding.svg` asset
2. **Title**: "Bienvenue dans l'Annuaire"
3. **Button**: "Accéder à l'annuaire"
   - **Enabled** when backend is healthy
   - **Disabled** when backend is unavailable
4. **Status Indicator**: Shows backend availability in real-time
   - 🟢 Green: Backend available
   - 🔴 Red: Backend unavailable
   - 🟡 Yellow: Checking...

### Health Check Polling

The frontend automatically checks backend health:
- **Initial check** on page load
- **Polls every 5 seconds** thereafter
- **Updates button state** based on response

Button is enabled only when:
- Backend responds with HTTP 200
- Response contains `{"status": "healthy", ...}`

### Button Behavior

When **enabled**:
- Click shows alert: `"en cours de dev"`
- Full styling with hover effects

When **disabled**:
- Greyed out appearance
- No click interaction
- User cannot trigger alert

## Troubleshooting

### Backend not detected

**Symptom**: Button remains disabled, status shows "Backend indisponible"

**Solutions**:
1. Ensure backend is running: `cd ../backend && npm run dev`
2. Check backend is on port 3001: `curl http://localhost:3001/api/health`
3. Check browser console (F12) for errors

### Port 5173 already in use

```bash
# Find the process
lsof -i :5173

# Kill the process
kill -9 <PID>

# Or use a different port (edit vite.config.ts)
```

### Tests failing

Make sure dependencies are installed:
```bash
rm -rf node_modules package-lock.json
npm install
```

### TypeScript errors

Ensure `tsconfig.json` includes all necessary paths and the `src/` directory.

Run TypeScript check:
```bash
npx tsc --noEmit
```

### HMR not working

1. Restart the dev server
2. Clear browser cache
3. Check Vite documentation: https://vitejs.dev/guide/

## Development Workflow

1. **Start backend**: `cd ../backend && npm run dev`
2. **Start frontend**: `npm run dev`
3. **Open browser**: `http://localhost:5173`
4. **Make changes**: Edit `.tsx` or `.css` files
5. **See updates**: Changes reflect instantly (HMR)

## Building for Production

```bash
# Build
npm run build

# Preview build locally
npm run preview
```

The `dist/` folder contains optimized production assets:
- Minified JavaScript
- Optimized CSS
- Compressed assets

Deploy the `dist/` folder to any static hosting service (Vercel, Netlify, AWS S3, etc.).

## Contributing

This project follows TDD (Test-Driven Development):

1. Write failing tests first (RED phase)
2. Implement code to make tests pass (GREEN phase)
3. Refactor while keeping tests green (REFACTOR phase)

All code changes must include tests and maintain 100% test pass rate.

## License

ISC
