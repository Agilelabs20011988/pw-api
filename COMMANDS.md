# Quick Command Reference

## Installation
```powershell
npm install                    # Install all dependencies (no browsers needed!)
```

## Running Tests
```powershell
npm test                       # Run all tests
npm run test:local             # Run on local environment
npm run test:dev               # Run on dev environment
npm run test:prod              # Run on prod environment
npm run test:ui                # Open UI mode
npm run test:debug             # Debug mode

# Run specific test file
npx playwright test tests/users.spec.ts
npx playwright test tests/posts.spec.ts

# Run with specific environment
$env:ENV="dev"; npm test

# Run single test by name
npx playwright test -g "Get user by ID"
```

## Viewing Reports
```powershell
npm run test:report            # Open HTML report
npm run allure:generate        # Generate Allure report
npm run allure:open            # Open Allure report
npm run allure:serve           # Generate and serve Allure
```

## Interactive Menu
```powershell
.\run.ps1                      # Launch interactive PowerShell menu
```

## Cleaning
```powershell
# Remove all reports and artifacts
Remove-Item test-results, playwright-report, allure-results, allure-report, logs -Recurse -Force
```

## Git Commands
```powershell
git add .
git commit -m "Add API tests"
git push origin main
```

## Debugging
```powershell
# Check TypeScript errors
npx tsc --noEmit

# Run specific test in debug mode
npx playwright test tests/users.spec.ts --debug

# View test trace
npx playwright show-trace test-results/.../trace.zip
```

## Environment Variables
```powershell
# Windows PowerShell
$env:ENV="dev"
$env:LOG_LEVEL="debug"

# Set multiple
$env:ENV="dev"; $env:TIMEOUT="60000"; npm test
```

## CI/CD
```powershell
# Check workflow syntax
gh workflow view api-tests

# Manually trigger workflow
gh workflow run api-tests

# View workflow runs
gh run list
```

## Package Management
```powershell
npm install <package>          # Install new package
npm uninstall <package>        # Remove package
npm update                     # Update all packages
npm outdated                   # Check for updates
npm audit                      # Security audit
```

## Playwright Commands
```powershell
npx playwright test --list     # List all tests
npx playwright test --headed   # Run in headed mode (not needed for API)
npx playwright show-report     # Show last report
npx playwright test --project="API Tests"
```

## Useful One-Liners
```powershell
# Run tests and immediately show report
npm test; npm run test:report

# Clean and run
Remove-Item test-results, playwright-report -Recurse -Force; npm test

# Run specific environment and show report
$env:ENV="dev"; npm test; npm run test:report
```

## Development
```powershell
# Watch TypeScript compilation
npx tsc --watch

# Format code (if prettier configured)
npx prettier --write .

# Lint code (if eslint configured)
npx eslint .
```

## Troubleshooting
```powershell
# Clear node modules and reinstall
Remove-Item node_modules, package-lock.json -Recurse -Force; npm install

# Check Node/npm versions
node --version
npm --version

# Clear npm cache
npm cache clean --force
```

## Quick Test Examples

### Run only smoke tests
```powershell
npx playwright test -g "@smoke"
```

### Run tests matching pattern
```powershell
npx playwright test -g "GET"
npx playwright test -g "User API"
```

### Run with specific reporter
```powershell
npx playwright test --reporter=line
npx playwright test --reporter=json
npx playwright test --reporter=junit
```

### Parallel execution control
```powershell
npx playwright test --workers=1    # Sequential
npx playwright test --workers=4    # 4 parallel workers
```

### Retry failed tests
```powershell
npx playwright test --retries=2
```

---

**Pro Tip**: Add these as aliases in your PowerShell profile for even quicker access!
