import { create } from 'zustand'

const useAppStore = create((set) => ({
  language: 'en',
  setLanguage: (lang) => set({ language: lang }),
  sidebarCollapsed: false,
  toggleSidebar: () => set((state) => ({ sidebarCollapsed: !state.sidebarCollapsed })),
  emergencyAlert: null,
  setEmergencyAlert: (alert) => set({ emergencyAlert: alert }),
  clearEmergencyAlert: () => set({ emergencyAlert: null }),
  activeReminders: [],
  setActiveReminders: (reminders) => set({ activeReminders: reminders }),
}))

export default useAppStore
