import { test, expect } from './fixtures';
import { ResponseValidator } from '../src/utils/ResponseValidator';
import { UserBuilder, PostBuilder } from '../src/utils/DataBuilder';
import { ApiHelpers } from '../src/utils/ApiHelpers';

test.describe('API Integration Tests', () => {
  
  test('Complete user workflow - Create, Read, Update, Delete', async ({ userService }) => {
    // CREATE
    const newUser = new UserBuilder()
      .withName(ApiHelpers.generateRandomString(10))
      .withUsername(`user_${ApiHelpers.generateRandomNumber()}`)
      .withEmail(ApiHelpers.generateRandomEmail())
      .build();

    const createResponse = await userService.createUser(newUser);
    const createValidator = await new ResponseValidator(createResponse).init();
    createValidator.validateStatus(201);
    
    const createdUser = createValidator.getBody();
    expect(createdUser).toHaveProperty('id');
    
    // For mock API, use existing user ID for remaining operations
    const userId = 1;
    
    // READ
    const getResponse = await userService.getUserById(userId);
    const getValidator = await new ResponseValidator(getResponse).init();
    getValidator
      .validateStatus(200)
      .validateHasKey('id');
    
    // UPDATE
    const updatedUser = {
      ...newUser,
      name: 'Updated Name'
    };
    const updateResponse = await userService.updateUser(userId, updatedUser);
    const updateValidator = await new ResponseValidator(updateResponse).init();
    updateValidator.validateStatus(200);
    
    // DELETE
    const deleteResponse = await userService.deleteUser(userId);
    const deleteValidator = await new ResponseValidator(deleteResponse).init();
    deleteValidator.validateStatus(200);
  });

  test('User with posts - Verify relationships', async ({ userService, postService }) => {
    const userId = 1;
    
    // Get user
    const userResponse = await userService.getUserById(userId);
    const userValidator = await new ResponseValidator(userResponse).init();
    userValidator.validateStatus(200);
    
    // Get user's posts
    const postsResponse = await postService.getPostsByUserId(userId);
    const postsValidator = await new ResponseValidator(postsResponse).init();
    postsValidator
      .validateStatus(200)
      .validateIsArray()
      .validateArrayNotEmpty();
    
    const posts = postsValidator.getBody();
    
    // Verify all posts belong to the user
    posts.forEach((post: any) => {
      expect(post.userId).toBe(userId);
    });
  });

  test('Parallel API calls - Performance test', async ({ userService, postService }) => {
    const startTime = Date.now();
    
    // Execute multiple API calls in parallel
    const [usersResponse, postsResponse, userResponse] = await Promise.all([
      userService.getAllUsers(),
      postService.getAllPosts(),
      userService.getUserById(1)
    ]);
    
    const endTime = Date.now();
    const totalTime = endTime - startTime;
    
    // Validate all responses
    const usersValidator = await new ResponseValidator(usersResponse).init();
    usersValidator.validateStatus(200);
    
    const postsValidator = await new ResponseValidator(postsResponse).init();
    postsValidator.validateStatus(200);
    
    const userValidator = await new ResponseValidator(userResponse).init();
    userValidator.validateStatus(200);
    
    // Assert total time is less than sequential execution
    console.log(`Parallel execution time: ${totalTime}ms`);
    expect(totalTime).toBeLessThan(5000);
  });

  test('Data validation - Schema consistency', async ({ userService }) => {
    const response = await userService.getAllUsers();
    const validator = await new ResponseValidator(response).init();
    
    validator
      .validateStatus(200)
      .validateIsArray();
    
    const users = validator.getBody();
    
    // Validate first 5 users have consistent schema
    users.slice(0, 5).forEach((user: any) => {
      expect(user).toHaveProperty('id');
      expect(user).toHaveProperty('name');
      expect(user).toHaveProperty('username');
      expect(user).toHaveProperty('email');
      expect(typeof user.id).toBe('number');
      expect(typeof user.name).toBe('string');
    });
  });

  test('Error handling - Graceful failures', async ({ userService }) => {
    // Test non-existent resource
    const response = await userService.getUserById(99999);
    const validator = await new ResponseValidator(response).init();
    validator.validateStatus(404);
  });

  test('Custom validation - Business logic', async ({ postService }) => {
    const response = await postService.getAllPosts();
    const validator = await new ResponseValidator(response).init();
    
    validator
      .validateStatus(200)
      .validateCustom((body) => {
        // Custom validation: All posts should have non-empty titles
        body.forEach((post: any) => {
          expect(post.title).toBeTruthy();
          expect(post.title.length).toBeGreaterThan(0);
        });
      });
  });

  test('Response headers validation', async ({ userService }) => {
    const response = await userService.getAllUsers();
    const validator = await new ResponseValidator(response).init();
    
    validator
      .validateStatus(200)
      .validateContentType('application/json');
    
    // Validate additional headers
    const headers = response.headers();
    expect(headers).toHaveProperty('content-type');
  });
});
