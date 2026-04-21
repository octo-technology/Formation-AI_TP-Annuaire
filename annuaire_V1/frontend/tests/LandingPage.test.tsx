/**
 * Landing Page Component Tests
 * 
 * Tests for the landing page with health check integration
 * 
 * These tests follow TDD methodology:
 * 1. Write tests FIRST (these will FAIL initially)
 * 2. Implement the component (tests turn GREEN)
 * 3. Refactor if needed
 * 
 * Test coverage for FR-006, FR-007, FR-008, FR-009, FR-010, FR-011
 */

import { describe, it, expect, beforeEach, vi } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import { LandingPage } from '../src/components/LandingPage';

// Mock the health check service
vi.mock('../src/services/healthCheck', () => ({
  checkHealth: vi.fn(),
}));

import { checkHealth } from '../src/services/healthCheck';

/**
 * T029: LandingPage component renders with image
 * Validates: FR-006 (Image display)
 */
describe('LandingPage Component', () => {
  beforeEach(() => {
    // Clear all mocks before each test
    vi.clearAllMocks();
  });

  it('T029: should render with image', async () => {
    // Mock health check to return false (avoid async delays)
    vi.mocked(checkHealth).mockResolvedValue(false);
    
    render(<LandingPage />);
    
    const image = screen.getByRole('img');
    expect(image).toBeInTheDocument();
    expect(image).toHaveAttribute('src');
    expect(image).toHaveAttribute('alt', 'Annuaire Landing');
  });

  /**
   * T030: Button labeled "accéder à l'annuaire" is present
   * Validates: FR-007 (Button presence)
   */
  it('T030: should have button labeled "accéder à l\'annuaire"', async () => {
    vi.mocked(checkHealth).mockResolvedValue(false);
    
    render(<LandingPage />);
    
    const button = screen.getByRole('button', { name: /accéder à l'annuaire/i });
    expect(button).toBeInTheDocument();
  });

  /**
   * T031: Button is disabled when backendAvailable=false
   * Validates: FR-008 (Button state management)
   */
  it('T031: should have disabled button when backend is unavailable', async () => {
    // Mock health check to return false (backend unavailable)
    vi.mocked(checkHealth).mockResolvedValue(false);
    
    render(<LandingPage />);
    
    // Wait for initial health check to complete
    await waitFor(() => {
      const button = screen.getByRole('button', { name: /accéder à l'annuaire/i });
      expect(button).toBeDisabled();
    });
  });

  /**
   * T032: Button is enabled when backendAvailable=true
   * Validates: FR-009 (Button enabled state)
   */
  it('T032: should have enabled button when backend is available', async () => {
    // Mock health check to return true (backend available)
    vi.mocked(checkHealth).mockResolvedValue(true);
    
    render(<LandingPage />);
    
    // Wait for initial health check to complete
    await waitFor(() => {
      const button = screen.getByRole('button', { name: /accéder à l'annuaire/i });
      expect(button).not.toBeDisabled();
    });
  });

  /**
   * T033: Clicking enabled button shows alert "en cours de dev"
   * Validates: FR-010 (Button click behavior)
   */
  it('T033: should show alert "en cours de dev" when enabled button is clicked', async () => {
    // Mock health check to return true (backend available)
    vi.mocked(checkHealth).mockResolvedValue(true);
    
    // Mock window.alert
    const alertMock = vi.spyOn(window, 'alert').mockImplementation(() => {});
    
    render(<LandingPage />);
    
    // Wait for button to be enabled
    await waitFor(() => {
      const button = screen.getByRole('button', { name: /accéder à l'annuaire/i });
      expect(button).not.toBeDisabled();
    });
    
    const button = screen.getByRole('button', { name: /accéder à l'annuaire/i });
    fireEvent.click(button);
    
    expect(alertMock).toHaveBeenCalledWith('en cours de dev');
    alertMock.mockRestore();
  });

  /**
   * T034: Clicking disabled button does nothing
   * Validates: FR-011 (Disabled button behavior)
   */
  it('T034: should do nothing when disabled button is clicked', async () => {
    // Mock health check to return false (backend unavailable)
    vi.mocked(checkHealth).mockResolvedValue(false);
    
    // Mock window.alert
    const alertMock = vi.spyOn(window, 'alert').mockImplementation(() => {});
    
    render(<LandingPage />);
    
    // Wait for button to be disabled
    await waitFor(() => {
      const button = screen.getByRole('button', { name: /accéder à l'annuaire/i });
      expect(button).toBeDisabled();
    });
    
    const button = screen.getByRole('button', { name: /accéder à l'annuaire/i });
    fireEvent.click(button);
    
    // Alert should NOT be called (disabled buttons don't trigger onClick)
    expect(alertMock).not.toHaveBeenCalled();
    alertMock.mockRestore();
  });
});
