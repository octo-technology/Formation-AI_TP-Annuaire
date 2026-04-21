/**
 * Component tests for PersonCard
 * Tests detailed person information display
 */

import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { PersonCard } from '../../src/components/PersonCard';
import type { Person } from '../../src/types/person';

const testPerson: Person = {
  uid: 1002,
  quadri: 'JDOE',
  nom: 'Doe',
  prenom: 'John',
  dateEntree: '2020-01-15',
  organisation: 'Engineering',
  manager: { uid: 1001, nom: 'Smith', prenom: 'Jane' },
  photoFilename: 'jdoe.jpg'
};

const personWithoutManager: Person = {
  ...testPerson,
  manager: null
};

describe('PersonCard', () => {
  it('should display all person fields', () => {
    render(<PersonCard person={testPerson} />);
    
    expect(screen.getByText(/John/)).toBeInTheDocument();
    expect(screen.getByText(/Doe/)).toBeInTheDocument();
    expect(screen.getByText(/JDOE/)).toBeInTheDocument();
    expect(screen.getByText(/Engineering/)).toBeInTheDocument();
  });

  it('should display manager information', () => {
    render(<PersonCard person={testPerson} />);
    
    expect(screen.getByText(/Jane Smith/)).toBeInTheDocument();
  });

  it('should display "Pas de manager" when manager is null', () => {
    render(<PersonCard person={personWithoutManager} />);
    
    expect(screen.getByText(/pas de manager/i)).toBeInTheDocument();
  });
});
