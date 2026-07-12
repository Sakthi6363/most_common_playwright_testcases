const testData = {
  validUser: {
    name: 'Test User',
    email: 'test.user@example.com',
    password: 'Password123!',
  },
  invalidUser: {
    email: 'invalid.user@example.com',
    password: 'wrongpassword',
  },
  newUser: {
    name: 'New Tester',
    email: `newtester${Date.now()}@example.com`,
    password: 'Password123!',
  },
  contact: {
    name: 'Automation Tester',
    email: 'automation@example.com',
    subject: 'Product inquiry',
    message: 'I would like to learn more about your products.',
  },
  product: {
    name: 'Blue Top',
    searchQuery: 'top',
  },
};

module.exports = { testData };
