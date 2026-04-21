/**
 * PersonList Component
 * Displays a list of persons matching search criteria
 */

import type { Person } from '../types/person';

interface PersonListProps {
  persons: Person[];
  onSelectPerson: (person: Person) => void;
}

export function PersonList({ persons, onSelectPerson }: PersonListProps) {
  return (
    <div className="person-list" role="list" aria-label="Liste des personnes" data-testid="person-list">
      {persons.slice(0, 10).map((person) => (
        <div
          key={person.uid}
          className="person-list-item"
          onClick={() => onSelectPerson(person)}
          role="button"
          tabIndex={0}
          aria-label={`Sélectionner ${person.prenom} ${person.nom}, ${person.quadri}`}
          data-testid="person-list-item"
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onSelectPerson(person);
            }
          }}
        >
          <div className="person-list-item-header">
            <span className="person-quadri-badge">{person.quadri}</span>
          </div>
          <div className="person-list-item-details">
            <span className="person-name">
              {person.organisation} / {person.prenom} {person.nom}
            </span>
          </div>
        </div>
      ))}
      {persons.length > 10 && (
        <div className="person-list-more">
          {persons.length - 10} résultat{persons.length - 10 > 1 ? 's' : ''} supplémentaire{persons.length - 10 > 1 ? 's' : ''}...
        </div>
      )}
    </div>
  );
}
