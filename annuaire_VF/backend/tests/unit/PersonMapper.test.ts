/**
 * Unit tests for PersonMapper
 * Tests the transformation from storage model to API model
 */

import { describe, it, expect } from 'vitest';
import { PersonMapper } from '../../src/models/PersonMapper';
import type { PersonStorage } from '../../src/types/person';

describe('PersonMapper', () => {
  describe('toApiModel', () => {
    it('should transform person with manager to API model', () => {
      const allPersons: PersonStorage[] = [
        {
          uid: 1001,
          quadri: 'JSMI',
          nom: 'Smith',
          prenom: 'Jane',
          dateEntree: '2018-05-20',
          organisation: 'Engineering',
          managerId: null,
          photoFilename: 'jsmi.jpg'
        },
        {
          uid: 1002,
          quadri: 'JDOE',
          nom: 'Doe',
          prenom: 'John',
          dateEntree: '2020-01-15',
          organisation: 'Engineering',
          managerId: 1001,
          photoFilename: 'jdoe.jpg'
        }
      ];

      const result = PersonMapper.toApiModel(allPersons[1], allPersons);

      expect(result).toEqual({
        uid: 1002,
        quadri: 'JDOE',
        nom: 'Doe',
        prenom: 'John',
        dateEntree: '2020-01-15',
        organisation: 'Engineering',
        manager: {
          uid: 1001,
          nom: 'Smith',
          prenom: 'Jane'
        },
        photoFilename: 'jdoe.jpg'
      });
    });

    it('should handle person without manager', () => {
      const allPersons: PersonStorage[] = [
        {
          uid: 1001,
          quadri: 'JSMI',
          nom: 'Smith',
          prenom: 'Jane',
          dateEntree: '2018-05-20',
          organisation: 'Engineering',
          managerId: null,
          photoFilename: 'jsmi.jpg'
        }
      ];

      const result = PersonMapper.toApiModel(allPersons[0], allPersons);

      expect(result.manager).toBeNull();
      expect(result.uid).toBe(1001);
    });

    it('should handle missing manager reference gracefully', () => {
      const allPersons: PersonStorage[] = [
        {
          uid: 1002,
          quadri: 'JDOE',
          nom: 'Doe',
          prenom: 'John',
          dateEntree: '2020-01-15',
          organisation: 'Engineering',
          managerId: 9999, // Manager does not exist
          photoFilename: 'jdoe.jpg'
        }
      ];

      const result = PersonMapper.toApiModel(allPersons[0], allPersons);

      // Should return null manager when reference not found
      expect(result.manager).toBeNull();
    });
  });
});
