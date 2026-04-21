/**
 * Search filter utility
 * Client-side filtering of persons by nom, prenom, or quadrigramme
 */

import type { Person } from '../types/person';

/**
 * Filter persons by search query
 * Searches in nom, prenom, and quadrigramme fields
 * Case-insensitive substring matching
 * 
 * @param query - Search query string
 * @param persons - Array of persons to filter
 * @returns Filtered array of persons matching the query
 */
export function filterPersons(query: string, persons: Person[]): Person[] {
  const lowerQuery = query.toLowerCase().trim();
  
  // Empty or whitespace-only query returns all persons
  if (!lowerQuery) {
    return persons;
  }
  
  return persons.filter(person =>
    person.nom.toLowerCase().includes(lowerQuery) ||
    person.prenom.toLowerCase().includes(lowerQuery) ||
    person.quadri.toLowerCase().includes(lowerQuery)
  );
}
