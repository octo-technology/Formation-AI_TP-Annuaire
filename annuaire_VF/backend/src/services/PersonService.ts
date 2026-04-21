/**
 * PersonService - Business logic for loading and transforming person data
 * Reads from JSON file and applies PersonMapper transformation
 */

import { readFile } from 'fs/promises';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';
import { PersonMapper } from '../models/PersonMapper';
import type { PersonStorage, Person } from '../types/person';

// ES module equivalent of __dirname
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

interface PeopleData {
  people: PersonStorage[];
}

export class PersonService {
  /**
   * Load all persons from JSON file and transform to API model
   * 
   * @returns Array of Person objects with resolved manager references
   * @throws Error if JSON file cannot be read or parsed
   */
  static async loadPeople(): Promise<Person[]> {
    try {
      // Read JSON file
      const dataPath = join(__dirname, '../data/people.json');
      const fileContent = await readFile(dataPath, 'utf-8');
      const data: PeopleData = JSON.parse(fileContent);

      // Validate structure
      if (!data.people || !Array.isArray(data.people)) {
        throw new Error('Invalid JSON structure: expected { people: [...] }');
      }

      // Transform each person using PersonMapper
      const people = data.people.map(storagePerson => 
        PersonMapper.toApiModel(storagePerson, data.people)
      );

      return people;
    } catch (error) {
      if (error instanceof Error) {
        throw new Error(`Failed to load people data: ${error.message}`);
      }
      throw error;
    }
  }
}
