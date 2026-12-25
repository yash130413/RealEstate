import { create } from 'zustand';
import { User, SavedProperty } from '../types';

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string, role: User['role']) => Promise<User>;
  signup: (email: string, password: string, role: User['role']) => Promise<User>;
  logout: () => void;
}

interface AppState {
  theme: 'light' | 'dark';
  toggleTheme: () => void;
  savedProperties: SavedProperty[];
  fetchSavedProperties: (userId: string) => Promise<void>;
  toggleSaveProperty: (propertyId: string) => Promise<void>;
  isSidebarCollapsed: boolean;
  toggleSidebar: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isAuthenticated: false,
  login: async (email, password, role) => {
    const res = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password, role }),
    });
    const data = await res.json();
    if (!res.ok) {
      throw new Error(data.error || 'Failed to sign in.');
    }
    set({ user: data.user, isAuthenticated: true });
    await useAppStore.getState().fetchSavedProperties(data.user.id);
    return data.user as User;
  },
  signup: async (email, password, role) => {
    const res = await fetch('/api/auth/signup', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password, role }),
    });
    const data = await res.json();
    if (!res.ok) {
      throw new Error(data.error || 'Failed to create account.');
    }
    set({ user: data.user, isAuthenticated: true });
    return data.user as User;
  },
  logout: () => {
    set({ user: null, isAuthenticated: false });
    useAppStore.setState({ savedProperties: [] });
  },
}));

export const useAppStore = create<AppState>((set) => ({
  theme: 'light',
  toggleTheme: () => set((state) => ({ theme: state.theme === 'light' ? 'dark' : 'light' })),
  savedProperties: [],
  fetchSavedProperties: async (userId) => {
    try {
      const res = await fetch(`/api/saved-properties?userId=${encodeURIComponent(userId)}`);
      if (!res.ok) return;
      const data = await res.json();
      set({ savedProperties: data.savedProperties || [] });
    } catch {
      // Keep current state if API is unreachable
    }
  },
  toggleSaveProperty: async (propertyId) => {
    const userId = useAuthStore.getState().user?.id;
    set((state) => {
      const exists = state.savedProperties.find((p) => p.propertyId === propertyId);
      if (exists) {
        return { savedProperties: state.savedProperties.filter((p) => p.propertyId !== propertyId) };
      }
      return { savedProperties: [...state.savedProperties, { propertyId, savedAt: new Date().toISOString() }] };
    });

    if (userId) {
      try {
        await fetch('/api/saved-properties/toggle', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ userId, propertyId }),
        });
      } catch {
        // Ignore transient network error
      }
    }
  },
  isSidebarCollapsed: false,
  toggleSidebar: () => set((state) => ({ isSidebarCollapsed: !state.isSidebarCollapsed })),
}));
