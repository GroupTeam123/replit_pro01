import { create } from 'zustand';

export type UserRole = 'super_admin' | 'dept_head' | 'viewer';

interface AuthState {
  role: UserRole;
  department: string | null;
  setRole: (role: UserRole) => void;
  setDepartment: (dept: string | null) => void;
}

export const useAuth = create<AuthState>((set) => ({
  role: 'super_admin', // Default mock role
  department: null,
  setRole: (role) => set({ role }),
  setDepartment: (department) => set({ department }),
}));
