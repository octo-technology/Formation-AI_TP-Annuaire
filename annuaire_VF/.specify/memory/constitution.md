<!--
  Sync Impact Report
  ==================
  Version: 1.0.0 (Initial ratification)
  Date: 2026-03-19
  
  Changes:
  - Initial constitution ratified for Annuaire project
  - Established 5 core principles focused on quality, testing, data integrity, UX, and simplicity
  - Defined quality standards (test coverage, code review, documentation)
  - Established development workflow and governance
  
  Template Updates:
  ✅ .specify/templates/plan-template.md - Updated Constitution Check section with specific gates for all 5 principles
  ✅ .specify/templates/spec-template.md - Already aligned: includes mandatory "User Scenarios & Testing" with acceptance criteria
  ✅ .specify/templates/tasks-template.md - Already aligned: supports test-first workflow with test tasks before implementation
  
  No Agent File Issues:
  ✅ No agent-specific references (e.g., CLAUDE) found in constitution agent file
  ✅ All agent files properly reference constitution without bias
  
  Follow-up Actions:
  - Establish testing framework per Principle I (recommend: pytest/unittest for Python, Jest for JS)
  - Set up code quality tools per Principle II (recommend: pylint/black for Python, ESLint/Prettier for JS)
  - Document GDPR compliance requirements for Principle III when handling personal data
  - Configure CI/CD to enforce quality gates from constitution
-->

# Annuaire Constitution

## Core Principles

### I. Test-First Development (NON-NEGOTIABLE)

Test-Driven Development is mandatory for all features:
- Tests MUST be written before implementation
- Tests MUST fail initially, then pass after implementation
- Red-Green-Refactor cycle strictly enforced
- All code changes require corresponding test coverage

**Rationale**: Testing first ensures requirements are clear, code is testable, and quality is built in from the start.

### II. Code Quality & Maintainability

Code MUST meet quality standards:
- Clear, self-documenting code with meaningful names
- Consistent formatting and linting (enforced by automated tools)
- Code reviews required before merging
- Technical debt documented and addressed systematically
- Follow language-specific idioms and best practices

**Rationale**: High-quality code reduces bugs, improves maintainability, and accelerates development over time.

### III. Data Integrity & Validation

Data handling MUST be robust:
- Input validation at all entry points
- Database constraints enforce business rules
- Failed validations provide clear, actionable error messages
- Data migrations tested and reversible
- Personal data handled according to privacy standards (GDPR compliance where applicable)

**Rationale**: For a directory application, data integrity is critical - invalid or corrupted contact information renders the application useless.

### IV. User Experience First

User needs drive all decisions:
- Features must solve real user problems
- Interfaces must be intuitive and accessible
- Performance targets: page loads <2s, search results <500ms
- Error messages must be user-friendly and actionable
- Mobile-responsive design (if web-based)

**Rationale**: An annuaire is only valuable if users can easily find and manage contact information.

### V. Simplicity & YAGNI

Start simple and add complexity only when needed:
- Implement the simplest solution that works
- Avoid premature optimization
- Avoid premature abstraction
- New dependencies must be justified
- Features must have clear use cases before implementation

**Rationale**: Complexity slows development and increases maintenance burden. Simple solutions are easier to test, debug, and extend.

## Quality Standards

### Test Coverage

- Minimum 80% code coverage for business logic
- 100% coverage for critical paths (data validation, security)
- Contract tests for all API endpoints
- Integration tests for user workflows
- Unit tests for business logic and utilities

### Code Review Requirements

- All code must be reviewed by at least one other developer
- Reviews verify: functionality, tests, code quality, security, performance
- Constitution compliance checked in every review
- No commits directly to main branch

### Documentation

- API endpoints documented with examples
- Complex business logic explained with comments
- README with setup and usage instructions
- Architecture decisions recorded (ADRs for significant changes)

## Development Workflow

### Feature Development

1. **Specify**: Define requirements and acceptance criteria
2. **Plan**: Design technical approach and identify dependencies
3. **Test**: Write failing tests
4. **Implement**: Make tests pass with minimal code
5. **Refactor**: Improve code quality while keeping tests green
6. **Review**: Code review and constitution compliance check
7. **Deploy**: Merge to main after approval

### Branching Strategy

- `main` branch is always deployable
- Feature branches: `feature/short-description`
- Bug fixes: `fix/short-description`
- Merge via pull requests only

### Quality Gates

- All tests must pass
- Code coverage targets met
- Linting passes with no errors
- No high-severity security vulnerabilities
- Performance benchmarks met (if applicable)

## Governance

### Constitution Authority

- This constitution supersedes all other practices and guidelines
- When in doubt, constitution principles take precedence
- All team members must be familiar with the constitution
- Constitution violations must be addressed in code reviews

### Amendment Process

- Amendments require team consensus
- Version number updated per semantic versioning:
  - MAJOR: Breaking changes to principles or workflow
  - MINOR: New principles or significant expansions
  - PATCH: Clarifications, typo fixes, non-semantic changes
- All amendments documented with rationale
- Dependent templates and documentation updated within 1 week

### Compliance & Review

- Quarterly constitution review meetings
- Metrics tracked: test coverage, code quality, cycle time
- Process improvements proposed based on metrics and team feedback
- Constitution refined based on what works in practice

### Conflict Resolution

- When principles conflict, team discusses and decides
- Document decisions and add clarifications to constitution if needed
- Technical leads have final say for technical disputes
- Product owner has final say for feature priority disputes

**Version**: 1.0.0 | **Ratified**: 2026-03-19 | **Last Amended**: 2026-03-19
