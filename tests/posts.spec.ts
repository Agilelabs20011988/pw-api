import { test } from '@playwright/test';
import { PostService } from '../src/services/PostService';
import { ResponseValidator } from '../src/utils/ResponseValidator';
import { TestData, ResponseSchemas } from '../src/fixtures/testData';
import { PostBuilder } from '../src/utils/DataBuilder';

test.describe('Post API Tests', () => {
  let postService: PostService;

  test.beforeEach(async ({ request }) => {
    postService = new PostService(request);
  });

  test('GET - Get all posts', async () => {
    const response = await postService.getAllPosts();
    
    const validator = await new ResponseValidator(response).init();
    validator
      .validateStatus(200)
      .validateIsArray()
      .validateArrayNotEmpty()
      .validateContentType('application/json');
    
    // Validate first item has expected schema
    const posts = validator.getBody();
    test.expect(posts[0]).toHaveProperty('id');
    test.expect(posts[0]).toHaveProperty('title');
    test.expect(posts[0]).toHaveProperty('body');
    test.expect(posts[0]).toHaveProperty('userId');
  });

  test('GET - Get post by ID', async () => {
    const postId = 1;
    const response = await postService.getPostById(postId);
    
    const validator = await new ResponseValidator(response).init();
    validator
      .validateStatus(200)
      .validateHasKey('id')
      .validateHasKey('title')
      .validateHasKey('body')
      .validateKeyValue('id', postId)
      .validateSchema(ResponseSchemas.post);
  });

  test('GET - Get non-existent post returns 404', async () => {
    const response = await postService.getPostById(999999);
    
    const validator = await new ResponseValidator(response).init();
    validator.validateStatus(404);
  });

  test('POST - Create new post', async () => {
    const newPost = new PostBuilder()
      .withTitle('My Test Post')
      .withBody('This is the content of my test post')
      .withUserId(1)
      .build();

    const response = await postService.createPost(newPost);
    
    const validator = await new ResponseValidator(response).init();
    validator
      .validateStatus(201)
      .validateHasKey('id');
    
    const body = validator.getBody();
    test.expect(body.title).toBe(newPost.title);
    test.expect(body.body).toBe(newPost.body);
    test.expect(body.userId).toBe(newPost.userId);
  });

  test('POST - Create post with test data', async () => {
    const response = await postService.createPost(TestData.posts.validPost);
    
    const validator = await new ResponseValidator(response).init();
    validator
      .validateStatus(201)
      .validateHasKey('id');
  });

  test('PUT - Update post', async () => {
    const updatedPost = {
      title: 'Updated Title',
      body: 'Updated body content',
      userId: 1
    };

    const response = await postService.updatePost(1, updatedPost);
    
    const validator = await new ResponseValidator(response).init();
    validator
      .validateStatus(200)
      .validateKeyValue('title', updatedPost.title)
      .validateKeyValue('body', updatedPost.body);
  });

  test('DELETE - Delete post', async () => {
    const response = await postService.deletePost(1);
    
    const validator = await new ResponseValidator(response).init();
    validator.validateStatus(200);
  });

  test('GET - Get post comments', async () => {
    const postId = 1;
    const response = await postService.getPostComments(postId);
    
    const validator = await new ResponseValidator(response).init();
    validator
      .validateStatus(200)
      .validateIsArray()
      .validateArrayNotEmpty();
    
    // Validate comments belong to the post
    const comments = validator.getBody();
    comments.forEach((comment: any) => {
      test.expect(comment.postId).toBe(postId);
    });
  });

  test('GET - Get posts by user ID', async () => {
    const userId = 1;
    const response = await postService.getPostsByUserId(userId);
    
    const validator = await new ResponseValidator(response).init();
    validator
      .validateStatus(200)
      .validateIsArray()
      .validateArrayNotEmpty();
    
    // Validate all posts belong to the user
    const posts = validator.getBody();
    posts.forEach((post: any) => {
      test.expect(post.userId).toBe(userId);
    });
  });

  test('GET - Verify response time is acceptable', async () => {
    const startTime = Date.now();
    const response = await postService.getAllPosts();
    const endTime = Date.now();
    const responseTime = endTime - startTime;
    
    const validator = await new ResponseValidator(response).init();
    validator.validateStatus(200);
    
    // Assert response time is less than 2 seconds
    test.expect(responseTime).toBeLessThan(2000);
  });
});
