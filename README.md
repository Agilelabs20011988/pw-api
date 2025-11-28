# Playwright API Testing Framework

A comprehensive API testing framework built with Playwright and TypeScript, following industry-standard design patterns and best practices.

## 🎯 Features

- ✅ **Design Patterns**: Service Object Pattern, Builder Pattern, Singleton Logger
- ✅ **TypeScript**: Fully typed codebase for better IDE support and fewer runtime errors
- ✅ **Multi-Environment Support**: Local, Dev, and Production configurations
- ✅ **Rich Reporting**: HTML reports, JSON output, JUnit XML, and Allure reports
- ✅ **CI/CD Ready**: GitHub Actions workflow for automated testing
- ✅ **Parallel Execution**: Run tests in parallel for faster feedback
- ✅ **Logging**: Structured logging with Winston
- ✅ **Reusable Components**: Base API client, response validators, and data builders

## 📁 Project Structure

```
pw-api/
├── .github/
│   └── workflows/
│       └── api-tests.yml          # GitHub Actions workflow
├── src/
│   ├── core/
│   │   ├── BaseAPIClient.ts       # Base class for API clients
│   │   └── Logger.ts              # Singleton logger
│   ├── services/
│   │   ├── UserService.ts         # User API endpoints
│   │   └── PostService.ts         # Post API endpoints
│   ├── utils/
│   │   ├── ResponseValidator.ts   # Fluent API for validation
│   │   └── DataBuilder.ts         # Test data builders
│   ├── fixtures/
│   │   └── testData.ts            # Test data and schemas
│   └── config/
│       ├── globalSetup.ts         # Pre-test setup
│       └── globalTeardown.ts      # Post-test cleanup
├── tests/
│   ├── users.spec.ts              # User API tests
│   └── posts.spec.ts              # Post API tests
├── playwright.config.ts            # Playwright configuration
├── tsconfig.json                   # TypeScript configuration
├── package.json                    # Dependencies and scripts
└── .env.example                    # Environment variables template
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```powershell
   git clone <repository-url>
   cd pw-api
   ```

2. **Install dependencies**
   ```powershell
   npm install
   ```
   > **Note**: No browser installation needed! This framework uses Playwright's API testing capabilities only.

3. **Set up environment variables**
   ```powershell
   copy .env.example .env
   ```
   Edit `.env` file with your configuration.

## 🧪 Running Tests

### Local Execution

```powershell
# Run all tests
npm test

# Run tests for specific environment
npm run test:local
npm run test:dev
npm run test:prod

# Run tests in UI mode
npm run test:ui

# Run tests in debug mode
npm run test:debug

# Run specific test file
npx playwright test tests/users.spec.ts

# Run tests with specific tag
npx playwright test --grep @smoke
```

### View Reports

```powershell
# View HTML report
npm run test:report

# Generate Allure report
npm run allure:generate

# Open Allure report
npm run allure:open

# Generate and serve Allure report
npm run allure:serve
```

## 🏗️ Design Patterns Implemented

### 1. Service Object Pattern
Encapsulates API endpoints and operations into service classes:

```typescript
const userService = new UserService(request);
const response = await userService.getUserById(1);
```

### 2. Builder Pattern
Fluent API for creating test data:

```typescript
const user = new UserBuilder()
  .withName('John Doe')
  .withEmail('john@example.com')
  .build();
```

### 3. Singleton Pattern
Single instance of logger across the application:

```typescript
const logger = Logger.getInstance();
logger.info('Test started');
```

### 4. Validator Pattern
Fluent API for response validation:

```typescript
const validator = await new ResponseValidator(response).init();
validator
  .validateStatus(200)
  .validateHasKey('id')
  .validateSchema(ResponseSchemas.user);
```

## 📊 Reporting

The framework supports multiple reporting formats:

1. **HTML Report**: Interactive HTML report with screenshots and traces
   - Location: `playwright-report/`
   - View: `npm run test:report`

2. **Allure Report**: Detailed test execution report
   - Location: `allure-report/`
   - Generate: `npm run allure:generate`
   - View: `npm run allure:open`

3. **JSON Report**: Machine-readable test results
   - Location: `test-results/results.json`

4. **JUnit XML**: For CI/CD integration
   - Location: `test-results/junit.xml`

## 🔄 CI/CD with GitHub Actions

The framework includes a complete GitHub Actions workflow that:

- ✅ Runs tests on push and pull requests
- ✅ Executes tests in parallel using sharding
- ✅ Generates and publishes Allure reports
- ✅ Supports manual workflow dispatch with environment selection
- ✅ Scheduled daily test runs

### Setting Up GitHub Actions

1. Push code to GitHub repository
2. Enable GitHub Pages in repository settings
3. Workflow will run automatically on push/PR
4. View reports at: `https://<username>.github.io/<repo-name>/`

## 🌍 Environment Configuration

Configure different environments in `.env`:

```env
# Environment Selection
ENV=local

# API Base URLs
LOCAL_API_URL=http://localhost:3000
DEV_API_URL=https://api-dev.example.com
PROD_API_URL=https://api.example.com

# API Authentication
API_KEY=your_api_key
API_SECRET=your_api_secret
```

Switch environments:
```powershell
$env:ENV="dev"; npm test
```

## 📝 Writing Tests

### Example Test Structure

```typescript
import { test } from '@playwright/test';
import { UserService } from '../src/services/UserService';
import { ResponseValidator } from '../src/utils/ResponseValidator';

test.describe('User API Tests', () => {
  let userService: UserService;

  test.beforeEach(async ({ request }) => {
    userService = new UserService(request);
  });

  test('Get user by ID', async () => {
    const response = await userService.getUserById(1);
    
    const validator = await new ResponseValidator(response).init();
    validator
      .validateStatus(200)
      .validateHasKey('id')
      .validateHasKey('name');
  });
});
```

## 🛠️ Customization

### Adding New Services

1. Create a new service class in `src/services/`
2. Extend `BaseAPIClient`
3. Define endpoints and methods

```typescript
export class YourService extends BaseAPIClient {
  private readonly ENDPOINTS = {
    RESOURCE: '/resource'
  };

  async getResource() {
    return await this.get(this.ENDPOINTS.RESOURCE);
  }
}
```

### Adding Custom Validators

Extend `ResponseValidator` in `src/utils/ResponseValidator.ts`:

```typescript
validateCustomRule(expectedValue: any): ResponseValidator {
  // Your validation logic
  return this;
}
```

## 📚 Best Practices

1. **Use Service Objects**: Encapsulate API calls in service classes
2. **Builder Pattern**: Use builders for complex test data
3. **Validation**: Use fluent validators for readable assertions
4. **Logging**: Log important test steps and API interactions
5. **Environment Variables**: Never commit sensitive data
6. **Parallel Execution**: Run tests in parallel for faster feedback
7. **Tagging**: Use test tags for selective execution

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests for new features
5. Submit a pull request

## 📄 License

This project is licensed under the ISC License.

## 📞 Support

For issues and questions:
- Create an issue in the repository
- Check existing documentation
- Review test examples

## 🎓 Learning Resources

- [Playwright Documentation](https://playwright.dev/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [API Testing Best Practices](https://playwright.dev/docs/api-testing)
- [Allure Report](https://docs.qameta.io/allure/)

---

**Happy Testing! 🚀**
