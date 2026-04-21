/**
 * People API Client
 * Fetches person data from backend API with caching
 */

import type { Person } from '../types/person';
import { getCachedPeople, setCachedPeople } from './sessionCache';

/**
 * Fetch all persons from API
 * Uses cache if available and not expired
 */
export async function fetchPeople(): Promise<Person[]> {
  // Try cache first
  const cached = getCachedPeople();
  if (cached) {
    console.log('Using cached person data');
    return cached;
  }
  
  // Fetch from API
  console.log('Fetching person data from API');
  const response = await fetch('/api/people');
  
  if (!response.ok) {
    throw new Error(`Failed to fetch people: ${response.statusText}`);
  }
  
  const data = await response.json();
  const people: Person[] = data.people;
  
  // Cache the result
  setCachedPeople(people);
  
  return people;
}
