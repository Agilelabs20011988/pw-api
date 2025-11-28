# Playwright API Testing Framework - Quick Start Guide

## Installation & Setup (2 minutes)

### Step 1: Install Dependencies
```powershell
npm install
```
> **No browser installation needed** - This is pure API testing!

### Step 2: Set Up Environment
```powershell
copy .env.example .env
```

## Running Your First Test

### Run All Tests
```powershell
npm test
```

### View Test Report
```powershell
npm run test:report
```

## Framework Architecture

### Key Components

1. **BaseAPIClient** (`src/core/BaseAPIClient.ts`)
   - Base class for all API services
   - Provides GET, POST, PUT, PATCH, DELETE methods
   - Includes logging and response handling

2. **Service Classes** (`src/services/`)
   - `UserService.ts`: User-related endpoints
   - `PostService.ts`: Post-related endpoints
   - Encapsulate API operations

3. **ResponseValidator** (`src/utils/ResponseValidator.ts`)
   - Fluent API for validating responses
   - Chain multiple validations
   - Readable and maintainable

4. **Data Builders** (`src/utils/DataBuilder.ts`)
   - Build complex test data easily
   - Fluent interface
   - Reusable across tests

## Example Usage

### Basic Test
```typescript
test('Get user', async ({ request }) => {
  const userService = new UserService(request);
  const response = await userService.getUserById(1);
  
  const validator = await new ResponseValidator(response).init();
  validator.validateStatus(200).validateHasKey('id');
});
```

### Using Builders
```typescript
const user = new UserBuilder()
  .withName('John')
  .withEmail('john@example.com')
  .build();

const response = await userService.createUser(user);
```

## Available Scripts

| Command | Description |
|---------|-------------|
| `npm test` | Run all tests |
| `npm run test:local` | Run against local environment |
| `npm run test:dev` | Run against dev environment |
| `npm run test:ui` | Run in UI mode |
| `npm run test:report` | View HTML report |
| `npm run allure:serve` | Generate and view Allure report |

## CI/CD

Tests run automatically on:
- Push to main/develop
- Pull requests
- Daily at 2 AM UTC
- Manual trigger via GitHub Actions

## Next Steps

1. ✅ Review test examples in `tests/` folder
2. ✅ Add your API endpoints in `src/services/`
3. ✅ Create test data in `src/fixtures/`
4. ✅ Write tests following the examples
5. ✅ Run locally before pushing

## Support

See `README.md` for detailed documentation.
