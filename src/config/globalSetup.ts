import { FullConfig } from '@playwright/test';

/**
 * Global setup runs before all tests
 * Use this for environment validation, data seeding, etc.
 */
async function globalSetup(config: FullConfig) {
  console.log('🚀 Starting Test Execution...');
  console.log(`Environment: ${process.env.ENV || 'local'}`);
  console.log(`Base URL: ${config.use?.baseURL}`);
  
  // Add any global setup logic here
  // Example: Database seeding, authentication, etc.
  
  return () => {
    console.log('✅ Global setup completed');
  };
}

export default globalSetup;
