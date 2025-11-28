# Contributing to Playwright API Testing Framework

Thank you for your interest in contributing! This document provides guidelines for contributing to the project.

## Getting Started

1. Fork the repository
2. Clone your fork: `git clone <your-fork-url>`
3. Install dependencies: `npm install`
4. Create a new branch: `git checkout -b feature/your-feature-name`

## Development Workflow

### Adding New Services

1. Create a new service class in `src/services/`
2. Extend `BaseAPIClient`
3. Define endpoints and methods
4. Add corresponding tests in `tests/`

### Writing Tests

- Follow the existing test structure
- Use descriptive test names
- Include positive and negative test cases
- Use fixtures for reusable setup
- Add proper assertions and validations

### Code Style

- Follow TypeScript best practices
- Use meaningful variable and function names
- Add JSDoc comments for public methods
- Keep functions small and focused
- Use async/await for asynchronous operations

### Design Patterns

This project uses several design patterns:

- **Service Object Pattern**: Encapsulate API operations
- **Builder Pattern**: Create test data fluently
- **Singleton Pattern**: Single logger instance
- **Validator Pattern**: Fluent response validation

Please maintain these patterns when contributing.

## Testing Your Changes

Before submitting a PR:

```powershell
# Run all tests
npm test

# Run linting (if configured)
npm run lint

# Ensure tests pass locally
npm run test:local
```

## Submitting Changes

1. Commit your changes with clear messages
2. Push to your fork
3. Create a Pull Request
4. Describe your changes in detail
5. Link any related issues

### Commit Message Guidelines

- Use present tense: "Add feature" not "Added feature"
- Use imperative mood: "Move cursor to..." not "Moves cursor to..."
- Be concise but descriptive
- Reference issues: "Fix #123: Description"

## Code Review Process

1. Maintainers will review your PR
2. Address any feedback or requested changes
3. Once approved, your PR will be merged

## Reporting Issues

- Use the issue tracker
- Provide detailed description
- Include steps to reproduce
- Add relevant logs or screenshots
- Specify environment details

## Questions?

Feel free to open an issue for any questions or clarifications.

Thank you for contributing! 🎉
