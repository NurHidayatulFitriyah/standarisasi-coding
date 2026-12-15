const ShoppingCart = require('../src/ShoppingCart');

describe('ShoppingCart', () => {
  let cart;

  beforeEach(() => {
    cart = new ShoppingCart();
  });

  describe('addItem', () => {
    test('should add item when valid item given', () => {
      // Arrange
      const item = { name: 'Book', price: 50000 };

      // Act
      cart.addItem(item);

      // Assert
      expect(cart.items).toHaveLength(1);
      expect(cart.items[0].name).toBe('Book');
    });

    test('should increment quantity when same item added twice', () => {
      // Arrange
      const item = { name: 'Book', price: 50000 };
      cart.addItem(item);

      // Act
      cart.addItem(item);

      // Assert
      expect(cart.items[0].quantity).toBe(2);
    });

    test('should increment specified quantity when item exists', () => {
      // Arrange
      cart.addItem({ name: 'Book', price: 50000 });
      const item = {
        name: 'Book',
        price: 50000,
        quantity: 3,
      };

      // Act
      cart.addItem(item);

      // Assert
      expect(cart.items[0].quantity).toBe(4);
    });

    test('should throw error when item is null', () => {
      // Arrange
      const item = null;

      // Act
      const action = () => cart.addItem(item);

      // Assert
      expect(action).toThrow('Invalid item');
    });

    test('should throw error when item has no name', () => {
      // Arrange
      const item = { price: 1000 };

      // Act
      const action = () => cart.addItem(item);

      // Assert
      expect(action).toThrow('Invalid item');
    });

    test('should throw error when item has no price', () => {
      // Arrange
      const item = { name: 'Book' };

      // Act
      const action = () => cart.addItem(item);

      // Assert
      expect(action).toThrow('Invalid item');
    });

    test('should throw error when price is negative', () => {
      // Arrange
      const item = { name: 'Book', price: -1 };

      // Act
      const action = () => cart.addItem(item);

      // Assert
      expect(action).toThrow('Price cannot be negative');
    });
  });

  describe('removeItem', () => {
    test('should remove item when item exists', () => {
      // Arrange
      cart.addItem({ name: 'Book', price: 50000 });

      // Act
      cart.removeItem('Book');

      // Assert
      expect(cart.items).toHaveLength(0);
    });

    test('should throw error when item does not exist', () => {
      // Arrange
      const name = 'Ghost';

      // Act
      const action = () => cart.removeItem(name);

      // Assert
      expect(action).toThrow('Item not found');
    });
  });

  describe('calculateSubtotal', () => {
    test('should return zero when cart is empty', () => {
      // Arrange
      const emptyCart = new ShoppingCart();

      // Act
      const result = emptyCart.calculateSubtotal();

      // Assert
      expect(result).toBe(0);
    });

    test('should calculate subtotal when items exist', () => {
      // Arrange
      cart.addItem({
        name: 'Book',
        price: 50000,
        quantity: 2,
      });
      cart.addItem({ name: 'Pen', price: 10000 });

      // Act
      const result = cart.calculateSubtotal();

      // Assert
      expect(result).toBe(110000);
    });
  });

  describe('calculateTotal', () => {
    test('should return subtotal when no discount and tax', () => {
      // Arrange
      cart.addItem({ name: 'Book', price: 100000 });

      // Act
      const result = cart.calculateTotal();

      // Assert
      expect(result).toBe(100000);
    });

    test('should apply discount when discount is valid', () => {
      // Arrange
      cart.addItem({ name: 'Book', price: 100000 });

      // Act
      const result = cart.calculateTotal(0.1);

      // Assert
      expect(result).toBe(90000);
    });

    test('should apply discount and tax when rates are valid', () => {
      // Arrange
      cart.addItem({ name: 'Book', price: 100000 });

      // Act
      const result = cart.calculateTotal(0.1, 0.11);

      // Assert
      expect(result).toBe(99900);
    });

    test('should throw error when discount exceeds one', () => {
      // Arrange
      const discount = 1.5;

      // Act
      const action = () => cart.calculateTotal(discount);

      // Assert
      expect(action).toThrow('Invalid discount rate');
    });

    test('should throw error when discount is negative', () => {
      // Arrange
      const discount = -0.1;

      // Act
      const action = () => cart.calculateTotal(discount);

      // Assert
      expect(action).toThrow('Invalid discount rate');
    });

    test('should throw error when tax is negative', () => {
      // Arrange
      const tax = -0.1;

      // Act
      const action = () => cart.calculateTotal(0, tax);

      // Assert
      expect(action).toThrow('Invalid tax rate');
    });

    test('should throw error when tax exceeds one', () => {
      // Arrange
      const tax = 1.5;

      // Act
      const action = () => cart.calculateTotal(0, tax);

      // Assert
      expect(action).toThrow('Invalid tax rate');
    });
  });

  describe('getItemCount', () => {
    test('should return zero when cart is empty', () => {
      // Arrange
      const emptyCart = new ShoppingCart();

      // Act
      const result = emptyCart.getItemCount();

      // Assert
      expect(result).toBe(0);
    });

    test('should sum quantities when multiple items exist', () => {
      // Arrange
      cart.addItem({ name: 'A', price: 1, quantity: 3 });
      cart.addItem({ name: 'B', price: 1, quantity: 2 });

      // Act
      const result = cart.getItemCount();

      // Assert
      expect(result).toBe(5);
    });
  });

  describe('clear', () => {
    test('should empty cart when items exist', () => {
      // Arrange
      cart.addItem({ name: 'Book', price: 50000 });

      // Act
      cart.clear();

      // Assert
      expect(cart.items).toHaveLength(0);
    });
  });
});
