import { APIResponse } from '@playwright/test';
import { expect } from '@playwright/test';

/**
 * Response validator using Builder pattern
 * Provides fluent API for validating responses
 */
export class ResponseValidator {
  private response: APIResponse;
  private responseBody: any;

  constructor(response: APIResponse) {
    this.response = response;
  }

  /**
   * Initialize and parse response body
   */
  async init(): Promise<ResponseValidator> {
    try {
      this.responseBody = await this.response.json();
    } catch {
      this.responseBody = await this.response.text();
    }
    return this;
  }

  /**
   * Validate status code
   */
  validateStatus(expectedStatus: number): ResponseValidator {
    expect(this.response.status(), 
      `Expected status ${expectedStatus} but got ${this.response.status()}`)
      .toBe(expectedStatus);
    return this;
  }

  /**
   * Validate response contains specific key
   */
  validateHasKey(key: string): ResponseValidator {
    expect(this.responseBody, `Response body should contain key: ${key}`)
      .toHaveProperty(key);
    return this;
  }

  /**
   * Validate response key has specific value
   */
  validateKeyValue(key: string, expectedValue: any): ResponseValidator {
    expect(this.responseBody[key], 
      `Expected ${key} to be ${expectedValue} but got ${this.responseBody[key]}`)
      .toBe(expectedValue);
    return this;
  }

  /**
   * Validate response is an array
   */
  validateIsArray(): ResponseValidator {
    expect(Array.isArray(this.responseBody), 
      'Response body should be an array')
      .toBeTruthy();
    return this;
  }

  /**
   * Validate array length
   */
  validateArrayLength(expectedLength: number): ResponseValidator {
    expect(this.responseBody.length, 
      `Expected array length ${expectedLength} but got ${this.responseBody.length}`)
      .toBe(expectedLength);
    return this;
  }

  /**
   * Validate array is not empty
   */
  validateArrayNotEmpty(): ResponseValidator {
    expect(this.responseBody.length, 'Array should not be empty')
      .toBeGreaterThan(0);
    return this;
  }

  /**
   * Validate response matches schema
   */
  validateSchema(schema: any): ResponseValidator {
    Object.keys(schema).forEach(key => {
      expect(this.responseBody, `Response should have key: ${key}`)
        .toHaveProperty(key);
      
      const expectedType = schema[key];
      const actualType = typeof this.responseBody[key];
      
      expect(actualType, 
        `Key ${key} should be of type ${expectedType} but got ${actualType}`)
        .toBe(expectedType);
    });
    return this;
  }

  /**
   * Validate response header
   */
  validateHeader(headerName: string, expectedValue: string): ResponseValidator {
    const headers = this.response.headers();
    const actualValue = headers[headerName.toLowerCase()];
    expect(actualValue, 
      `Expected header ${headerName} to be ${expectedValue} but got ${actualValue}`)
      .toBe(expectedValue);
    return this;
  }

  /**
   * Validate content type
   */
  validateContentType(expectedType: string): ResponseValidator {
    const contentType = this.response.headers()['content-type'];
    expect(contentType, 
      `Expected content-type to contain ${expectedType} but got ${contentType}`)
      .toContain(expectedType);
    return this;
  }

  /**
   * Custom validation function
   */
  validateCustom(validationFn: (body: any) => void): ResponseValidator {
    validationFn(this.responseBody);
    return this;
  }

  /**
   * Get response body
   */
  getBody(): any {
    return this.responseBody;
  }
}
