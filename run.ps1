# Playwright API Testing Framework - Setup and Execution Script

Write-Host "🚀 Playwright API Testing Framework" -ForegroundColor Cyan
Write-Host "=====================================" -ForegroundColor Cyan
Write-Host ""

function Show-Menu {
    Write-Host "Select an option:" -ForegroundColor Yellow
    Write-Host "1. Install dependencies"
    Write-Host "2. Run all tests"
    Write-Host "3. Run tests in UI mode"
    Write-Host "4. Run tests for specific environment (local/dev/prod)"
    Write-Host "5. View HTML report"
    Write-Host "6. Generate and view Allure report"
    Write-Host "7. Run specific test file"
    Write-Host "8. Clean reports and artifacts"
    Write-Host "9. Exit"
    Write-Host ""
}

function Install-Dependencies {
    Write-Host "📦 Installing dependencies..." -ForegroundColor Green
    npm install
    Write-Host "✅ Installation complete! (No browser installation needed for API tests)" -ForegroundColor Green
}

function Run-AllTests {
    Write-Host "🧪 Running all tests..." -ForegroundColor Green
    npm test
}

function Run-UIMode {
    Write-Host "🎨 Opening tests in UI mode..." -ForegroundColor Green
    npm run test:ui
}

function Run-EnvironmentTests {
    Write-Host "Select environment:" -ForegroundColor Yellow
    Write-Host "1. Local"
    Write-Host "2. Dev"
    Write-Host "3. Prod"
    $envChoice = Read-Host "Enter choice (1-3)"
    
    switch ($envChoice) {
        "1" { 
            Write-Host "🏠 Running tests on LOCAL environment..." -ForegroundColor Green
            npm run test:local 
        }
        "2" { 
            Write-Host "🔧 Running tests on DEV environment..." -ForegroundColor Green
            npm run test:dev 
        }
        "3" { 
            Write-Host "🌐 Running tests on PROD environment..." -ForegroundColor Green
            npm run test:prod 
        }
        default { Write-Host "❌ Invalid choice" -ForegroundColor Red }
    }
}

function View-HTMLReport {
    Write-Host "📊 Opening HTML report..." -ForegroundColor Green
    npm run test:report
}

function View-AllureReport {
    Write-Host "📈 Generating Allure report..." -ForegroundColor Green
    npm run allure:serve
}

function Run-SpecificTest {
    Write-Host "Available test files:" -ForegroundColor Yellow
    Get-ChildItem -Path "tests" -Filter "*.spec.ts" | ForEach-Object { Write-Host "  - $($_.Name)" }
    Write-Host ""
    $testFile = Read-Host "Enter test file name (e.g., users.spec.ts)"
    
    if (Test-Path "tests\$testFile") {
        Write-Host "🧪 Running $testFile..." -ForegroundColor Green
        npx playwright test "tests/$testFile"
    } else {
        Write-Host "❌ Test file not found!" -ForegroundColor Red
    }
}

function Clean-Reports {
    Write-Host "🧹 Cleaning reports and artifacts..." -ForegroundColor Green
    
    $foldersToClean = @(
        "test-results",
        "playwright-report",
        "allure-results",
        "allure-report",
        "logs"
    )
    
    foreach ($folder in $foldersToClean) {
        if (Test-Path $folder) {
            Remove-Item -Path $folder -Recurse -Force
            Write-Host "  ✓ Cleaned $folder" -ForegroundColor Gray
        }
    }
    
    Write-Host "✅ Cleanup complete!" -ForegroundColor Green
}

# Main loop
do {
    Show-Menu
    $choice = Read-Host "Enter your choice (1-9)"
    Write-Host ""
    
    switch ($choice) {
        "1" { Install-Dependencies }
        "2" { Run-AllTests }
        "3" { Run-UIMode }
        "4" { Run-EnvironmentTests }
        "5" { View-HTMLReport }
        "6" { View-AllureReport }
        "7" { Run-SpecificTest }
        "8" { Clean-Reports }
        "9" { 
            Write-Host "👋 Goodbye!" -ForegroundColor Cyan
            exit 
        }
        default { Write-Host "❌ Invalid choice. Please try again." -ForegroundColor Red }
    }
    
    Write-Host ""
    Write-Host "Press any key to continue..." -ForegroundColor Gray
    $null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")
    Clear-Host
    Write-Host "🚀 Playwright API Testing Framework" -ForegroundColor Cyan
    Write-Host "=====================================" -ForegroundColor Cyan
    Write-Host ""
} while ($true)
