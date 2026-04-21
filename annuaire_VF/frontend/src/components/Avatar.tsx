/**
 * Avatar Component
 * 
 * Displays user avatar with initials and color-coded background
 * Color is generated based on name hash for consistency
 */

import '../styles/Avatar.css';

/**
 * Avatar props
 */
interface AvatarProps {
  /** Last name */
  nom: string;
  
  /** First name */
  prenom: string;
  
  /** Size variant */
  size?: 'small' | 'medium' | 'large';
}

/**
 * Predefined color palette for avatars
 */
const AVATAR_COLORS = [
  '#FF6B6B', // Red
  '#4ECDC4', // Teal
  '#45B7D1', // Blue
  '#FFA07A', // Light Salmon
  '#98D8C8', // Mint
  '#F7DC6F', // Yellow
  '#BB8FCE', // Purple
  '#85C1E2', // Sky Blue
];

/**
 * Generate a consistent hash from a string
 * Used to select avatar color based on name
 */
function hashString(str: string): number {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash; // Convert to 32-bit integer
  }
  return Math.abs(hash);
}

/**
 * Get initials from name
 */
function getInitials(prenom: string, nom: string): string {
  const firstInitial = prenom.charAt(0).toUpperCase();
  const lastInitial = nom.charAt(0).toUpperCase();
  return `${firstInitial}${lastInitial}`;
}

/**
 * Get avatar background color based on name
 */
function getAvatarColor(nom: string): string {
  const hash = hashString(nom);
  const colorIndex = hash % AVATAR_COLORS.length;
  return AVATAR_COLORS[colorIndex];
}

/**
 * Avatar Component
 * 
 * Displays circular avatar with initials and color-coded background
 * 
 * @example
 * <Avatar nom="Dupont" prenom="Jean" size="medium" />
 */
export function Avatar({ nom, prenom, size = 'medium' }: AvatarProps) {
  const initials = getInitials(prenom, nom);
  const backgroundColor = getAvatarColor(nom);
  
  return (
    <div
      className={`avatar avatar--${size}`}
      style={{ backgroundColor }}
      aria-label={`${prenom} ${nom}`}
      title={`${prenom} ${nom}`}
    >
      <span className="avatar__initials">{initials}</span>
    </div>
  );
}
