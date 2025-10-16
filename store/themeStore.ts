import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

interface ThemeState {
  theme: "light" | "dark";
  setTheme: (theme: "light" | "dark") => void;
  fullSidebar: boolean;
  toggleSidebar: () => void;
}

export const useThemeStore = create<ThemeState>()(
  persist(
    (set) => ({
      theme: "light",
      fullSidebar: true,
      setTheme: (theme) => set({ theme }),
      toggleSidebar: () =>
        set((state) => ({ fullSidebar: !state.fullSidebar })),
    }),
    {
      name: "elibrary-theme-storage",
      storage: createJSONStorage(() => localStorage),
    }
  )
);
