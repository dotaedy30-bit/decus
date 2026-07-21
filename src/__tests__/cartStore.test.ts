import { describe, it, expect, beforeEach } from 'vitest';
import { useCartStore } from '../context/cartStore';

const mockProduct = {
  id: 'test-1',
  name: 'Test Product',
  slug: 'test-product',
  category: 'test',
  price: 12,
  currency: 'BRL',
  image: '/test.jpg',
  description: 'Test',
  shortDescription: 'Test',
  benefits: [],
  howToUse: '',
  care: '',
  stock: 10,
  rating: 4.5,
  reviewCount: 5,
  isNew: false,
  isFeatured: false,
  isBestSeller: false
};

describe('CartStore', () => {
  beforeEach(() => {
    useCartStore.setState({ items: [], deliveryMethod: 'retirada' });
  });

  it('adds item to cart', () => {
    useCartStore.getState().addItem(mockProduct);
    expect(useCartStore.getState().items).toHaveLength(1);
    expect(useCartStore.getState().items[0].quantity).toBe(1);
  });

  it('increments quantity for existing item', () => {
    useCartStore.getState().addItem(mockProduct);
    useCartStore.getState().addItem(mockProduct);
    expect(useCartStore.getState().items).toHaveLength(1);
    expect(useCartStore.getState().items[0].quantity).toBe(2);
  });

  it('removes item from cart', () => {
    useCartStore.getState().addItem(mockProduct);
    useCartStore.getState().removeItem('test-1');
    expect(useCartStore.getState().items).toHaveLength(0);
  });

  it('calculates totals correctly', () => {
    useCartStore.getState().addItem(mockProduct, 3);
    expect(useCartStore.getState().getSubtotal()).toBe(36);
    expect(useCartStore.getState().getTotalItems()).toBe(3);
  });

  it('delivery adds fee, retirada does not', () => {
    useCartStore.getState().addItem(mockProduct);
    useCartStore.getState().setDeliveryMethod('retirada');
    expect(useCartStore.getState().getDeliveryFee()).toBe(0);
    
    useCartStore.getState().setDeliveryMethod('delivery');
    expect(useCartStore.getState().getDeliveryFee()).toBe(3);
  });

  it('clears cart', () => {
    useCartStore.getState().addItem(mockProduct, 2);
    useCartStore.getState().clearCart();
    expect(useCartStore.getState().items).toHaveLength(0);
  });
});
