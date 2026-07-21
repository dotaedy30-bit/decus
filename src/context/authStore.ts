import { create } from 'zustand';
import { storage } from '../services/storage';
import type { User, CustomerProfile } from '../types';

interface AuthState {
  user: User | null;
  profile: CustomerProfile | null;
  profilePhoto: string | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => boolean;
  register: (user: User) => void;
  logout: () => void;
  saveProfile: (profile: CustomerProfile) => void;
  getProfile: () => CustomerProfile | null;
  setProfilePhoto: (url: string | null) => void;
  clearProfileData: () => void;
}

function hashPassword(password: string): string {
  let hash = 0;
  for (let i = 0; i < password.length; i++) {
    const char = password.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash;
  }
  return 'simulated_hash_' + Math.abs(hash).toString(16);
}

export const useAuthStore = create<AuthState>((set, _get) => ({
  user: storage.get<User>('current_user'),
  profile: storage.get<CustomerProfile>('profile'),
  profilePhoto: null,
  isAuthenticated: !!storage.get<User>('current_user'),

  login: (email, password) => {
    const users = storage.get<User[]>('users') ?? [];
    const hashed = hashPassword(password);
    const found = users.find(u => u.email === email && u.passwordHash === hashed);
    if (found) {
      storage.set('current_user', found);
      set({ user: found, isAuthenticated: true });
      return true;
    }
    if (email === 'demo@decus.com' && password === '123456') {
      const demoUser: User = { name: 'Cliente Decus', email: 'demo@decus.com', whatsapp: '(11) 99999-8888', passwordHash: hashed };
      storage.set('current_user', demoUser);
      set({ user: demoUser, isAuthenticated: true });
      return true;
    }
    return false;
  },

  register: (user) => {
    const users = storage.get<User[]>('users') ?? [];
    users.push({ ...user, passwordHash: hashPassword(user.passwordHash) });
    storage.set('users', users);
    storage.set('current_user', { ...user, passwordHash: hashPassword(user.passwordHash) });
    set({ user: { ...user, passwordHash: hashPassword(user.passwordHash) }, isAuthenticated: true });
  },

  logout: () => {
    storage.remove('current_user');
    set({ user: null, isAuthenticated: false, profilePhoto: null });
  },

  saveProfile: (profile) => {
    storage.set('profile', profile);
    set({ profile });
  },

  getProfile: () => {
    return storage.get<CustomerProfile>('profile');
  },

  setProfilePhoto: (url) => {
    set({ profilePhoto: url });
  },

  clearProfileData: () => {
    storage.remove('profile');
    set({ profile: null, profilePhoto: null });
  },
}));
