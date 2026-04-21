/**
 * People Types for Frontend
 * 
 * Type definitions and validation for people/directory
 * Duplicated from backend for frontend/backend separation
 */

/**
 * Manager interface - simplified to avoid deep recursion
 * Contains only essential identification fields
 */
export interface Manager {
  /** Unique identifier */
  uid: number;
  
  /** Last name */
  nom: string;
  
  /** First name */
  prenom: string;
  
  /** Polytechnique identifier (4-5 characters) */
  poly: string;
}

/**
 * Person interface - complete employee record
 * Represents a person in the directory
 */
export interface Person {
  /** Unique identifier */
  uid: number;
  
  /** Polytechnique identifier (4-5 characters) */
  poly: string;
  
  /** Last name */
  nom: string;
  
  /** First name */
  prenom: string;
  
  /** Entry date in ISO 8601 format (YYYY-MM-DD) */
  dateEntree: string;
  
  /** Organization/department name */
  organisation: string;
  
  /** Manager information (null if no manager) */
  manager: Manager | null;
  
  /** Photo filename (e.g., "dupont_jean.jpg") */
  photo: string;
}

/**
 * Type guard to validate Manager objects
 * 
 * @param obj - Object to validate
 * @returns true if obj is a valid Manager
 */
export function isManager(obj: unknown): obj is Manager {
  if (!obj || typeof obj !== 'object') {
    return false;
  }

  const manager = obj as Record<string, unknown>;

  // Check uid field - must be a positive number
  if (typeof manager.uid !== 'number' || manager.uid <= 0) {
    return false;
  }

  // Check nom field - must be non-empty string
  if (typeof manager.nom !== 'string' || manager.nom.trim().length === 0) {
    return false;
  }

  // Check prenom field - must be non-empty string
  if (typeof manager.prenom !== 'string' || manager.prenom.trim().length === 0) {
    return false;
  }

  // Check poly field - must be non-empty string
  if (typeof manager.poly !== 'string' || manager.poly.trim().length === 0) {
    return false;
  }

  return true;
}

/**
 * Type guard to validate Person objects
 * 
 * @param obj - Object to validate
 * @returns true if obj is a valid Person
 */
export function isPerson(obj: unknown): obj is Person {
  if (!obj || typeof obj !== 'object') {
    return false;
  }

  const person = obj as Record<string, unknown>;

  // Check uid field - must be a positive number
  if (typeof person.uid !== 'number' || person.uid <= 0) {
    return false;
  }

  // Check poly field - must be non-empty string
  if (typeof person.poly !== 'string' || person.poly.trim().length === 0) {
    return false;
  }

  // Check nom field - must be non-empty string
  if (typeof person.nom !== 'string' || person.nom.trim().length === 0) {
    return false;
  }

  // Check prenom field - must be non-empty string
  if (typeof person.prenom !== 'string' || person.prenom.trim().length === 0) {
    return false;
  }

  // Check dateEntree field - must be valid ISO 8601 date (YYYY-MM-DD)
  if (typeof person.dateEntree !== 'string') {
    return false;
  }
  
  // Validate ISO 8601 date format (YYYY-MM-DD)
  const isoDateRegex = /^\d{4}-\d{2}-\d{2}$/;
  if (!isoDateRegex.test(person.dateEntree)) {
    return false;
  }

  // Verify it's a valid date
  const date = new Date(person.dateEntree);
  if (isNaN(date.getTime())) {
    return false;
  }

  // Check organisation field - must be non-empty string
  if (typeof person.organisation !== 'string' || person.organisation.trim().length === 0) {
    return false;
  }

  // Check manager field - must be null or valid Manager
  if (person.manager !== null && !isManager(person.manager)) {
    return false;
  }

  // Check photo field - must be non-empty string
  if (typeof person.photo !== 'string' || person.photo.trim().length === 0) {
    return false;
  }

  return true;
}

/**
 * Type guard to validate array of Person objects
 * 
 * @param obj - Object to validate
 * @returns true if obj is a valid array of Person
 */
export function isPeopleArray(obj: unknown): obj is Person[] {
  if (!Array.isArray(obj)) {
    return false;
  }

  // Validate each element
  return obj.every(item => isPerson(item));
}
