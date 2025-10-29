import { create } from 'zustand';

export type SettingsSection = 'profile' | 'addresses' | 'orders' | 'favorites' | 'logout';

interface SettingsStore {
  isOpen: boolean;
  activeSection: SettingsSection;
  openSettings: (section?: SettingsSection) => void;
  closeSettings: () => void;
  setActiveSection: (section: SettingsSection) => void;
}

export const useSettingsStore = create<SettingsStore>((set) => ({
  isOpen: false,
  activeSection: 'profile',

  openSettings: (section = 'profile') =>
    set({ isOpen: true, activeSection: section }),

  closeSettings: () => set({ isOpen: false }),

  setActiveSection: (section) => set({ activeSection: section }),
}));
