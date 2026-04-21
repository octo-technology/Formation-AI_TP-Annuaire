/**
 * SearchPage Component
 * Main search page integrating SearchInput and PersonList
 * Loads persons from backend API and provides real-time filtering
 */

import { useState, useEffect } from 'react';
import { SearchInput } from './SearchInput';
import { PersonList } from './PersonList';
import { PersonCard } from './PersonCard';
import { ErrorMessage } from './ErrorMessage';
import { LoadingSpinner } from './LoadingSpinner';
import { filterPersons } from '../utils/searchFilter';
import { fetchPeople } from '../services/peopleApi';
import type { Person } from '../types/person';

export function SearchPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [allPersons, setAllPersons] = useState<Person[]>([]);
  const [selectedPerson, setSelectedPerson] = useState<Person | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Load persons from API on component mount
  useEffect(() => {
    loadPersons();
  }, []);

  const loadPersons = async () => {
    setIsLoading(true);
    setError(null);
    
    try {
      const people = await fetchPeople();
      setAllPersons(people);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
      console.error('Error loading persons:', err);
    } finally {
      setIsLoading(false);
    }
  };

  // Filter persons based on search query
  const filteredPersons = filterPersons(searchQuery, allPersons);

  const handleSelectPerson = (person: Person) => {
    setSelectedPerson(person);
    setSearchQuery(''); // Vider le champ de recherche pour fermer la liste
  };

  if (isLoading) {
    return (
      <div className="search-page">
        <LoadingSpinner message="Chargement de l'annuaire..." />
      </div>
    );
  }

  if (error) {
    return (
      <div className="search-page">
        <ErrorMessage 
          message={`Erreur lors du chargement: ${error}`}
          onRetry={loadPersons}
        />
      </div>
    );
  }

  return (
    <div className="search-page">
      <div className="page-container">
        <h1 className="page-title">
          Bienvenue Sur Le Trombinoscope <br />
          D'OCTO Technology !
        </h1>
        
        <div className="page-content">
          <p className="search-subtitle">
            Effectuer une recherche sur Askbob
          </p>
          
          <div className="search-input-wrapper">
            <SearchInput value={searchQuery} onChange={setSearchQuery} />
            
            {searchQuery && filteredPersons.length > 0 && (
              <div className="search-results-dropdown">
                <PersonList persons={filteredPersons} onSelectPerson={handleSelectPerson} />
              </div>
            )}
            
            {searchQuery && filteredPersons.length === 0 && (
              <div className="search-results-dropdown">
                <div className="person-list-empty">
                  <p>Aucune personne trouvée pour votre recherche</p>
                </div>
              </div>
            )}
          </div>
          
          {selectedPerson && (
            <div className="search-detail-section">
              <div className="search-detail-header">
                <h2>Détail de la personne</h2>
                <button className="detail-close-button-inline" onClick={() => setSelectedPerson(null)}>
                  ×
                </button>
              </div>
              <PersonCard person={selectedPerson} />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
