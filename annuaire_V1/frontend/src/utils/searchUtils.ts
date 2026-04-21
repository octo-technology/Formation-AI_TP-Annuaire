/**
 * Search Utilities
 * 
 * Provides search and filtering functionality for people directory
 */

import { Person } from '../types/people';

/**
 * Filter people based on search query
 * 
 * Performs partial, case-insensitive search on:
 * - nom (last name)
 * - prenom (first name)
 * - poly (identifier)
 * - organisation (department/organization)
 * 
 * @param people - Array of Person objects to filter
 * @param query - Search query string
 * @returns Filtered array of Person objects matching the query
 * 
 * @example
 * const results = filterPeople(allPeople, "dup");
 * // Returns people with "dup" in name, poly, or organization
 * // e.g., "Dupont", "Dupuis", "IT Department"
 */
export function filterPeople(people: Person[], query: string): Person[] {
  // If query is empty, return all people
  if (!query.trim()) {
    return people;
  }
  
  // Normalize query for case-insensitive search
  const normalizedQuery = query.toLowerCase().trim();
  
  // Filter people based on search criteria
  return people.filter(person => 
    person.nom.toLowerCase().includes(normalizedQuery) ||
    person.prenom.toLowerCase().includes(normalizedQuery) ||
    person.poly.toLowerCase().includes(normalizedQuery) ||
    person.organisation.toLowerCase().includes(normalizedQuery)
  );
}
