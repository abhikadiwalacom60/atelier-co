import { create } from "zustand";
import { persist } from "zustand/middleware";

interface LocationState {
  state: string | null;
  city: string | null;
  suburb: string | null;
  setLocation: (state: string | null, city: string | null, suburb: string | null) => void;
  clearLocation: () => void;
}

export const useLocationStore = create<LocationState>()(
  persist(
    (set) => ({
      state: null,
      city: null,
      suburb: null,
      setLocation: (state, city, suburb) => set({ state, city, suburb }),
      clearLocation: () => set({ state: null, city: null, suburb: null }),
    }),
    { name: "atelier-location" }
  )
);

export const LOCATION_TREE: Record<string, Record<string, string[]>> = {
  Gujarat: {
    Surat: ["Vesu", "Adajan", "Pal", "Althan", "Dumas Road"],
  },
  Maharashtra: {
    Mumbai: ["Bandra", "Worli", "Colaba", "Juhu", "Powai"],
    Pune: ["Koregaon Park", "Aundh", "Viman Nagar"],
  },
  Karnataka: {
    Bangalore: ["Indiranagar", "Koramangala", "Whitefield", "Jayanagar"],
  },
  Delhi: {
    "New Delhi": ["Hauz Khas", "Lajpat Nagar", "Greater Kailash", "Vasant Kunj"],
  },
  "Tamil Nadu": {
    Chennai: ["Nungambakkam", "Adyar", "Anna Nagar"],
  },
};
