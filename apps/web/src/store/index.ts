import { create } from 'zustand';
import { User, SavedProperty } from '../types';
import { apiFetch, getStoredToken, setStoredToken } from '../utils/api';

interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  authChecked: boolean;
  login: (email: string, password: string, role: User['role']) => Promise<User>;
  signup: (email: string, password: string, role: User['role']) => Promise<User>;
  hydrateSession: () => Promise<void>;
  logout: () => void;
}

const savedBaseForRole = (role?: User['role']) => {
  if (role === 'investor') return '/api/investor/saved';
  if (role === 'broker') return '/api/broker/saved';
  return null;
};

interface AppState {
  theme: 'light' | 'dark';
  toggleTheme: () => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  savedProperties: SavedProperty[];
  fetchSavedProperties: () => Promise<void>;
  toggleSaveProperty: (propertyId: string) => Promise<void>;
  isSidebarCollapsed: boolean;
  toggleSidebar: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  token: getStoredToken(),
  isAuthenticated: false,
  authChecked: false,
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
    setStoredToken(data.token);
    set({ user: data.user, token: data.token, isAuthenticated: true, authChecked: true });
    await useAppStore.getState().fetchSavedProperties();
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
    setStoredToken(data.token);
    set({ user: data.user, token: data.token, isAuthenticated: true, authChecked: true });
    await useAppStore.getState().fetchSavedProperties();
    return data.user as User;
  },
  hydrateSession: async () => {
    const token = getStoredToken();
    if (!token) {
      set({ user: null, token: null, isAuthenticated: false, authChecked: true });
      return;
    }
    try {
      const res = await apiFetch('/api/auth/me');
      if (!res.ok) {
        setStoredToken(null);
        set({ user: null, token: null, isAuthenticated: false, authChecked: true });
        return;
      }
      const data = await res.json();
      set({ user: data.user, token, isAuthenticated: true, authChecked: true });
      await useAppStore.getState().fetchSavedProperties();
    } catch {
      set({ authChecked: true });
    }
  },
  logout: () => {
    setStoredToken(null);
    set({ user: null, token: null, isAuthenticated: false, authChecked: true });
    useAppStore.setState({ savedProperties: [] });
  },
}));

export const useAppStore = create<AppState>((set) => ({
  theme: 'light',
  toggleTheme: () => set((state) => ({ theme: state.theme === 'light' ? 'dark' : 'light' })),
  searchQuery: '',
  setSearchQuery: (query) => set({ searchQuery: query }),
  savedProperties: [],
  fetchSavedProperties: async () => {
    const base = savedBaseForRole(useAuthStore.getState().user?.role);
    if (!getStoredToken() || !base) return;
    try {
      const res = await apiFetch(base);
      if (!res.ok) return;
      const data = await res.json();
      set({ savedProperties: data.savedProperties || [] });
    } catch {
      // Ignore transient network errors
    }
  },
  toggleSaveProperty: async (propertyId) => {
    set((state) => {
      const exists = state.savedProperties.find((p) => p.propertyId === propertyId);
      if (exists) {
        return { savedProperties: state.savedProperties.filter((p) => p.propertyId !== propertyId) };
      }
      return { savedProperties: [...state.savedProperties, { propertyId, savedAt: new Date().toISOString() }] };
    });

    const base = savedBaseForRole(useAuthStore.getState().user?.role);
    if (getStoredToken() && base) {
      try {
        await apiFetch(`${base}/toggle`, {
          method: 'POST',
          body: JSON.stringify({ propertyId }),
        });
      } catch {
        // Ignore transient network error
      }
    }
  },
  isSidebarCollapsed: false,
  toggleSidebar: () => set((state) => ({ isSidebarCollapsed: !state.isSidebarCollapsed })),
}));
