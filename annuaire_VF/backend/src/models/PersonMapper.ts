/**
 * PersonMapper - Transforms person data from storage model to API model
 * Resolves manager ID references to full PersonReference objects
 */

import type { PersonStorage, Person, PersonReference } from '../types/person';

export class PersonMapper {
  /**
   * Transform a PersonStorage to Person (API model)
   * Resolves managerId to full PersonReference
   * 
   * @param storage - Person in storage format
   * @param allPersons - All persons for resolving manager reference
   * @returns Person in API format with resolved manager
   */
  static toApiModel(storage: PersonStorage, allPersons: PersonStorage[]): Person {
    let manager: PersonReference | null = null;

    // Resolve manager reference if managerId exists
    if (storage.managerId !== null) {
      const managerPerson = allPersons.find(p => p.uid === storage.managerId);
      
      if (managerPerson) {
        manager = {
          uid: managerPerson.uid,
          nom: managerPerson.nom,
          prenom: managerPerson.prenom
        };
      }
      // If manager not found, manager remains null (graceful handling)
    }

    return {
      uid: storage.uid,
      quadri: storage.quadri,
      nom: storage.nom,
      prenom: storage.prenom,
      dateEntree: storage.dateEntree,
      organisation: storage.organisation,
      manager,
      photoFilename: storage.photoFilename
    };
  }
}
