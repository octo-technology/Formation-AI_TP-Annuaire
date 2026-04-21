/**
 * Data Loader Utility
 * 
 * Handles loading and validating data from JSON files
 */

import { readFile } from 'fs/promises';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';
import { Person, isPeopleArray } from '../types/people';

/**
 * Get the directory path of the current module (ES module compatible)
 */
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

/**
 * Path to the people data file
 */
const PEOPLE_DATA_PATH = join(__dirname, '../../data/people.json');

/**
 * Load and validate people data from JSON file
 * 
 * @returns Promise<Person[]> - Array of validated Person objects
 * @throws Error if file cannot be read, parsed, or validated
 * 
 * @example
 * try {
 *   const people = await loadPeople();
 *   console.log(`Loaded ${people.length} people`);
 * } catch (error) {
 *   console.error('Failed to load people:', error);
 * }
 */
export async function loadPeople(): Promise<Person[]> {
  try {
    // Read the JSON file
    const fileContent = await readFile(PEOPLE_DATA_PATH, 'utf-8');
    
    // Parse JSON
    let parsedData: unknown;
    try {
      parsedData = JSON.parse(fileContent);
    } catch (parseError) {
      const errorMessage = parseError instanceof Error ? parseError.message : 'Unknown parse error';
      console.error('JSON parse error:', errorMessage);
      throw new Error(`Failed to parse people data: ${errorMessage}`);
    }
    
    // Validate data structure using type guard
    if (!isPeopleArray(parsedData)) {
      console.error('Data validation failed: invalid structure');
      throw new Error('People data does not match expected structure');
    }
    
    console.log(`Successfully loaded ${parsedData.length} people from data file`);
    return parsedData;
    
  } catch (error) {
    // Handle file read errors
    if (error instanceof Error) {
      // Check if it's a file system error
      if ('code' in error && error.code === 'ENOENT') {
        console.error(`People data file not found at: ${PEOPLE_DATA_PATH}`);
        throw new Error('People data file not found');
      }
      
      // Re-throw if already a meaningful error
      if (error.message.startsWith('Failed to parse') || 
          error.message.startsWith('People data does not match')) {
        throw error;
      }
      
      // Wrap other errors
      console.error('Error loading people data:', error.message);
      throw new Error(`Failed to load people data: ${error.message}`);
    }
    
    // Handle unknown error types
    console.error('Unknown error loading people data:', error);
    throw new Error('Failed to load people data: unknown error');
  }
}
