import { BaseAPIClient } from '../core/BaseAPIClient';
import { APIRequestContext } from '@playwright/test';

/**
 * User Service class following Service Object Pattern
 * Encapsulates all user-related API operations
 */
export class UserService extends BaseAPIClient {
  private readonly ENDPOINTS = {
    USERS: '/users',
    USER_BY_ID: (id: number) => `/users/${id}`,
    USER_POSTS: (userId: number) => `/users/${userId}/posts`,
    USER_ALBUMS: (userId: number) => `/users/${userId}/albums`
  };

  constructor(request: APIRequestContext, baseURL?: string) {
    super(request, baseURL);
  }

  /**
   * Get all users
   */
  async getAllUsers() {
    return await this.get(this.ENDPOINTS.USERS);
  }

  /**
   * Get user by ID
   */
  async getUserById(id: number) {
    return await this.get(this.ENDPOINTS.USER_BY_ID(id));
  }

  /**
   * Create a new user
   */
  async createUser(userData: any) {
    return await this.post(this.ENDPOINTS.USERS, userData);
  }

  /**
   * Update user
   */
  async updateUser(id: number, userData: any) {
    return await this.put(this.ENDPOINTS.USER_BY_ID(id), userData);
  }

  /**
   * Partially update user
   */
  async patchUser(id: number, userData: any) {
    return await this.patch(this.ENDPOINTS.USER_BY_ID(id), userData);
  }

  /**
   * Delete user
   */
  async deleteUser(id: number) {
    return await this.delete(this.ENDPOINTS.USER_BY_ID(id));
  }

  /**
   * Get user posts
   */
  async getUserPosts(userId: number) {
    return await this.get(this.ENDPOINTS.USER_POSTS(userId));
  }

  /**
   * Get user albums
   */
  async getUserAlbums(userId: number) {
    return await this.get(this.ENDPOINTS.USER_ALBUMS(userId));
  }
}
