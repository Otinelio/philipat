import { c as create, p as persist } from "../_libs/zustand.mjs";
import { S as SEED_MENU } from "./menu-08r77R51.mjs";
const useMenu = create()(
  persist(
    (set) => ({
      items: SEED_MENU,
      addItem: (item) => set((s) => ({ items: [...s.items, item] })),
      updateItem: (id, patch) => set((s) => ({
        items: s.items.map((i) => i.id === id ? { ...i, ...patch } : i)
      })),
      deleteItem: (id) => set((s) => ({ items: s.items.filter((i) => i.id !== id) })),
      reset: () => set({ items: SEED_MENU })
    }),
    { name: "philipat_menu" }
  )
);
export {
  useMenu as u
};
