/**
 * Unit tests for PersonService
 * Tests loading and transformation of person data from JSON
 */

import { describe, it, expect } from 'vitest';
import { PersonService } from '../../src/services/PersonService';

describe('PersonService', () => {
  describe('loadPeople', () => {
    it('should load and transform all persons from JSON file', async () => {
      const people = await PersonService.loadPeople();

      // Should return array
      expect(Array.isArray(people)).toBe(true);
      
      // Should have at least the test persons we created
      expect(people.length).toBeGreaterThan(0);
      
      // First person should have all required fields
      const firstPerson = people[0];
      expect(firstPerson).toHaveProperty('uid');
      expect(firstPerson).toHaveProperty('quadri');
      expect(firstPerson).toHaveProperty('nom');
      expect(firstPerson).toHaveProperty('prenom');
      expect(firstPerson).toHaveProperty('dateEntree');
      expect(firstPerson).toHaveProperty('organisation');
      expect(firstPerson).toHaveProperty('manager');
      expect(firstPerson).toHaveProperty('photoFilename');
    });

    it('should resolve manager references', async () => {
      const people = await PersonService.loadPeople();
      
      // Find a person with a manager
      const personWithManager = people.find(p => p.manager !== null);
      
      if (personWithManager) {
        expect(personWithManager.manager).toHaveProperty('uid');
        expect(personWithManager.manager).toHaveProperty('nom');
        expect(personWithManager.manager).toHaveProperty('prenom');
      }
    });

    it('should return persons without manager as null', async () => {
      const people = await PersonService.loadPeople();
      
      // Find a person without manager (typically directors)
      const personWithoutManager = people.find(p => p.manager === null);
      
      // Should have at least some persons without manager
      expect(personWithoutManager).toBeDefined();
    });
  });
});
