/**
 * Component tests for SearchInput
 * Tests the search input component with real-time onChange
 */

import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { SearchInput } from '../../src/components/SearchInput';

describe('SearchInput', () => {
  it('should render search input with placeholder', () => {
    render(<SearchInput value="" onChange={() => {}} />);
    
    const input = screen.getByPlaceholderText(/rechercher/i);
    expect(input).toBeInTheDocument();
  });

  it('should display provided value', () => {
    render(<SearchInput value="John" onChange={() => {}} />);
    
    const input = screen.getByDisplayValue('John');
    expect(input).toBeInTheDocument();
  });

  it('should call onChange when user types', async () => {
    const handleChange = vi.fn();
    const user = userEvent.setup();
    
    render(<SearchInput value="" onChange={handleChange} />);
    
    const input = screen.getByPlaceholderText(/rechercher/i);
    await user.type(input, 'Doe');
    
    // Should be called for each character: D, o, e
    expect(handleChange).toHaveBeenCalledTimes(3);
  });

  it('should update input value on change', async () => {
    const handleChange = vi.fn();
    const user = userEvent.setup();
    
    render(<SearchInput value="" onChange={handleChange} />);
    
    const input = screen.getByPlaceholderText(/rechercher/i);
    await user.type(input, 'Smith');
    
    expect(handleChange).toHaveBeenCalled();
  });
});
