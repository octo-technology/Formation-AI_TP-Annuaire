/**
 * Integration tests for GET /api/people endpoint
 * Tests the complete API contract
 */

import { describe, it, expect } from 'vitest';
import request from 'supertest';
import { app } from '../../src/server';

describe('GET /api/people', () => {
  it('should return 200 with array of persons', async () => {
    const response = await request(app).get('/api/people');
    
    expect(response.status).toBe(200);
    expect(response.body).toHaveProperty('people');
    expect(Array.isArray(response.body.people)).toBe(true);
  });

  it('should return persons with all required fields', async () => {
    const response = await request(app).get('/api/people');
    
    const person = response.body.people[0];
    expect(person).toHaveProperty('uid');
    expect(person).toHaveProperty('quadri');
    expect(person).toHaveProperty('nom');
    expect(person).toHaveProperty('prenom');
    expect(person).toHaveProperty('dateEntree');
    expect(person).toHaveProperty('organisation');
    expect(person).toHaveProperty('manager');
    expect(person).toHaveProperty('photoFilename');
  });

  it('should have resolved manager references or null', async () => {
    const response = await request(app).get('/api/people');
    
    const people = response.body.people;
    
    for (const person of people) {
      if (person.manager !== null) {
        // Manager should have uid, nom, prenom
        expect(person.manager).toHaveProperty('uid');
        expect(person.manager).toHaveProperty('nom');
        expect(person.manager).toHaveProperty('prenom');
      } else {
        // Manager can be null
        expect(person.manager).toBeNull();
      }
    }
  });

  it('should return all test persons from JSON file', async () => {
    const response = await request(app).get('/api/people');
    
    // Should have the 8 test persons we created
    expect(response.body.people.length).toBeGreaterThanOrEqual(8);
  });

  it('should return valid ISO date format', async () => {
    const response = await request(app).get('/api/people');
    
    const person = response.body.people[0];
    // Check date is in YYYY-MM-DD format
    expect(person.dateEntree).toMatch(/^\d{4}-\d{2}-\d{2}$/);
  });
});
