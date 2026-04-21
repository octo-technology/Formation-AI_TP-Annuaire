/**
 * Tests for ErrorMessage Component
 */

import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import { ErrorMessage } from '../../src/components/ErrorMessage';

describe('ErrorMessage', () => {
  it('should display error message', () => {
    render(<ErrorMessage message="Something went wrong" />);
    
    const message = screen.getByText('Something went wrong');
    expect(message).toBeInTheDocument();
  });

  it('should have role="alert" for accessibility', () => {
    render(<ErrorMessage message="Error occurred" />);
    
    const alert = screen.getByRole('alert');
    expect(alert).toBeInTheDocument();
    expect(alert).toHaveAttribute('aria-live', 'polite');
  });

  it('should show retry button when onRetry provided', () => {
    const onRetry = vi.fn();
    render(<ErrorMessage message="Error" onRetry={onRetry} />);
    
    const button = screen.getByRole('button', { name: /réessayer/i });
    expect(button).toBeInTheDocument();
  });

  it('should not show retry button when onRetry not provided', () => {
    render(<ErrorMessage message="Error" />);
    
    const button = screen.queryByRole('button', { name: /réessayer/i });
    expect(button).not.toBeInTheDocument();
  });

  it('should call onRetry when button clicked', () => {
    const onRetry = vi.fn();
    render(<ErrorMessage message="Error" onRetry={onRetry} />);
    
    const button = screen.getByRole('button', { name: /réessayer/i });
    fireEvent.click(button);
    
    expect(onRetry).toHaveBeenCalledTimes(1);
  });
});
