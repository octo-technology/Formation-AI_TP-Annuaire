/**
 * People API Routes
 * Handles requests for person directory data
 */

import { Router, Request, Response } from 'express';
import { PersonService } from '../services/PersonService';

const router = Router();

/**
 * GET /api/people
 * Returns all persons with resolved manager references
 */
router.get('/people', async (req: Request, res: Response) => {
  try {
    const people = await PersonService.loadPeople();
    
    res.json({ people });
  } catch (error) {
    console.error('Error loading people:', error);
    
    res.status(500).json({
      error: 'Unable to load person data',
      code: 'DATA_LOAD_ERROR'
    });
  }
});

export default router;
