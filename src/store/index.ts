import { create } from 'zustand';
import { User, SavedProperty } from '../types';

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string, role: User['role']) => void;
  logout: () => void;
}

interface AppState {
  theme: 'light' | 'dark';
  toggleTheme: () => void;
  savedProperties: SavedProperty[];
  toggleSaveProperty: (propertyId: string) => void;
  isSidebarCollapsed: boolean;
  toggleSidebar: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isAuthenticated: false,
  login: (email, _password, role) => {
    const user: User = {
      id: '1',
      name: email.split('@')[0],
      email,
      role,
    };
    set({ user, isAuthenticated: true });
  },
  logout: () => set({ user: null, isAuthenticated: false }),
}));

export const useAppStore = create<AppState>((set) => ({
  theme: 'light',
  toggleTheme: () => set((state) => ({ theme: state.theme === 'light' ? 'dark' : 'light' })),
  savedProperties: [],
  toggleSaveProperty: (propertyId) =>
    set((state) => {
      const exists = state.savedProperties.find((p) => p.propertyId === propertyId);
      if (exists) {
        return { savedProperties: state.savedProperties.filter((p) => p.propertyId !== propertyId) };
      }
      return { savedProperties: [...state.savedProperties, { propertyId, savedAt: new Date().toISOString() }] };
    }),
  isSidebarCollapsed: false,
  toggleSidebar: () => set((state) => ({ isSidebarCollapsed: !state.isSidebarCollapsed })),
}));
