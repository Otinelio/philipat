import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { MenuItem } from "@/types";
import { SEED_MENU } from "@/constants/menu";

interface MenuState {
  items: MenuItem[];
  addItem: (item: MenuItem) => void;
  updateItem: (id: string, patch: Partial<MenuItem>) => void;
  deleteItem: (id: string) => void;
  reset: () => void;
}

export const useMenu = create<MenuState>()(
  persist(
    (set) => ({
      items: SEED_MENU,
      addItem: (item) => set((s) => ({ items: [...s.items, item] })),
      updateItem: (id, patch) =>
        set((s) => ({
          items: s.items.map((i) => (i.id === id ? { ...i, ...patch } : i)),
        })),
      deleteItem: (id) => set((s) => ({ items: s.items.filter((i) => i.id !== id) })),
      reset: () => set({ items: SEED_MENU }),
    }),
    { name: "philipat_menu" },
  ),
);
