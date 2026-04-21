/**
 * People Service
 * 
 * Provides functionality to fetch and cache people directory data
 * from the backend API
 */

import { Person, isPeopleArray } from '../types/people';

/**
 * Cache key for sessionStorage
 */
const CACHE_KEY = 'annuaire_people_cache';

/**
 * Cache duration: 12 hours in milliseconds
 */
const CACHE_DURATION_MS = 12 * 60 * 60 * 1000; // 12 hours

/**
 * Cache data structure
 */
interface PeopleCache {
  data: Person[];
  timestamp: number;
  expiresIn: number;
}

/**
 * Fetch people from the backend API
 * 
 * Calls GET /api/people and validates the response
 * 
 * @returns Promise<Person[]> - Array of validated Person objects
 * @throws Error if request fails or data is invalid
 */
export async function fetchPeople(): Promise<Person[]> {
  try {
    const response = await fetch('/api/people');
    
    // Check if response is successful
    if (!response.ok) {
      console.error(`Failed to fetch people: HTTP ${response.status}`);
      throw new Error(`Failed to fetch people: HTTP ${response.status}`);
    }
    
    // Parse JSON response
    const data = await response.json();
    
    // Validate response structure using type guard
    if (!isPeopleArray(data)) {
      console.error('People data has invalid structure:', data);
      throw new Error('Invalid people data structure received from API');
    }
    
    console.log(`Successfully fetched ${data.length} people from API`);
    return data;
    
  } catch (error) {
    // Network error or other exception
    if (error instanceof Error) {
      console.error('Error fetching people:', error.message);
      throw error;
    }
    
    console.error('Unknown error fetching people:', error);
    throw new Error('Failed to fetch people data');
  }
}

/**
 * Load people with caching mechanism
 * 
 * Checks sessionStorage for cached data. If cache is valid (< 12h old),
 * returns cached data. Otherwise, fetches fresh data from API and updates cache.
 * 
 * @returns Promise<Person[]> - Array of Person objects
 * @throws Error if fetch fails and no valid cache exists
 */
export async function loadPeopleWithCache(): Promise<Person[]> {
  try {
    // Check if cache exists
    const cachedDataStr = sessionStorage.getItem(CACHE_KEY);
    
    if (cachedDataStr) {
      try {
        const cachedData: PeopleCache = JSON.parse(cachedDataStr);
        
        // Check if cache is still valid
        const now = Date.now();
        const cacheAge = now - cachedData.timestamp;
        
        if (cacheAge < cachedData.expiresIn) {
          // Cache is still valid
          console.log(`Using cached people data (age: ${Math.round(cacheAge / 60000)} minutes)`);
          
          // Validate cached data before returning
          if (isPeopleArray(cachedData.data)) {
            return cachedData.data;
          } else {
            console.warn('Cached data is invalid, fetching fresh data');
          }
        } else {
          console.log('Cache expired, fetching fresh data');
        }
      } catch (parseError) {
        console.warn('Failed to parse cached data, fetching fresh data');
      }
    }
    
    // No valid cache, fetch from API
    const freshData = await fetchPeople();
    
    // Store in cache
    const cacheData: PeopleCache = {
      data: freshData,
      timestamp: Date.now(),
      expiresIn: CACHE_DURATION_MS
    };
    
    sessionStorage.setItem(CACHE_KEY, JSON.stringify(cacheData));
    console.log('People data cached successfully');
    
    return freshData;
    
  } catch (error) {
    // If fetch fails, try to return stale cache as fallback
    const cachedDataStr = sessionStorage.getItem(CACHE_KEY);
    if (cachedDataStr) {
      try {
        const cachedData: PeopleCache = JSON.parse(cachedDataStr);
        if (isPeopleArray(cachedData.data)) {
          console.warn('Using stale cache as fallback due to fetch error');
          return cachedData.data;
        }
      } catch {
        // Ignore parse errors, will throw original error
      }
    }
    
    // No valid cache and fetch failed
    throw error;
  }
}

/**
 * Clear the people data cache
 * 
 * Removes cached data from sessionStorage.
 * Useful to force a refresh of data.
 */
export function clearPeopleCache(): void {
  sessionStorage.removeItem(CACHE_KEY);
  console.log('People cache cleared');
}
