/**
 * TypeScript Interfaces for E2E Test Data
 * 
 * These interfaces define the shape of data used in E2E tests.
 * They provide type safety and documentation for test data structures.
 */

/**
 * Person entity
 * 
 * Represents a person record from the application's data source.
 * Used to verify that displayed data matches expected format.
 */
export interface Person {
  /** Unique identifier */
  id: string;

  /** Full name */
  name: string;

  /** Email address (validated format: user@domain.com) */
  email: string;

  /** Phone number (optional) */
  phone?: string;

  /** Department or organization (optional) */
  department?: string;

  /** Manager reference (optional) */
  manager?: Person | string;
}

/**
 * Search Query
 * 
 * Represents a search query and expected results.
 * Used for testing search functionality.
 */
export interface SearchQuery {
  /** Search input text */
  text: string;

  /** Minimum length to trigger search (typically 2 characters) */
  minLength: number;

  /** Expected number of results (optional) */
  expectedCount?: number;

  /** Description of what this query tests */
  description?: string;
}

/**
 * Test Flow Action
 * 
 * Represents a single action in a test flow.
 */
export interface TestFlowAction {
  /** Type of action */
  type: 'click' | 'type' | 'navigate' | 'wait';

  /** Target element or URL */
  target: string;

  /** Value for the action (e.g., text to type) */
  value?: string;

  /** Description of the action */
  description?: string;
}

/**
 * Test Flow Assertion
 * 
 * Represents an expected outcome to verify.
 */
export interface TestFlowAssertion {
  /** Type of assertion */
  type: 'visible' | 'text' | 'count' | 'url';

  /** Target element or property to assert */
  target: string;

  /** Expected value (optional) */
  expectedValue?: string | number;

  /** Description of the assertion */
  description?: string;
}

/**
 * Test Flow
 * 
 * Represents a complete user journey test.
 * Defines a sequence of actions and expected outcomes.
 */
export interface TestFlow {
  /** Name/description of the flow */
  name: string;

  /** Starting point */
  startPage: 'landing' | 'search' | 'detail';

  /** Sequence of actions to perform */
  actions: TestFlowAction[];

  /** Expected final state */
  expectedOutcome: TestFlowAssertion[];

  /** Tags for categorization (optional) */
  tags?: string[];
}

/**
 * Test Context
 * 
 * Shared context provided to tests via fixtures.
 */
export interface TestContext {
  /** Known person guaranteed to exist in test data */
  knownPerson?: Person;

  /** Common search queries for testing */
  searchQueries?: {
    twoChars: string;
    noResults: string;
    multiResults: string;
  };
}

/**
 * API Response Format
 * 
 * Expected format of API responses.
 */
export interface APIResponse<T> {
  /** Response data */
  data?: T;

  /** Error message if request failed */
  error?: string;

  /** HTTP status code */
  status: number;

  /** Response timestamp */
  timestamp?: string;
}

/**
 * Page State
 * 
 * Represents the current state of a page.
 */
export interface PageState {
  /** Current URL */
  url: string;

  /** Page is loaded */
  isLoaded: boolean;

  /** Page is visible */
  isVisible: boolean;

  /** Additional state data */
  data?: Record<string, unknown>;
}
