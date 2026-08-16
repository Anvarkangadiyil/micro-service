import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { User, UserSession } from '../types/auth.types';

interface AuthStore {
  user: User | null;
  token: string | null;
  session: UserSession | null;
  isAuthenticated: boolean;
  login: (user: User, token: string, session?: UserSession) => void;
  logout: () => void;
  updateUser: (user: User) => void;
  setSession: (session: UserSession | null) => void;
}

export const useAuthStore = create<AuthStore>()(
  persist(
    (set) => ({
      user: null,
      token: null,
      session: null,
      isAuthenticated: false,
      login: (user, token, session) =>
        set({
          user,
          token,
          session: session || null,
          isAuthenticated: true,
        }),
      logout: () =>
        set({
          user: null,
          token: null,
          session: null,
          isAuthenticated: false,
        }),
      updateUser: (user) => set({ user, isAuthenticated: true }),
      setSession: (session) => set({ session }),
    }),
    {
      name: 'auth-storage',
    }
  )
);
