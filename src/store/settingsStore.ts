import { create } from "zustand";
import { persist } from "zustand/middleware";
import { DEFAULT_PINS, RESTAURANT } from "@/constants/config";

interface SettingsState {
  receptionPin: string;
  adminPin: string;
  info: typeof RESTAURANT;
  setReceptionPin: (p: string) => void;
  setAdminPin: (p: string) => void;
  setInfo: (i: Partial<typeof RESTAURANT>) => void;
}

export const useSettings = create<SettingsState>()(
  persist(
    (set) => ({
      receptionPin: DEFAULT_PINS.reception,
      adminPin: DEFAULT_PINS.admin,
      info: RESTAURANT,
      setReceptionPin: (p) => set({ receptionPin: p }),
      setAdminPin: (p) => set({ adminPin: p }),
      setInfo: (i) => set((s) => ({ info: { ...s.info, ...i } })),
    }),
    { name: "philipat_settings" },
  ),
);
