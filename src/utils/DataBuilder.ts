/**
 * Data Builder Pattern for creating test data
 */
export class UserBuilder {
  private user: any = {
    name: '',
    username: '',
    email: '',
    address: {},
    phone: '',
    website: '',
    company: {}
  };

  withName(name: string): UserBuilder {
    this.user.name = name;
    return this;
  }

  withUsername(username: string): UserBuilder {
    this.user.username = username;
    return this;
  }

  withEmail(email: string): UserBuilder {
    this.user.email = email;
    return this;
  }

  withPhone(phone: string): UserBuilder {
    this.user.phone = phone;
    return this;
  }

  withWebsite(website: string): UserBuilder {
    this.user.website = website;
    return this;
  }

  withAddress(street: string, city: string, zipcode: string): UserBuilder {
    this.user.address = {
      street,
      suite: 'Apt. 556',
      city,
      zipcode,
      geo: {
        lat: '-37.3159',
        lng: '81.1496'
      }
    };
    return this;
  }

  withCompany(name: string, catchPhrase: string, bs: string): UserBuilder {
    this.user.company = {
      name,
      catchPhrase,
      bs
    };
    return this;
  }

  build(): any {
    return this.user;
  }
}

export class PostBuilder {
  private post: any = {
    title: '',
    body: '',
    userId: 1
  };

  withTitle(title: string): PostBuilder {
    this.post.title = title;
    return this;
  }

  withBody(body: string): PostBuilder {
    this.post.body = body;
    return this;
  }

  withUserId(userId: number): PostBuilder {
    this.post.userId = userId;
    return this;
  }

  build(): any {
    return this.post;
  }
}
