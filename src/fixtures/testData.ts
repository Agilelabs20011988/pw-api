/**
 * Test data fixtures
 */
export const TestData = {
  users: {
    validUser: {
      name: 'John Doe',
      username: 'johndoe',
      email: 'john.doe@example.com',
      phone: '1-770-736-8031',
      website: 'hildegard.org',
      address: {
        street: 'Kulas Light',
        suite: 'Apt. 556',
        city: 'Gwenborough',
        zipcode: '92998-3874',
        geo: {
          lat: '-37.3159',
          lng: '81.1496'
        }
      },
      company: {
        name: 'Romaguera-Crona',
        catchPhrase: 'Multi-layered client-server neural-net',
        bs: 'harness real-time e-markets'
      }
    },
    invalidUser: {
      name: '',
      email: 'invalid-email'
    }
  },
  
  posts: {
    validPost: {
      title: 'Test Post Title',
      body: 'This is a test post body with some content.',
      userId: 1
    },
    longPost: {
      title: 'A very long title that exceeds normal length expectations',
      body: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. '.repeat(10),
      userId: 1
    }
  }
};

/**
 * API Response Schemas
 */
export const ResponseSchemas = {
  user: {
    id: 'number',
    name: 'string',
    username: 'string',
    email: 'string',
    phone: 'string',
    website: 'string'
  },
  
  post: {
    id: 'number',
    title: 'string',
    body: 'string',
    userId: 'number'
  },
  
  comment: {
    id: 'number',
    name: 'string',
    email: 'string',
    body: 'string',
    postId: 'number'
  }
};
