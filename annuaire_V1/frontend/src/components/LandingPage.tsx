/**
 * Landing Page Component
 * 
 * Displays landing page with:
 * - Image (imageLanding.svg)
 * - Button "accéder à l'annuaire" (enabled/disabled based on backend health)
 * - Health check polling every 5 seconds
 * - Click handler showing alert "en cours de dev"
 */

import { useState, useEffect } from 'react';
import { checkHealth } from '../services/healthCheck';
import imageLanding from '../assets/imageLanding.svg';
import '../styles/App.css';

export function LandingPage() {
  const [backendAvailable, setBackendAvailable] = useState(false);
  const [isCheckingHealth, setIsCheckingHealth] = useState(true);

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
   * Handle button click
   */
  const handleButtonClick = () => {
    alert('en cours de dev');
  };

  return (
    <div className="landing-page">
      <div className="landing-content">
        <h1 className="landing-title">Bienvenue dans l'Annuaire</h1>
        
        <img
          src={imageLanding}
          alt="Annuaire Landing"
          className="landing-image"
        />
        
        <button
          className="button-primary"
          onClick={handleButtonClick}
          disabled={!backendAvailable}
          aria-label="accéder à l'annuaire"
        >
          Accéder à l'annuaire
        </button>
      </div>
    </div>
  );
}
