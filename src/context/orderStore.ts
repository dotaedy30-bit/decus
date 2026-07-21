import { create } from 'zustand';
import type { Order } from '../types';
import { storage } from '../services/storage';

interface OrderState {
  orders: Order[];
  addOrder: (order: Order) => void;
  getOrders: () => Order[];
}

const savedOrders = storage.get<Order[]>('orders');

export const useOrderStore = create<OrderState>((set, get) => ({
  orders: savedOrders ?? [],

  addOrder: (order) => {
    set(state => {
      const orders = [order, ...state.orders];
      storage.set('orders', orders);
      return { orders };
    });
  },

  getOrders: () => get().orders
}));
