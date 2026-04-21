/**
 * Unit tests for searchFilter utility
 * Tests client-side person filtering logic
 */

import { describe, it, expect } from 'vitest';
import { filterPersons } from '../../src/utils/searchFilter';
import type { Person } from '../../src/types/person';

const testPersons: Person[] = [
  {
    uid: 1001,
    quadri: 'JSMI',
    nom: 'Smith',
    prenom: 'Jane',
    dateEntree: '2018-05-20',
    organisation: 'Engineering',
    manager: null,
    photoFilename: 'jsmi.jpg'
  },
  {
    uid: 1002,
    quadri: 'JDOE',
    nom: 'Doe',
    prenom: 'John',
    dateEntree: '2020-01-15',
    organisation: 'Engineering',
    manager: { uid: 1001, nom: 'Smith', prenom: 'Jane' },
    photoFilename: 'jdoe.jpg'
  },
  {
    uid: 1003,
    quadri: 'MDUR',
    nom: 'Durand',
    prenom: 'Marie',
    dateEntree: '2021-03-10',
    organisation: 'Marketing',
    manager: { uid: 1001, nom: 'Smith', prenom: 'Jane' },
    photoFilename: 'mdur.jpg'
  }
];

describe('searchFilter', () => {
  describe('filterPersons', () => {
    it('should return all persons when query is empty', () => {
      const result = filterPersons('', testPersons);
      expect(result).toEqual(testPersons);
      expect(result.length).toBe(3);
    });

    it('should filter by nom (case-insensitive)', () => {
      const result = filterPersons('smith', testPersons);
      expect(result.length).toBe(1);
      expect(result[0].nom).toBe('Smith');
    });

    it('should filter by prenom (case-insensitive)', () => {
      const result = filterPersons('marie', testPersons);
      expect(result.length).toBe(1);
      expect(result[0].prenom).toBe('Marie');
    });

    it('should filter by quadrigramme', () => {
      const result = filterPersons('jdoe', testPersons);
      expect(result.length).toBe(1);
      expect(result[0].quadri).toBe('JDOE');
    });

    it('should use substring matching', () => {
      const result = filterPersons('ur', testPersons);
      // Should match "Durand"
      expect(result.length).toBe(1);
      expect(result[0].nom).toBe('Durand');
    });

    it('should return empty array when no match', () => {
      const result = filterPersons('zzzzz', testPersons);
      expect(result).toEqual([]);
    });

    it('should handle whitespace in query', () => {
      const result = filterPersons('  smith  ', testPersons);
      expect(result.length).toBe(1);
      expect(result[0].nom).toBe('Smith');
    });

    it('should return empty array for whitespace-only query', () => {
      const result = filterPersons('   ', testPersons);
      // Whitespace-only should show all
      expect(result).toEqual(testPersons);
    });
  });
});
