# Annuaire Backend

Backend service for Annuaire application built with Node.js, TypeScript, and Express.

## Features

- **Health Check Endpoint**: `GET /api/health` - Returns operational status
- **TypeScript**: Full type safety with strict mode
- **Testing**: Comprehensive test suite with Vitest
- **Hot Reload**: Development mode with tsx watch

## Tech Stack

- **Runtime**: Node.js 18 LTS
- **Framework**: Express 4.18.2
- **Language**: TypeScript 5.3.3
- **Testing**: Vitest 1.1.0 + Supertest
- **Dev Tools**: tsx (TypeScript execution with hot reload)

## Prerequisites

- Node.js >= 18.0.0
- npm >= 9.0.0

## Installation

```bash
npm install
```

## Development

Start the development server with hot reload:

```bash
npm run dev
```

The server will start on `http://localhost:3001`

### Available Endpoints

- `GET /api/health` - Health check endpoint
  - Returns: `{"status":"healthy","timestamp":"2026-03-19T10:30:45.123Z","message":"Backend service is running"}`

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
- Health endpoint returns 200 status
- Response is JSON format
- Response contains required fields (status, timestamp)
- Timestamp is valid ISO 8601 format
- Response time < 500ms
- Concurrent request handling
- Type guard validation

All tests follow TDD methodology and are located in `tests/health.test.ts`.

## Building

Build the TypeScript code for production:

```bash
npm run build
```

Compiled JavaScript will be output to the `dist/` directory.

Start the production build:

```bash
npm start
```

## Project Structure

```
backend/
├── src/
│   ├── routes/
│   │   └── health.ts        # Health check route handler
│   ├── types/
│   │   └── health.ts        # TypeScript type definitions
│   └── server.ts            # Express app configuration
├── tests/
│   ├── setup.ts             # Test configuration
│   └── health.test.ts       # Health endpoint tests
├── package.json             # Dependencies and scripts
├── tsconfig.json            # TypeScript configuration
├── vite.config.ts           # Vitest configuration
└── README.md                # This file
```

## Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start development server with hot reload (port 3001) |
| `npm run build` | Compile TypeScript to JavaScript in dist/ |
| `npm start` | Run the compiled production build |
| `npm test` | Run all tests once |
| `npm run test:watch` | Run tests in watch mode |
| `npm run test:coverage` | Run tests with coverage report |

## Configuration

### Port

Default port: `3001`

Override with environment variable:
```bash
PORT=4000 npm run dev
```

### Environment Variables

| Variable | Default | Description |
|----------|---------|-------------|
| `PORT` | `3001` | Server listening port |
| `NODE_ENV` | `development` | Environment mode (`development`, `test`, `production`) |

## API Documentation

### GET /api/health

Health check endpoint to verify backend service is operational.

**Request:**
```http
GET /api/health HTTP/1.1
Host: localhost:3001
```

**Response (200 OK):**
```json
{
  "status": "healthy",
  "timestamp": "2026-03-19T10:30:45.123Z",
  "message": "Backend service is running"
}
```

**Response Fields:**
- `status` (string): Either `"healthy"` or `"unhealthy"`
- `timestamp` (string): ISO 8601 timestamp
- `message` (string, optional): Human-readable status message

**Performance:**
- Response time: < 500ms
- Handles concurrent requests

See full API contract: `../specs/001-tech-first-impl/contracts/health.md`

## Troubleshooting

### Port already in use

If port 3001 is already in use:

```bash
# Find the process
lsof -i :3001

# Kill the process
kill -9 <PID>

# Or use a different port
PORT=4000 npm run dev
```

### TypeScript errors

Ensure all dependencies are installed:

```bash
rm -rf node_modules package-lock.json
npm install
```

### Tests failing

Make sure the server is not running while tests execute (tests start their own instance).

## Contributing

This project follows TDD (Test-Driven Development):

1. Write failing tests first (RED phase)
2. Implement code to make tests pass (GREEN phase)
3. Refactor while keeping tests green (REFACTOR phase)

All code changes must include tests and maintain 100% test pass rate.

## License

ISC
