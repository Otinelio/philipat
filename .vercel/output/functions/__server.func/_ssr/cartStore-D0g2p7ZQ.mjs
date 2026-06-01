import { c as create } from "../_libs/zustand.mjs";
const useCart = create((set, get) => ({
  items: [],
  open: false,
  add: (item, qty = 1) => set((s) => {
    const existing = s.items.find((i) => i.item.id === item.id);
    if (existing) {
      return {
        items: s.items.map(
          (i) => i.item.id === item.id ? { ...i, quantity: i.quantity + qty } : i
        )
      };
    }
    return { items: [...s.items, { item, quantity: qty }] };
  }),
  remove: (id) => set((s) => ({ items: s.items.filter((i) => i.item.id !== id) })),
  setQty: (id, qty) => set((s) => ({
    items: qty <= 0 ? s.items.filter((i) => i.item.id !== id) : s.items.map((i) => i.item.id === id ? { ...i, quantity: qty } : i)
  })),
  clear: () => set({ items: [] }),
  toggle: (v) => set((s) => ({ open: v ?? !s.open })),
  total: () => get().items.reduce((sum, i) => sum + i.item.price * i.quantity, 0),
  count: () => get().items.reduce((s, i) => s + i.quantity, 0)
}));
export {
  useCart as u
};
