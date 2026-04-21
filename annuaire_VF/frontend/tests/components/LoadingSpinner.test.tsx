/**
 * Tests for LoadingSpinner Component
 */

import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import { LoadingSpinner } from '../../src/components/LoadingSpinner';

describe('LoadingSpinner', () => {
  it('should display default loading message', () => {
    render(<LoadingSpinner />);
    
    const message = screen.getByText('Chargement...');
    expect(message).toBeInTheDocument();
  });

  it('should display custom loading message', () => {
    render(<LoadingSpinner message="Chargement de l'annuaire..." />);
    
    const message = screen.getByText("Chargement de l'annuaire...");
    expect(message).toBeInTheDocument();
  });

  it('should have role="status" for accessibility', () => {
    render(<LoadingSpinner />);
    
    const status = screen.getByRole('status');
    expect(status).toBeInTheDocument();
    expect(status).toHaveAttribute('aria-live', 'polite');
  });

  it('should have spinner with aria-hidden', () => {
    const { container } = render(<LoadingSpinner />);
    
    const spinner = container.querySelector('.spinner');
    expect(spinner).toHaveAttribute('aria-hidden', 'true');
  });
});
