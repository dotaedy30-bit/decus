import { create } from 'zustand';
import type { Toast } from '../types';

interface UIState {
  sidebarOpen: boolean;
  toasts: Toast[];
  searchOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
  toggleSidebar: () => void;
  addToast: (message: string, type?: Toast['type']) => void;
  removeToast: (id: string) => void;
  setSearchOpen: (open: boolean) => void;
}

let toastId = 0;

export const useUIStore = create<UIState>((set, get) => ({
  sidebarOpen: false,
  toasts: [],
  searchOpen: false,

  setSidebarOpen: (open) => set({ sidebarOpen: open }),

  toggleSidebar: () => set(state => ({ sidebarOpen: !state.sidebarOpen })),

  addToast: (message, type = 'success') => {
    const id = `toast_${++toastId}`;
    set(state => ({ toasts: [...state.toasts, { id, message, type }] }));
    setTimeout(() => get().removeToast(id), 3000);
  },

  removeToast: (id) => {
    set(state => ({ toasts: state.toasts.filter(t => t.id !== id) }));
  },

  setSearchOpen: (open) => set({ searchOpen: open })
}));
