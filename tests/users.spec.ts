import { test } from '@playwright/test';
import { UserService } from '../src/services/UserService';
import { ResponseValidator } from '../src/utils/ResponseValidator';
import { TestData, ResponseSchemas } from '../src/fixtures/testData';
import { UserBuilder } from '../src/utils/DataBuilder';

test.describe('User API Tests', () => {
  let userService: UserService;

  test.beforeEach(async ({ request }) => {
    userService = new UserService(request);
  });

  test('GET - Get all users', async () => {
    const response = await userService.getAllUsers();
    
    const validator = await new ResponseValidator(response).init();
    validator
      .validateStatus(200)
      .validateIsArray()
      .validateArrayNotEmpty()
      .validateContentType('application/json');
  });

  test('GET - Get user by ID', async () => {
    const userId = 1;
    const response = await userService.getUserById(userId);
    
    const validator = await new ResponseValidator(response).init();
    validator
      .validateStatus(200)
      .validateHasKey('id')
      .validateHasKey('name')
      .validateHasKey('email')
      .validateKeyValue('id', userId)
      .validateSchema(ResponseSchemas.user);
  });

  test('GET - Get non-existent user returns 404', async () => {
    const response = await userService.getUserById(999999);
    
    const validator = await new ResponseValidator(response).init();
    validator.validateStatus(404);
  });

  test('POST - Create new user', async () => {
    const newUser = new UserBuilder()
      .withName('Test User')
      .withUsername('testuser')
      .withEmail('test@example.com')
      .withPhone('123-456-7890')
      .withWebsite('test.com')
      .build();

    const response = await userService.createUser(newUser);
    
    const validator = await new ResponseValidator(response).init();
    validator
      .validateStatus(201)
      .validateHasKey('id');
    
    const body = validator.getBody();
    test.expect(body.name).toBe(newUser.name);
    test.expect(body.email).toBe(newUser.email);
  });

  test('PUT - Update user', async () => {
    const updatedUser = {
      ...TestData.users.validUser,
      name: 'Updated Name'
    };

    const response = await userService.updateUser(1, updatedUser);
    
    const validator = await new ResponseValidator(response).init();
    validator
      .validateStatus(200)
      .validateKeyValue('name', 'Updated Name');
  });

  test('PATCH - Partially update user', async () => {
    const partialUpdate = {
      email: 'newemail@example.com'
    };

    const response = await userService.patchUser(1, partialUpdate);
    
    const validator = await new ResponseValidator(response).init();
    validator
      .validateStatus(200)
      .validateKeyValue('email', partialUpdate.email);
  });

  test('DELETE - Delete user', async () => {
    const response = await userService.deleteUser(1);
    
    const validator = await new ResponseValidator(response).init();
    validator.validateStatus(200);
  });

  test('GET - Get user posts', async () => {
    const userId = 1;
    const response = await userService.getUserPosts(userId);
    
    const validator = await new ResponseValidator(response).init();
    validator
      .validateStatus(200)
      .validateIsArray()
      .validateArrayNotEmpty();
    
    // Validate first post has userId
    const posts = validator.getBody();
    test.expect(posts[0].userId).toBe(userId);
  });

  test('GET - Get user albums', async () => {
    const userId = 1;
    const response = await userService.getUserAlbums(userId);
    
    const validator = await new ResponseValidator(response).init();
    validator
      .validateStatus(200)
      .validateIsArray()
      .validateArrayNotEmpty();
  });
});
