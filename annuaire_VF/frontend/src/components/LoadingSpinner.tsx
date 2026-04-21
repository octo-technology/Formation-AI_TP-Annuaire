/**
 * LoadingSpinner Component
 * Displays a loading spinner with accessible message
 */

interface LoadingSpinnerProps {
  message?: string;
}

export function LoadingSpinner({ message = 'Chargement...' }: LoadingSpinnerProps) {
  return (
    <div className="loading-spinner" role="status" aria-live="polite">
      <div className="spinner" aria-hidden="true"></div>
      <p className="loading-message">{message}</p>
    </div>
  );
}
