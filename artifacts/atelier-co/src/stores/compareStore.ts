import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Product } from '../data/products';
import { toast } from 'sonner';

interface CompareState {
  items: Product[];
  add: (product: Product) => void;
  remove: (id: string) => void;
  has: (id: string) => boolean;
  count: () => number;
  clear: () => void;
}

export const useCompareStore = create<CompareState>()(
  persist(
    (set, get) => ({
      items: [],
      add: (product) => {
        const { items } = get();
        if (items.find((item) => item.id === product.id)) return;
        if (items.length >= 4) {
          toast.error("You can only compare up to 4 items at a time.");
          return;
        }
        set({ items: [...items, product] });
        toast.success(`Added ${product.name} to compare.`);
      },
      remove: (id) => {
        set({ items: get().items.filter((item) => item.id !== id) });
      },
      has: (id) => !!get().items.find((item) => item.id === id),
      count: () => get().items.length,
      clear: () => set({ items: [] }),
    }),
    {
      name: 'atelier-compare',
    }
  )
);
