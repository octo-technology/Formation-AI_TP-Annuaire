/**
 * Component tests for PersonList
 * Tests the display of search results
 */

import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { PersonList } from '../../src/components/PersonList';
import type { Person } from '../../src/types/person';

const testPersons: Person[] = [
  {
    uid: 1001,
    quadri: 'JSMI',
    nom: 'Smith',
    prenom: 'Jane',
    dateEntree: '2018-05-20',
    organisation: 'Engineering',
    manager: null,
    photoFilename: 'jsmi.jpg'
  },
  {
    uid: 1002,
    quadri: 'JDOE',
    nom: 'Doe',
    prenom: 'John',
    dateEntree: '2020-01-15',
    organisation: 'Engineering',
    manager: { uid: 1001, nom: 'Smith', prenom: 'Jane' },
    photoFilename: 'jdoe.jpg'
  }
];

describe('PersonList', () => {
  it('should render list of persons', () => {
    render(<PersonList persons={testPersons} onSelectPerson={() => {}} />);
    
    expect(screen.getByText(/Smith/)).toBeInTheDocument();
    expect(screen.getByText(/Doe/)).toBeInTheDocument();
  });

  it('should display "Aucune personne trouvée" when list is empty', () => {
    render(<PersonList persons={[]} onSelectPerson={() => {}} />);
    
    expect(screen.getByText(/aucune personne trouvée/i)).toBeInTheDocument();
  });

  it('should call onSelectPerson when person is clicked', async () => {
    const handleSelect = vi.fn();
    const user = (await import('@testing-library/user-event')).default.setup();
    
    render(<PersonList persons={testPersons} onSelectPerson={handleSelect} />);
    
    const firstPerson = screen.getByText(/Smith/);
    await user.click(firstPerson);
    
    expect(handleSelect).toHaveBeenCalledWith(testPersons[0]);
  });

  it('should render person names and quadri', () => {
    render(<PersonList persons={testPersons} onSelectPerson={() => {}} />);
    
    expect(screen.getByText(/JSMI/)).toBeInTheDocument();
    expect(screen.getByText(/JDOE/)).toBeInTheDocument();
  });
});
