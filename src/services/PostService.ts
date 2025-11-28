import { BaseAPIClient } from '../core/BaseAPIClient';
import { APIRequestContext } from '@playwright/test';

/**
 * Post Service class following Service Object Pattern
 * Encapsulates all post-related API operations
 */
export class PostService extends BaseAPIClient {
  private readonly ENDPOINTS = {
    POSTS: '/posts',
    POST_BY_ID: (id: number) => `/posts/${id}`,
    POST_COMMENTS: (postId: number) => `/posts/${postId}/comments`
  };

  constructor(request: APIRequestContext, baseURL?: string) {
    super(request, baseURL);
  }

  /**
   * Get all posts
   */
  async getAllPosts() {
    return await this.get(this.ENDPOINTS.POSTS);
  }

  /**
   * Get post by ID
   */
  async getPostById(id: number) {
    return await this.get(this.ENDPOINTS.POST_BY_ID(id));
  }

  /**
   * Create a new post
   */
  async createPost(postData: any) {
    return await this.post(this.ENDPOINTS.POSTS, postData);
  }

  /**
   * Update post
   */
  async updatePost(id: number, postData: any) {
    return await this.put(this.ENDPOINTS.POST_BY_ID(id), postData);
  }

  /**
   * Delete post
   */
  async deletePost(id: number) {
    return await this.delete(this.ENDPOINTS.POST_BY_ID(id));
  }

  /**
   * Get comments for a post
   */
  async getPostComments(postId: number) {
    return await this.get(this.ENDPOINTS.POST_COMMENTS(postId));
  }

  /**
   * Get posts by user ID
   */
  async getPostsByUserId(userId: number) {
    return await this.get(`${this.ENDPOINTS.POSTS}?userId=${userId}`);
  }
}
