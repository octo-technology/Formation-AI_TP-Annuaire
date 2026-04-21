/**
 * Type definitions for Person entities
 * Frontend types for Annuaire person search feature
 */

/**
 * Person entity returned by API
 * All fields required for display in search results and person card
 */
export interface Person {
  uid: number;
  quadri: string;
  nom: string;
  prenom: string;
  dateEntree: string; // ISO 8601 date (YYYY-MM-DD)
  organisation: string;
  manager: PersonReference | null; // Resolved manager reference or null
  photoFilename: string;
}

/**
 * Reference to a person (typically a manager)
 * Lightweight version with only essential display info
 */
export interface PersonReference {
  uid: number;
  nom: string;
  prenom: string;
}
