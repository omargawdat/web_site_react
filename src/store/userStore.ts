import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

export interface User {
  name: string;
  email: string;
  phone?: string;
  avatar?: string;
  addressCount: number;
  orderCount: number;
}

interface UserStore {
  user: User | null;
  isLoggedIn: boolean;
  setUser: (user: User) => void;
  updateUser: (updates: Partial<User>) => void;
  logout: () => void;
}

export const useUserStore = create<UserStore>()(
  persist(
    (set) => ({
      user: {
        name: 'Customer Name',
        email: 'customer@example.com',
        phone: '+966 50 123 4567',
        addressCount: 2,
        orderCount: 5,
      },
      isLoggedIn: true,

      setUser: (user) => set({ user, isLoggedIn: true }),

      updateUser: (updates) =>
        set((state) => ({
          user: state.user ? { ...state.user, ...updates } : null,
        })),

      logout: () => {
        // Clear user data
        set({ user: null, isLoggedIn: false });

        // Clear other stores from localStorage
        localStorage.removeItem('food-matic-cart');
        localStorage.removeItem('food-matic-wishlist');
      },
    }),
    {
      name: 'food-matic-user',
      storage: createJSONStorage(() => localStorage),
    }
  )
);
