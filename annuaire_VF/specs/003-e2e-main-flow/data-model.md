# Data Model: E2E Test Architecture

**Feature**: E2E Test Coverage for Main User Flow  
**Date**: March 19, 2026  
**Purpose**: Define the structure of test entities, Page Objects, and test data relationships

## Overview

This document defines the data model for the E2E test suite, including:
1. Page Object Model (POM) class hierarchy
2. Test data entities
3. Test fixture structure
4. Relationships between pages and flows

## Page Object Model Hierarchy

### Base Classes

#### BasePage
```typescript
class BasePage {
  page: Page
  
  // Core navigation
  waitForLoad(): Promise<void>
  isLoaded(): Promise<boolean>
  
  // Common assertions
  expectToBeVisible(): Promise<void>
}
```

**Purpose**: Shared functionality for all page objects (waiting, navigation).  
**Relationships**: Parent class for all specific page objects.

---

### Concrete Page Objects

#### LandingPage
```typescript
class LandingPage extends BasePage {
  // Elements
  heroImage: Locator
  ctaButton: Locator
  statusIndicator: Locator (optional)
  
  // Actions
  navigate(): Promise<void>              // Navigate to landing page
  clickCTA(): Promise<SearchPage>        // Click button, return SearchPage
  isBackendAvailable(): Promise<boolean> // Check if backend is ready
  
  // Assertions
  expectImageVisible(): Promise<void>
  expectButtonEnabled(): Promise<void>
  expectButtonDisabled(): Promise<void>
}
```

**Purpose**: Encapsulates landing page interactions.  
**Transitions**: `clickCTA()` → SearchPage  
**Validations**: Image visible, button state matches backend availability.

---

#### SearchPage
```typescript
class SearchPage extends BasePage {
  // Elements
  searchInput: Locator
  searchResults: Locator
  resultCards: Locator[]
  noResultsMessage: Locator (optional)
  
  // Actions
  navigate(): Promise<void>                    // Direct navigation (optional)
  typeQuery(text: string): Promise<void>       // Type in search input
  clearQuery(): Promise<void>                  // Clear search input
  selectResult(index: number): Promise<DetailPage> // Click result by index
  getResultCount(): Promise<number>            // Count visible results
  
  // Assertions
  expectSearchInputVisible(): Promise<void>
  expectResults(count: number): Promise<void>  // Expect N results
  expectNoResults(): Promise<void>             // Expect empty state
  expectResultsContainText(text: string): Promise<void>
}
```

**Purpose**: Encapsulates search page interactions.  
**Transitions**: `selectResult(index)` → DetailPage  
**Validations**: Search input present, results match query, result count correct.

---

#### DetailPage
```typescript
class DetailPage extends BasePage {
  // Elements
  personName: Locator
  personEmail: Locator
  personPhone: Locator
  personDepartment: Locator
  backButton: Locator (optional)
  
  // Actions
  navigate(personId: string): Promise<void>  // Direct navigation (optional)
  goBack(): Promise<SearchPage>              // Click back, return SearchPage
  
  // Data extraction
  getPersonData(): Promise<PersonData>       // Extract all displayed data
  
  // Assertions
  expectAllFieldsVisible(): Promise<void>
  expectPersonName(name: string): Promise<void>
  expectValidEmailFormat(): Promise<void>
}
```

**Purpose**: Encapsulates person detail view interactions.  
**Transitions**: `goBack()` → SearchPage  
**Validations**: All person attributes visible, data format valid.

---

## Test Data Entities

### Person
```typescript
interface Person {
  id: string           // Unique identifier
  name: string         // Full name
  email: string        // Email address (validated format)
  phone?: string       // Phone number (optional)
  department?: string  // Department/organization (optional)
}
```

**Source**: Loaded from `backend/src/data/people.json` (read-only).  
**Usage**: Tests verify displayed data matches expected Person structure.  
**Constraints**: 
- Email must match pattern: `/.+@.+\..+/`
- Name must be non-empty
- ID is used for direct navigation (if supported)

---

### SearchQuery
```typescript
interface SearchQuery {
  text: string         // Search input text
  minLength: number    // Minimum length to trigger search (2 chars)
  expectedCount?: number // Expected result count (optional)
}
```

**Usage**: Represents search test cases.  
**Examples**:
- `{ text: "jo", minLength: 2, expectedCount: 3 }` → Expect 3 results for "jo"
- `{ text: "xyz", minLength: 2, expectedCount: 0 }` → Expect no results for "xyz"

---

### TestFlow
```typescript
interface TestFlow {
  name: string                    // Flow description
  startPage: 'landing' | 'search' // Starting point
  actions: Action[]               // Sequence of actions
  expectedOutcome: Assertion[]    // Expected final state
}
```

**Purpose**: Represents a complete user journey test.  
**Example (Main Flow)**:
```typescript
{
  name: "Main user flow: landing → search → detail",
  startPage: "landing",
  actions: [
    { type: "click", target: "ctaButton" },
    { type: "type", target: "searchInput", value: "jo" },
    { type: "click", target: "firstResult" }
  ],
  expectedOutcome: [
    { type: "visible", target: "personName" },
    { type: "visible", target: "personEmail" },
    { type: "visible", target: "personPhone" }
  ]
}
```

---

## Relationships & Flow

```
                  ┌──────────────┐
                  │ LandingPage  │
                  └──────┬───────┘
                         │ clickCTA()
                         ▼
                  ┌──────────────┐
                  │  SearchPage  │
                  └──────┬───────┘
                         │ selectResult(0)
                         ▼
                  ┌──────────────┐
                  │  DetailPage  │
                  └──────┬───────┘
                         │ goBack()
                         ▼
                  ┌──────────────┐
                  │  SearchPage  │
                  │  (preserved) │
                  └──────────────┘
```

**Flow 1: Forward Navigation (P1)**
1. LandingPage → SearchPage (via CTA button)
2. SearchPage → DetailPage (via result click)

**Flow 2: Backward Navigation (P3)**
1. DetailPage → SearchPage (via back action)
2. SearchPage → LandingPage (via back action)

**State Preservation**:
- Search query should persist when navigating back from DetailPage
- Result list should remain visible after back navigation

---

## Test Fixtures

### Setup Fixtures
```typescript
interface TestContext {
  page: Page               // Playwright page instance
  landingPage: LandingPage
  searchPage: SearchPage
  detailPage: DetailPage
}
```

**Usage**: Provided to each test via Playwright fixtures.  
**Lifecycle**: Created before each test, cleaned up after.

---

### Data Fixtures
```typescript
interface TestData {
  knownPerson: Person      // A person guaranteed to exist in people.json
  searchQueries: {
    twoChars: string       // Query with 2 characters (triggers search)
    noResults: string      // Query that returns no results
    multiResults: string   // Query that returns multiple results
  }
}
```

**Purpose**: Consistent test data for all tests.  
**Example**:
```typescript
const testData: TestData = {
  knownPerson: { id: "1", name: "John Doe", email: "john@example.com" },
  searchQueries: {
    twoChars: "jo",
    noResults: "zzz",
    multiResults: "a"
  }
};
```

---

## Validation Rules

### Element Visibility
- All interactive elements must be visible before interaction
- Detail view elements must all be visible after navigation

### Data Format Validation
- Email: Must match regex `/^[^\s@]+@[^\s@]+\.[^\s@]+$/`
- Phone: Optional, if present should match common formats
- Name: Non-empty string

### Timing Constraints
- Page transitions: Max 5 seconds
- Search result appearance: Max 2 seconds after typing
- Full flow completion: Max 30 seconds

---

## Summary

**Total Page Objects**: 3 (LandingPage, SearchPage, DetailPage)  
**Total Entity Types**: 3 (Person, SearchQuery, TestFlow)  
**Total Fixtures**: 2 (TestContext, TestData)  
**Flow Validations**: 5 checkpoints per main flow test

This data model provides:
- Clear separation of concerns (page objects vs test logic)
- Reusable components for different test scenarios
- Type safety via TypeScript interfaces
- Maintainable structure that isolates UI changes
