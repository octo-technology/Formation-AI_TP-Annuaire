/**
 * Health Check Route Handler
 * 
 * Implements GET /api/health endpoint
 * Returns current operational status of the backend service
 * 
 * Specification: specs/001-tech-first-impl/contracts/health.md
 */

import { Router, Request, Response } from 'express';
import { createHealthResponse } from '../types/health';

/**
 * Health check router
 */
export const healthRouter = Router();

/**
 * GET /health
 * 
 * Returns health status of the backend service
 * 
 * @route GET /health
 * @returns {HealthResponse} 200 - Health status with timestamp
 * 
 * @example
 * Response body:
 * {
 *   "status": "healthy",
 *   "timestamp": "2026-03-19T10:30:45.123Z",
 *   "message": "Backend service is running"
 * }
 */
healthRouter.get('/health', (_req: Request, res: Response) => {
  const healthResponse = createHealthResponse('healthy', 'Backend service is running');
  
  res.status(200).json(healthResponse);
});
