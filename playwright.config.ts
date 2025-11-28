import { defineConfig } from '@playwright/test';
import dotenv from 'dotenv';
import path from 'path';

// Load environment variables
dotenv.config({ path: path.resolve(__dirname, '.env') });

const ENV = process.env.ENV || 'local';

// Environment-specific base URLs
const baseURLs: Record<string, string> = {
  local: process.env.LOCAL_API_URL || 'http://localhost:3000',
  dev: process.env.DEV_API_URL || 'https://jsonplaceholder.typicode.com',
  prod: process.env.PROD_API_URL || 'https://jsonplaceholder.typicode.com'
};

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 2 : undefined,
  reporter: [
    ['html', { outputFolder: 'playwright-report', open: 'never' }],
    ['json', { outputFile: 'test-results/results.json' }],
    ['junit', { outputFile: 'test-results/junit.xml' }],
    ['list'],
    ['allure-playwright', { 
      outputFolder: 'allure-results',
      detail: true,
      suiteTitle: true
    }]
  ],
  
  use: {
    baseURL: baseURLs[ENV],
    extraHTTPHeaders: {
      'Accept': 'application/json',
      'Content-Type': 'application/json'
    },
    trace: 'retain-on-failure'
  },

  // Test timeout
  timeout: parseInt(process.env.TIMEOUT || '30000', 10),
  expect: {
    timeout: 10000
  },

  projects: [
    {
      name: 'API Tests'
    }
  ]
});
