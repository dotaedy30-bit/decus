import { create } from 'zustand';
import type { CartItem, DeliveryMethod, Address } from '../types';
import { storage } from '../services/storage';

interface CartState {
  items: CartItem[];
  deliveryMethod: DeliveryMethod;
  address: Address;
  addItem: (product: CartItem['product'], quantity?: number) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  setDeliveryMethod: (method: DeliveryMethod) => void;
  setAddress: (address: Address) => void;
  getTotalItems: () => number;
  getSubtotal: () => number;
  getDeliveryFee: () => number;
  getTotal: () => number;
}

const defaultAddress: Address = {
  street: '', number: '', neighborhood: '', city: '', complement: '', reference: ''
};

const savedCart = storage.get<{ items: CartItem[] }>('cart');

export const useCartStore = create<CartState>((set, get) => ({
  items: savedCart?.items ?? [],
  deliveryMethod: 'retirada',
  address: defaultAddress,

  addItem: (product, quantity = 1) => {
    set(state => {
      const existing = state.items.find(i => i.product.id === product.id);
      const items = existing
        ? state.items.map(i => i.product.id === product.id ? { ...i, quantity: i.quantity + quantity } : i)
        : [...state.items, { product, quantity }];
      storage.set('cart', { items });
      return { items };
    });
  },

  removeItem: (productId) => {
    set(state => {
      const items = state.items.filter(i => i.product.id !== productId);
      storage.set('cart', { items });
      return { items };
    });
  },

  updateQuantity: (productId, quantity) => {
    if (quantity < 1) {
      get().removeItem(productId);
      return;
    }
    set(state => {
      const items = state.items.map(i => i.product.id === productId ? { ...i, quantity } : i);
      storage.set('cart', { items });
      return { items };
    });
  },

  clearCart: () => {
    storage.remove('cart');
    set({ items: [] });
  },

  setDeliveryMethod: (method) => set({ deliveryMethod: method }),

  setAddress: (address) => set({ address }),

  getTotalItems: () => get().items.reduce((sum, i) => sum + i.quantity, 0),

  getSubtotal: () => get().items.reduce((sum, i) => sum + i.product.price * i.quantity, 0),

  getDeliveryFee: () => get().deliveryMethod === 'delivery' ? 3 : 0,

  getTotal: () => {
    const state = get();
    return state.items.reduce((sum, i) => sum + i.product.price * i.quantity, 0) + (state.deliveryMethod === 'delivery' ? 3 : 0);
  }
}));
