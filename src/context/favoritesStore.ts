import { create } from 'zustand';
import { storage } from '../services/storage';

interface FavoritesState {
  ids: string[];
  toggle: (productId: string) => void;
  isFavorite: (productId: string) => boolean;
  clear: () => void;
}

const saved = storage.get<string[]>('favorites');

export const useFavoritesStore = create<FavoritesState>((set, get) => ({
  ids: saved ?? [],

  toggle: (productId) => {
    set(state => {
      const ids = state.ids.includes(productId)
        ? state.ids.filter(id => id !== productId)
        : [...state.ids, productId];
      storage.set('favorites', ids);
      return { ids };
    });
  },

  isFavorite: (productId) => get().ids.includes(productId),

  clear: () => {
    storage.remove('favorites');
    set({ ids: [] });
  }
}));
