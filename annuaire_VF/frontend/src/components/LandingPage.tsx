/**
 * Landing Page Component
 * 
 * Displays landing page with:
 * - Image (imageLanding.svg)
 * - Button "accéder à l'annuaire" (enabled/disabled based on backend health)
 * - Health check polling every 5 seconds
 * - Click handler navigates to search page
 */

import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { checkHealth } from '../services/healthCheck';
import imageLanding from '../assets/imageLanding.svg';
import '../styles/App.css';

export function LandingPage() {
  const [backendAvailable, setBackendAvailable] = useState(false);
  const [isCheckingHealth, setIsCheckingHealth] = useState(true);
  const navigate = useNavigate();

  /**
   * Perform health check and update state
   */
  const performHealthCheck = async () => {
    setIsCheckingHealth(true);
    const isHealthy = await checkHealth();
    setBackendAvailable(isHealthy);
    setIsCheckingHealth(false);
  };

  /**
   * Poll backend health every 5 seconds
   */
  useEffect(() => {
    // Initial health check
    performHealthCheck();

    // Poll every 5 seconds
    const interval = setInterval(performHealthCheck, 5000);

    // Cleanup interval on unmount
    return () => clearInterval(interval);
  }, []);

  /**
   * Handle button click - Navigate to search page
   */
  const handleButtonClick = () => {
    navigate('/search');
  };

  return (
    <div className="landing-page" data-testid="landing-page">
      <div className="page-container">
        <h1 className="page-title" data-testid="landing-title">
          Bienvenue Sur Le Trombinoscope <br />
          D'OCTO Technology !
        </h1>
        
        <div className="page-content">
          <img
            src={imageLanding}
            alt="Annuaire Landing"
            className="landing-image"
            data-testid="landing-image"
          />
          
          <button
            className="button-primary"
            onClick={handleButtonClick}
            disabled={!backendAvailable}
            aria-label="accéder à l'annuaire"
            data-testid="landing-cta-button"
          >
            Accéder à l'annuaire
          </button>
        </div>
      </div>
    </div>
  );
}
