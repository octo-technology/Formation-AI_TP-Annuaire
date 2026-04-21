/**
 * Tests for People API Service
 */

import { describe, it, expect, beforeEach, vi, afterEach } from 'vitest';
import { fetchPeople } from '../src/services/peopleApi';
import * as sessionCache from '../src/services/sessionCache';
import type { Person } from '../src/types/person';

// Mock fetch
global.fetch = vi.fn();

describe('peopleApi', () => {
  const mockPersons: Person[] = [
    {
      uid: 'user001',
      quadri: 'SMIT',
      nom: 'Smith',
      prenom: 'John',
      organisation: 'IT',
      dateEntree: '2020-01-15',
      manager: null
    }
  ];

  beforeEach(() => {
    vi.clearAllMocks();
    vi.spyOn(console, 'log').mockImplementation(() => {});
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  describe('fetchPeople', () => {
    it('should return cached data if available', async () => {
      vi.spyOn(sessionCache, 'getCachedPeople').mockReturnValue(mockPersons);
      vi.spyOn(sessionCache, 'setCachedPeople').mockImplementation(() => {});
      
      const result = await fetchPeople();
      
      expect(result).toEqual(mockPersons);
      expect(sessionCache.getCachedPeople).toHaveBeenCalled();
      expect(global.fetch).not.toHaveBeenCalled();
    });

    it('should fetch from API when cache is empty', async () => {
      vi.spyOn(sessionCache, 'getCachedPeople').mockReturnValue(null);
      vi.spyOn(sessionCache, 'setCachedPeople').mockImplementation(() => {});
      
      (global.fetch as any).mockResolvedValue({
        ok: true,
        json: async () => ({ people: mockPersons })
      });
      
      const result = await fetchPeople();
      
      expect(result).toEqual(mockPersons);
      expect(sessionCache.getCachedPeople).toHaveBeenCalled();
      expect(global.fetch).toHaveBeenCalledWith('/api/people');
      expect(sessionCache.setCachedPeople).toHaveBeenCalledWith(mockPersons);
    });

    it('should throw error when API request fails', async () => {
      vi.spyOn(sessionCache, 'getCachedPeople').mockReturnValue(null);
      
      (global.fetch as any).mockResolvedValue({
        ok: false,
        statusText: 'Internal Server Error'
      });
      
      await expect(fetchPeople()).rejects.toThrow('Failed to fetch people: Internal Server Error');
    });

    it('should throw error when network request fails', async () => {
      vi.spyOn(sessionCache, 'getCachedPeople').mockReturnValue(null);
      
      (global.fetch as any).mockRejectedValue(new Error('Network error'));
      
      await expect(fetchPeople()).rejects.toThrow('Network error');
    });
  });
});
