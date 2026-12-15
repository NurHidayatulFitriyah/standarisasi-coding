const User = require('../src/User');

describe('User', () => {
  describe('when created with valid data', () => {
    let user;

    beforeEach(() => {
      // Arrange
      user = new User('John', 'john@test.com', 25);
    });

    test('should return correct name', () => {
      // Act
      const result = user.getName();

      // Assert
      expect(result).toBe('John');
    });

    test('should return correct email', () => {
      // Act
      const result = user.getEmail();

      // Assert
      expect(result).toBe('john@test.com');
    });

    test('should return correct age', () => {
      // Act
      const result = user.getAge();

      // Assert
      expect(result).toBe(25);
    });
  });

  describe('when created with invalid data', () => {
    test('should throw error when name is empty', () => {
      // Arrange
      const name = '';

      // Act
      const action = () => new User(name, 'a@b.com', 25);

      // Assert
      expect(action).toThrow('Name required');
    });

    test('should throw error when name is only whitespace', () => {
      // Arrange
      const name = '   ';

      // Act
      const action = () => new User(name, 'a@b.com', 25);

      // Assert
      expect(action).toThrow('Name required');
    });

    test('should throw error when email is invalid', () => {
      // Arrange
      const email = 'invalid';

      // Act
      const action = () => new User('John', email, 25);

      // Assert
      expect(action).toThrow('Invalid email');
    });

    test('should throw error when email is empty', () => {
      // Arrange
      const email = '';

      // Act
      const action = () => new User('John', email, 25);

      // Assert
      expect(action).toThrow('Invalid email');
    });

    test('should throw error when age is negative', () => {
      // Arrange
      const age = -1;

      // Act
      const action = () => new User('John', 'a@b.com', age);

      // Assert
      expect(action).toThrow('Invalid age');
    });

    test('should throw error when age exceeds 150', () => {
      // Arrange
      const age = 200;

      // Act
      const action = () => new User('John', 'a@b.com', age);

      // Assert
      expect(action).toThrow('Invalid age');
    });
  });
});
