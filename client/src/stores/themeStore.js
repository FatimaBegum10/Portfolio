import { create } from 'zustand';

export const useThemeStore = create((set) => ({
  theme: typeof window !== 'undefined' ? localStorage.getItem('portfolio-theme') || 'dark' : 'dark',
  accent: 'blue',
  setTheme: (theme) => set({ theme }),
  setAccent: (accent) => set({ accent })
}));
