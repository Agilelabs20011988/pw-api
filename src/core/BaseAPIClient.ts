import { APIRequestContext, APIResponse } from '@playwright/test';
import { Logger } from './Logger';

/**
 * Base API Client class following the Service Object Pattern
 * Provides common methods for API interactions
 */
export class BaseAPIClient {
  protected request: APIRequestContext;
  protected logger: Logger;
  protected baseURL: string;

  constructor(request: APIRequestContext, baseURL: string = '') {
    this.request = request;
    this.baseURL = baseURL;
    this.logger = Logger.getInstance();
  }

  /**
   * Perform GET request
   */
  async get(endpoint: string, options?: any): Promise<APIResponse> {
    this.logger.info(`GET Request: ${this.baseURL}${endpoint}`);
    const response = await this.request.get(`${this.baseURL}${endpoint}`, options);
    await this.logResponse(response);
    return response;
  }

  /**
   * Perform POST request
   */
  async post(endpoint: string, data?: any, options?: any): Promise<APIResponse> {
    this.logger.info(`POST Request: ${this.baseURL}${endpoint}`);
    this.logger.debug(`Request Body: ${JSON.stringify(data)}`);
    const response = await this.request.post(`${this.baseURL}${endpoint}`, {
      data,
      ...options
    });
    await this.logResponse(response);
    return response;
  }

  /**
   * Perform PUT request
   */
  async put(endpoint: string, data?: any, options?: any): Promise<APIResponse> {
    this.logger.info(`PUT Request: ${this.baseURL}${endpoint}`);
    this.logger.debug(`Request Body: ${JSON.stringify(data)}`);
    const response = await this.request.put(`${this.baseURL}${endpoint}`, {
      data,
      ...options
    });
    await this.logResponse(response);
    return response;
  }

  /**
   * Perform PATCH request
   */
  async patch(endpoint: string, data?: any, options?: any): Promise<APIResponse> {
    this.logger.info(`PATCH Request: ${this.baseURL}${endpoint}`);
    this.logger.debug(`Request Body: ${JSON.stringify(data)}`);
    const response = await this.request.patch(`${this.baseURL}${endpoint}`, {
      data,
      ...options
    });
    await this.logResponse(response);
    return response;
  }

  /**
   * Perform DELETE request
   */
  async delete(endpoint: string, options?: any): Promise<APIResponse> {
    this.logger.info(`DELETE Request: ${this.baseURL}${endpoint}`);
    const response = await this.request.delete(`${this.baseURL}${endpoint}`, options);
    await this.logResponse(response);
    return response;
  }

  /**
   * Log response details
   */
  private async logResponse(response: APIResponse): Promise<void> {
    this.logger.info(`Response Status: ${response.status()} ${response.statusText()}`);
    try {
      const body = await response.json();
      this.logger.debug(`Response Body: ${JSON.stringify(body)}`);
    } catch {
      const text = await response.text();
      this.logger.debug(`Response Text: ${text}`);
    }
  }

  /**
   * Validate response status
   */
  async validateStatus(response: APIResponse, expectedStatus: number): Promise<void> {
    const actualStatus = response.status();
    if (actualStatus !== expectedStatus) {
      throw new Error(
        `Expected status ${expectedStatus} but got ${actualStatus}. Response: ${await response.text()}`
      );
    }
  }

  /**
   * Parse JSON response
   */
  async getJsonResponse<T>(response: APIResponse): Promise<T> {
    return await response.json() as T;
  }
}
