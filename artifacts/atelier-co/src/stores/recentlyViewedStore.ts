import { create } from "zustand";
import { persist } from "zustand/middleware";
import { Product } from "../data/products";

interface RecentlyViewedState {
  items: Product[];
  addView: (product: Product) => void;
  clear: () => void;
}

export const useRecentlyViewedStore = create<RecentlyViewedState>()(
  persist(
    (set, get) => ({
      items: [],
      addView: (product) => {
        const items = get().items.filter((p) => p.id !== product.id);
        set({ items: [product, ...items].slice(0, 8) });
      },
      clear: () => set({ items: [] }),
    }),
    { name: "atelier-recently-viewed" }
  )
);
