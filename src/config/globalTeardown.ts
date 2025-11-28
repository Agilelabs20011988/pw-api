import { FullConfig } from '@playwright/test';

/**
 * Global teardown runs after all tests
 * Use this for cleanup operations
 */
async function globalTeardown(config: FullConfig) {
  console.log('🧹 Running Global Teardown...');
  
  // Add any global teardown logic here
  // Example: Database cleanup, closing connections, etc.
  
  console.log('✅ Global teardown completed');
}

export default globalTeardown;
