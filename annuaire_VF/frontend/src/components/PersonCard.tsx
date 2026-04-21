/**
 * PersonCard Component
 * Displays detailed information about a person
 */

import type { Person } from '../types/person';

interface PersonCardProps {
  person: Person;
}

export function PersonCard({ person }: PersonCardProps) {
  const formatDate = (dateStr: string): string => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('fr-FR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

return (
    <div className="person-card" data-testid="person-card">
      <div className="person-card-header">
        <h2 data-testid="person-card-name">{person.prenom} {person.nom}</h2>
        <span className="person-card-quadri">{person.quadri}</span>
      </div>
      
      <div className="person-card-body">
        <div className="person-card-field">
          <label>UID:</label>
          <span data-testid="person-card-uid">{person.uid}</span>
        </div>
        
        <div className="person-card-field">
          <label>Organisation:</label>
          <span data-testid="person-card-organisation">{person.organisation}</span>
        </div>
        
        <div className="person-card-field">
          <label>Date d'entrée:</label>
          <span data-testid="person-card-date">{formatDate(person.dateEntree)}</span>
        </div>
        
        <div className="person-card-field">
          <label>Manager:</label>
          <span data-testid="person-card-manager">
            {person.manager 
              ? `${person.manager.prenom} ${person.manager.nom}`
              : 'Pas de manager'}
          </span>
        </div>
      </div>
    </div>
  );
}
