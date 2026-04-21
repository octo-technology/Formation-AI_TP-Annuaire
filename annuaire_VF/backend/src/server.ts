/**
 * Express Server Configuration
 * 
 * Main server file for the backend service
 * Configures Express app with routes and middleware
 */

import express, { Express, Request, Response, NextFunction } from 'express';
import { healthRouter } from './routes/health';
import peopleRouter from './routes/people';

/**
 * Create and configure Express application
 */
export const app: Express = express();

/**
 * Middleware configuration
 */

// Parse JSON request bodies
app.use(express.json());

// Parse URL-encoded request bodies
app.use(express.urlencoded({ extended: true }));

/**
 * Request logging middleware (optional - for debugging)
 */
app.use((req: Request, _res: Response, next: NextFunction) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
  next();
});

/**
 * Routes
 */

// Health check endpoint at /api/health
app.use('/api', healthRouter);

// People directory endpoint at /api/people
app.use('/api', peopleRouter);

/**
 * 404 handler for undefined routes
 */
app.use((_req: Request, res: Response) => {
  res.status(404).json({
    error: 'Not Found',
    message: 'The requested resource does not exist',
  });
});

/**
 * Global error handler
 */
app.use((err: Error, _req: Request, res: Response, _next: NextFunction) => {
  console.error('Server error:', err);
  
  res.status(500).json({
    error: 'Internal Server Error',
    message: 'An unexpected error occurred',
  });
});

/**
 * Start server if this file is run directly
 */
// Check if this module is the main entry point (ES module compatible)
const isMainModule = import.meta.url === `file://${process.argv[1]}`;

if (isMainModule) {
  const PORT = process.env.PORT || 3001;
  
  app.listen(PORT, () => {
    console.log(`Backend server running on http://localhost:${PORT}`);
    console.log(`Health check available at http://localhost:${PORT}/api/health`);
  });
}
