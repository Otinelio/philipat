import { c as create, p as persist } from "../_libs/zustand.mjs";
const useOrders = create()(
  persist(
    (set) => ({
      orders: [],
      addOrder: (o) => set((s) => ({ orders: [o, ...s.orders] })),
      updateStatus: (id, status) => set((s) => ({
        orders: s.orders.map((o) => o.id === id ? { ...o, status } : o)
      })),
      clearAll: () => set({ orders: [] })
    }),
    { name: "philipat_orders" }
  )
);
export {
  useOrders as u
};
