/**
 * SearchBar Component
 * 
 * Search input with icon and clear button
 */

import '../styles/SearchBar.css';

/**
 * SearchBar props
 */
interface SearchBarProps {
  /** Current search value */
  value: string;
  
  /** Callback when value changes */
  onChange: (value: string) => void;
  
  /** Placeholder text */
  placeholder?: string;
}

/**
 * SearchBar Component
 * 
 * Controlled input component for search functionality
 * Features:
 * - Search icon
 * - Clear button (when text is present)
 * - Accessible labels
 * 
 * @example
 * const [query, setQuery] = useState('');
 * <SearchBar 
 *   value={query} 
 *   onChange={setQuery} 
 *   placeholder="Rechercher..." 
 * />
 */
export function SearchBar({ value, onChange, placeholder = 'Rechercher...' }: SearchBarProps) {
  const handleClear = () => {
    onChange('');
  };
  
  return (
    <div className="search-bar">
      <div className="search-bar__icon" aria-hidden="true">
        🔍
      </div>
      
      <input
        type="text"
        className="search-bar__input"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-label="Rechercher une personne"
      />
      
      {value && (
        <button
          type="button"
          className="search-bar__clear"
          onClick={handleClear}
          aria-label="Effacer la recherche"
        >
          ×
        </button>
      )}
    </div>
  );
}
