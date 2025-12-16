const { isAuthenticated } = require('../src/middleware/auth');

describe('isAuthenticated', () => {
  test('retorna true quando existe userId', () => {
    expect(isAuthenticated({ userId: '1' })).toBe(true);
  });

  test('retorna false quando não existe userId', () => {
    expect(isAuthenticated({})).toBe(false);
  });
});