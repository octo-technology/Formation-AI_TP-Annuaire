/**
 * People Endpoint Tests
 * 
 * Tests for GET /api/people endpoint
 * 
 * These tests validate the people directory endpoint functionality
 * including data loading, validation, and response format.
 * 
 * Test coverage for US2 acceptance criteria
 */

import { describe, it, expect } from 'vitest';
import request from 'supertest';
import { app } from '../src/server';
import { isPeopleArray, isPerson } from '../src/types/people';

/**
 * T100: GET /api/people returns 200 status
 * Validates: Endpoint exists and responds successfully
 */
describe('GET /api/people', () => {
  it('T100: should return 200 status code', async () => {
    const response = await request(app).get('/api/people');
    expect(response.status).toBe(200);
  });

  /**
   * T101: Response is a JSON array
   * Validates: Response format is correct
   */
  it('T101: should return an array', async () => {
    const response = await request(app).get('/api/people');
    expect(Array.isArray(response.body)).toBe(true);
  });

  /**
   * T102: Response Content-Type is application/json
   * Validates: Proper content type header
   */
  it('T102: should return Content-Type application/json', async () => {
    const response = await request(app).get('/api/people');
    expect(response.headers['content-type']).toMatch(/application\/json/);
  });

  /**
   * T103: Each element has required fields
   * Validates: Data structure matches Person interface
   */
  it('T103: should return valid Person objects with all required fields', async () => {
    const response = await request(app).get('/api/people');
    
    expect(isPeopleArray(response.body)).toBe(true);
    
    // Check first person has all required fields
    const firstPerson = response.body[0];
    expect(firstPerson).toHaveProperty('uid');
    expect(firstPerson).toHaveProperty('poly');
    expect(firstPerson).toHaveProperty('nom');
    expect(firstPerson).toHaveProperty('prenom');
    expect(firstPerson).toHaveProperty('dateEntree');
    expect(firstPerson).toHaveProperty('organisation');
    expect(firstPerson).toHaveProperty('manager');
    expect(firstPerson).toHaveProperty('photo');
  });

  /**
   * T104: Managers have simplified structure
   * Validates: Manager objects contain only uid, nom, prenom, poly
   */
  it('T104: should have managers with simplified structure', async () => {
    const response = await request(app).get('/api/people');
    
    // Find a person with a manager
    const personWithManager = response.body.find((p: any) => p.manager !== null);
    
    expect(personWithManager).toBeDefined();
    expect(personWithManager.manager).toHaveProperty('uid');
    expect(personWithManager.manager).toHaveProperty('nom');
    expect(personWithManager.manager).toHaveProperty('prenom');
    expect(personWithManager.manager).toHaveProperty('poly');
    
    // Manager should NOT have these fields (simplified structure)
    expect(personWithManager.manager).not.toHaveProperty('dateEntree');
    expect(personWithManager.manager).not.toHaveProperty('organisation');
    expect(personWithManager.manager).not.toHaveProperty('photo');
  });

  /**
   * T105: Dates are in ISO 8601 format
   * Validates: Date format is YYYY-MM-DD
   */
  it('T105: should have dates in ISO 8601 format (YYYY-MM-DD)', async () => {
    const response = await request(app).get('/api/people');
    
    const isoDateRegex = /^\d{4}-\d{2}-\d{2}$/;
    
    response.body.forEach((person: any) => {
      expect(person.dateEntree).toMatch(isoDateRegex);
      
      // Verify it's a valid date
      const date = new Date(person.dateEntree);
      expect(isNaN(date.getTime())).toBe(false);
    });
  });

  /**
   * T106: Response time is < 500ms
   * Validates: Performance requirement
   */
  it('T106: should respond in less than 500ms', async () => {
    const startTime = Date.now();
    await request(app).get('/api/people');
    const duration = Date.now() - startTime;
    
    expect(duration).toBeLessThan(500);
  });

  /**
   * T107: Handles multiple concurrent requests
   * Validates: Concurrency handling
   */
  it('T107: should handle multiple concurrent requests', async () => {
    const requests = Array(5)
      .fill(null)
      .map(() => request(app).get('/api/people'));
    
    const responses = await Promise.all(requests);
    
    responses.forEach(response => {
      expect(response.status).toBe(200);
      expect(Array.isArray(response.body)).toBe(true);
      expect(isPeopleArray(response.body)).toBe(true);
    });
  });

  /**
   * T108: Returns expected number of people from test data
   * Validates: Data loading works correctly
   */
  it('T108: should return the expected test data (13 people)', async () => {
    const response = await request(app).get('/api/people');
    
    // We created 13 people in the test data
    expect(response.body.length).toBe(13);
  });

  /**
   * T109: Data includes variety of organizations
   * Validates: Test data diversity
   */
  it('T109: should include people from different organizations', async () => {
    const response = await request(app).get('/api/people');
    
    const organizations = new Set(response.body.map((p: any) => p.organisation));
    
    // Should have at least 3 different organizations
    expect(organizations.size).toBeGreaterThanOrEqual(3);
  });

  /**
   * T110: Some people have managers, some don't
   * Validates: Test data includes both cases
   */
  it('T110: should include people with and without managers', async () => {
    const response = await request(app).get('/api/people');
    
    const withManager = response.body.filter((p: any) => p.manager !== null);
    const withoutManager = response.body.filter((p: any) => p.manager === null);
    
    expect(withManager.length).toBeGreaterThan(0);
    expect(withoutManager.length).toBeGreaterThan(0);
  });
});

/**
 * Additional validation tests for Person type guards
 */
describe('Person type validation', () => {
  it('should validate correct Person objects', async () => {
    const validPerson = {
      uid: 1001,
      poly: 'ABCD',
      nom: 'Dupont',
      prenom: 'Jean',
      dateEntree: '2020-01-15',
      organisation: 'IT Department',
      manager: {
        uid: 1002,
        nom: 'Martin',
        prenom: 'Sophie',
        poly: 'EFGH'
      },
      photo: 'dupont_jean.jpg'
    };
    
    expect(isPerson(validPerson)).toBe(true);
  });

  it('should reject Person objects with missing fields', async () => {
    const invalidPerson = {
      uid: 1001,
      poly: 'ABCD',
      nom: 'Dupont',
      // Missing prenom and other fields
    };
    
    expect(isPerson(invalidPerson)).toBe(false);
  });

  it('should reject Person objects with invalid date format', async () => {
    const invalidPerson = {
      uid: 1001,
      poly: 'ABCD',
      nom: 'Dupont',
      prenom: 'Jean',
      dateEntree: 'invalid-date',
      organisation: 'IT Department',
      manager: null,
      photo: 'dupont_jean.jpg'
    };
    
    expect(isPerson(invalidPerson)).toBe(false);
  });

  it('should accept Person objects with null manager', async () => {
    const validPerson = {
      uid: 1001,
      poly: 'ABCD',
      nom: 'Dupont',
      prenom: 'Jean',
      dateEntree: '2020-01-15',
      organisation: 'IT Department',
      manager: null,
      photo: 'dupont_jean.jpg'
    };
    
    expect(isPerson(validPerson)).toBe(true);
  });
});
