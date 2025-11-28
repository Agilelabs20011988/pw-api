# Setup Instructions - API Testing Framework

## Why No Browsers?

This framework uses **Playwright's API testing capabilities** which don't require browser installation. We're testing REST APIs directly using HTTP requests, not web applications.

## Quick Setup

### 1. Install Dependencies
```powershell
npm install
```

That's it! You're ready to run tests.

### 2. Configure Environment (Optional)
```powershell
copy .env.example .env
```

Edit `.env` to set your API endpoints:
```env
ENV=dev
DEV_API_URL=https://your-api.com
```

### 3. Run Tests
```powershell
npm test
```

## Local Setup

### Running Locally
```powershell
# Run against local environment
npm run test:local

# Or set environment variable
$env:ENV="local"
npm test
```

### Using the Helper Script
```powershell
.\run.ps1
```

This interactive menu helps you:
- ✅ Run tests for different environments
- ✅ View reports
- ✅ Clean artifacts
- ✅ Run specific test files

## What Gets Installed?

When you run `npm install`, you get:
- `@playwright/test` - Playwright test runner (API testing only)
- `typescript` - TypeScript compiler
- `winston` - Logging library
- `dotenv` - Environment configuration
- `allure-playwright` - Reporting tools

**No browsers are downloaded** because we're only using Playwright's `APIRequestContext` for HTTP requests.

## Verification

After installation, verify your setup:

```powershell
# Check Node version
node --version  # Should be v18+

# Check npm version
npm --version

# Run a quick test
npm test -- tests/users.spec.ts
```

## Troubleshooting

### Issue: Tests failing
**Solution**: Check your internet connection and API endpoint availability

### Issue: Module not found errors
**Solution**: Delete `node_modules` and `package-lock.json`, then run `npm install` again

### Issue: TypeScript errors
**Solution**: Run `npx tsc --noEmit` to check for type errors

## Next Steps

1. ✅ Review example tests in `tests/` folder
2. ✅ Modify `.env` for your API endpoints
3. ✅ Run tests: `npm test`
4. ✅ View reports: `npm run test:report`

For more details, see [README.md](README.md)
