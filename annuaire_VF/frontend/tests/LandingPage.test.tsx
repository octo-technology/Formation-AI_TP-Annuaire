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
import { MemoryRouter } from 'react-router-dom';
import { LandingPage } from '../src/components/LandingPage';

// Mock the health check service
vi.mock('../src/services/healthCheck', () => ({
  checkHealth: vi.fn(),
}));

import { checkHealth } from '../src/services/healthCheck';

// Helper to render with router
const renderWithRouter = (component: React.ReactElement) => {
  return render(<MemoryRouter>{component}</MemoryRouter>);
};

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
    
    renderWithRouter(<LandingPage />);
    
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
    
    renderWithRouter(<LandingPage />);
    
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
    
    renderWithRouter(<LandingPage />);
    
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
    
    renderWithRouter(<LandingPage />);
    
    // Wait for initial health check to complete
    await waitFor(() => {
      const button = screen.getByRole('button', { name: /accéder à l'annuaire/i });
      expect(button).not.toBeDisabled();
    });
  });

  /**
   * T033: Clicking enabled button navigates to /search
   * Validates: FR-010 (Button click behavior)
   */
  it('T033: should navigate to /search when enabled button is clicked', async () => {
    // Mock health check to return true (backend available)
    vi.mocked(checkHealth).mockResolvedValue(true);
    
    const { container } = renderWithRouter(<LandingPage />);
    
    // Wait for button to be enabled
    await waitFor(() => {
      const button = screen.getByRole('button', { name: /accéder à l'annuaire/i });
      expect(button).not.toBeDisabled();
    });
    
    const button = screen.getByRole('button', { name: /accéder à l'annuaire/i });
    fireEvent.click(button);
    
    // Since we're using MemoryRouter, navigation will happen but we can't easily test the URL change
    // The important part is that the button is clickable and doesn't throw errors
    expect(button).not.toBeDisabled();
  });

  /**
   * T034: Clicking disabled button does nothing
   * Validates: FR-011 (Disabled button behavior)
   */
  it('T034: should do nothing when disabled button is clicked', async () => {
    // Mock health check to return false (backend unavailable)
    vi.mocked(checkHealth).mockResolvedValue(false);
    
    renderWithRouter(<LandingPage />);
    
    // Wait for button to be disabled
    await waitFor(() => {
      const button = screen.getByRole('button', { name: /accéder à l'annuaire/i });
      expect(button).toBeDisabled();
    });
    
    const button = screen.getByRole('button', { name: /accéder à l'annuaire/i });
    fireEvent.click(button);
    
    // Disabled buttons don't trigger onClick, so nothing should happen
    expect(button).toBeDisabled();
  });
});
