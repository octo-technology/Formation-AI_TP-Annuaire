/**
 * Session Cache Service
 * Manages 12-hour caching of person data in localStorage
 */

import type { Person } from '../types/person';

const CACHE_KEY = 'annuaire_people';
const TWELVE_HOURS = 12 * 60 * 60 * 1000; // 12 hours in milliseconds

interface CachedData {
  timestamp: number;
  data: Person[];
}

/**
 * Get cached persons from localStorage
 * Returns null if cache expired or not found
 */
export function getCachedPeople(): Person[] | null {
  try {
    const cached = localStorage.getItem(CACHE_KEY);
    if (!cached) return null;
    
    const { timestamp, data }: CachedData = JSON.parse(cached);
    const age = Date.now() - timestamp;
    
    if (age > TWELVE_HOURS) {
      // Cache expired, remove it
      localStorage.removeItem(CACHE_KEY);
      return null;
    }
    
    return data;
  } catch (error) {
    console.error('Error reading cache:', error);
    return null;
  }
}

/**
 * Save persons to localStorage cache with current timestamp
 */
export function setCachedPeople(data: Person[]): void {
  try {
    const cached: CachedData = {
      timestamp: Date.now(),
      data
    };
    localStorage.setItem(CACHE_KEY, JSON.stringify(cached));
  } catch (error) {
    console.error('Error writing cache:', error);
  }
}

/**
 * Clear the cache
 */
export function clearCache(): void {
  try {
    localStorage.removeItem(CACHE_KEY);
  } catch (error) {
    console.error('Error clearing cache:', error);
  }
}
