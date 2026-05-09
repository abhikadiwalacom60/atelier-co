import { create } from "zustand";

interface UIState {
  searchOpen: boolean;
  compareTrayVisible: boolean;
  mobileNavOpen: boolean;
  setSearchOpen: (open: boolean) => void;
  setCompareTrayVisible: (visible: boolean) => void;
  setMobileNavOpen: (open: boolean) => void;
}

export const useUIStore = create<UIState>((set) => ({
  searchOpen: false,
  compareTrayVisible: false,
  mobileNavOpen: false,
  setSearchOpen: (open) => set({ searchOpen: open }),
  setCompareTrayVisible: (visible) => set({ compareTrayVisible: visible }),
  setMobileNavOpen: (open) => set({ mobileNavOpen: open }),
}));
