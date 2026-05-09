import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Product } from '../data/products';

interface WishlistState {
  items: Product[];
  toggle: (product: Product) => void;
  has: (id: string) => boolean;
  count: () => number;
  clear: () => void;
}

export const useWishlistStore = create<WishlistState>()(
  persist(
    (set, get) => ({
      items: [],
      toggle: (product) => {
        const { items } = get();
        const exists = items.find((item) => item.id === product.id);
        if (exists) {
          set({ items: items.filter((item) => item.id !== product.id) });
        } else {
          set({ items: [...items, product] });
        }
      },
      has: (id) => !!get().items.find((item) => item.id === id),
      count: () => get().items.length,
      clear: () => set({ items: [] }),
    }),
    {
      name: 'atelier-wishlist',
    }
  )
);
