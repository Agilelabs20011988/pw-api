import { test as base } from '@playwright/test';
import { UserService } from '../src/services/UserService';
import { PostService } from '../src/services/PostService';

/**
 * Custom fixtures for extending Playwright's test
 * Provides service instances as fixtures
 */
type CustomFixtures = {
  userService: UserService;
  postService: PostService;
};

export const test = base.extend<CustomFixtures>({
  /**
   * User Service fixture
   */
  userService: async ({ request }, use) => {
    const userService = new UserService(request);
    await use(userService);
  },

  /**
   * Post Service fixture
   */
  postService: async ({ request }, use) => {
    const postService = new PostService(request);
    await use(postService);
  }
});

export { expect } from '@playwright/test';
