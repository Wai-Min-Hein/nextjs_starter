import Cookies from "js-cookie";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";


interface AdminInterface {
  _id:string
  role: {
    _id:string
  }
}

export interface PermissionsInterface {
  _id:string
}

interface AuthState {
  admin: AdminInterface | null;
  permissions: PermissionsInterface | null;
  login: (adminData: { admin: AdminInterface }) => void;
  setPermissions: (permissions: PermissionsInterface) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      admin: null,
      permissions: null,
      login: (adminData) => set({ admin: adminData.admin }),
      logout: () => {
        Cookies.remove("token");
        set({ admin: null, permissions: null });
      },
      setPermissions: (permissions) => set({ permissions }),
    }),
    {
      name: "auth-storage",
      storage: createJSONStorage(() => localStorage),
    }
  )
);
