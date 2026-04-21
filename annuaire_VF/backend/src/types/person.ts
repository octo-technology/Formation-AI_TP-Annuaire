/**
 * Type definitions for Person entities
 * Backend types for Annuaire person search feature
 */

/**
 * Storage model - represents person data as stored in JSON file
 * Manager is referenced by ID, not resolved
 */
export interface PersonStorage {
  uid: number;
  quadri: string;
  nom: string;
  prenom: string;
  dateEntree: string; // ISO 8601 date (YYYY-MM-DD)
  organisation: string;
  managerId: number | null; // ID reference (not resolved)
  photoFilename: string;
}

/**
 * API model - represents person data as exposed via REST API
 * Manager reference is resolved to include basic info
 */
export interface Person {
  uid: number;
  quadri: string;
  nom: string;
  prenom: string;
  dateEntree: string; // ISO 8601 date (YYYY-MM-DD)
  organisation: string;
  manager: PersonReference | null; // Resolved reference with details
  photoFilename: string;
}

/**
 * Reference to a person (manager)
 * Lightweight version with only essential info
 */
export interface PersonReference {
  uid: number;
  nom: string;
  prenom: string;
}
