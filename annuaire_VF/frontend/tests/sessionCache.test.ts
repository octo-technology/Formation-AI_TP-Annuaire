/**
 * Tests for Session Cache Service
 */

import { describe, it, expect, beforeEach, vi, afterEach } from 'vitest';
import { getCachedPeople, setCachedPeople, clearCache } from '../src/services/sessionCache';
import type { Person } from '../src/types/person';

// Mock localStorage
const localStorageMock = (() => {
  let store: Record<string, string> = {};

  return {
    getItem: (key: string) => store[key] || null,
    setItem: (key: string, value: string) => {
      store[key] = value;
    },
    removeItem: (key: string) => {
      delete store[key];
    },
    clear: () => {
      store = {};
    }
  };
})();

Object.defineProperty(window, 'localStorage', {
  value: localStorageMock
});

describe('sessionCache', () => {
  const mockPersons: Person[] = [
    {
      uid: 'user001',
      quadri: 'SMIT',
      nom: 'Smith',
      prenom: 'John',
      organisation: 'IT',
      dateEntree: '2020-01-15',
      manager: null
    },
    {
      uid: 'user002',
      quadri: 'DOEJ',
      nom: 'Doe',
      prenom: 'Jane',
      organisation: 'HR',
      dateEntree: '2021-03-20',
      manager: {
        uid: 'user001',
        quadri: 'SMIT',
        nom: 'Smith',
        prenom: 'John'
      }
    }
  ];

  beforeEach(() => {
    localStorageMock.clear();
    vi.clearAllMocks();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  describe('getCachedPeople', () => {
    it('should return null when cache is empty', () => {
      const result = getCachedPeople();
      expect(result).toBeNull();
    });

    it('should return cached data when cache is fresh', () => {
      setCachedPeople(mockPersons);
      const result = getCachedPeople();
      
      expect(result).toEqual(mockPersons);
    });

    it('should return null when cache is expired (>12 hours)', () => {
      // Set cache with old timestamp
      const twelveHoursAndOneMs = 12 * 60 * 60 * 1000 + 1;
      const oldTimestamp = Date.now() - twelveHoursAndOneMs;
      
      const cachedData = {
        timestamp: oldTimestamp,
        data: mockPersons
      };
      
      localStorageMock.setItem('annuaire_people', JSON.stringify(cachedData));
      
      const result = getCachedPeople();
      expect(result).toBeNull();
      
      // Should also remove expired cache
      expect(localStorageMock.getItem('annuaire_people')).toBeNull();
    });

    it('should return data when cache is at exactly 12 hours', () => {
      // Set cache at 12 hours minus 100ms (still fresh)
      const twelveHours = 12 * 60 * 60 * 1000;
      const timestamp = Date.now() - twelveHours + 100; // 100ms before expiration
      
      const cachedData = {
        timestamp: timestamp,
        data: mockPersons
      };
      
      localStorageMock.setItem('annuaire_people', JSON.stringify(cachedData));
      
      const result = getCachedPeople();
      expect(result).toEqual(mockPersons);
    });

    it('should handle invalid JSON gracefully', () => {
      const consoleErrorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
      
      localStorageMock.setItem('annuaire_people', 'invalid json');
      
      const result = getCachedPeople();
      expect(result).toBeNull();
      expect(consoleErrorSpy).toHaveBeenCalled();
      
      consoleErrorSpy.mockRestore();
    });
  });

  describe('setCachedPeople', () => {
    it('should save data with current timestamp', () => {
      const beforeTime = Date.now();
      setCachedPeople(mockPersons);
      const afterTime = Date.now();
      
      const cached = localStorageMock.getItem('annuaire_people');
      expect(cached).not.toBeNull();
      
      const parsed = JSON.parse(cached!);
      expect(parsed.data).toEqual(mockPersons);
      expect(parsed.timestamp).toBeGreaterThanOrEqual(beforeTime);
      expect(parsed.timestamp).toBeLessThanOrEqual(afterTime);
    });

    it('should handle localStorage errors gracefully', () => {
      const consoleErrorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
      
      // Mock setItem to throw error
      vi.spyOn(localStorageMock, 'setItem').mockImplementation(() => {
        throw new Error('QuotaExceededError');
      });
      
      // Should not throw
      expect(() => setCachedPeople(mockPersons)).not.toThrow();
      expect(consoleErrorSpy).toHaveBeenCalled();
      
      consoleErrorSpy.mockRestore();
    });
  });

  describe('clearCache', () => {
    it('should remove cached data', () => {
      setCachedPeople(mockPersons);
      expect(localStorageMock.getItem('annuaire_people')).not.toBeNull();
      
      clearCache();
      expect(localStorageMock.getItem('annuaire_people')).toBeNull();
    });

    it('should handle errors gracefully', () => {
      const consoleErrorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
      
      // Mock removeItem to throw error
      vi.spyOn(localStorageMock, 'removeItem').mockImplementation(() => {
        throw new Error('Storage error');
      });
      
      // Should not throw
      expect(() => clearCache()).not.toThrow();
      expect(consoleErrorSpy).toHaveBeenCalled();
      
      consoleErrorSpy.mockRestore();
    });
  });
});
