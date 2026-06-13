import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { authAPI } from '../services/api'

const useAuthStore = create(
  persist(
    (set, get) => ({
      user: null,
      token: null,
      isAuthenticated: false,
      isLoading: false,
      error: null,
      login: async (credentials) => {
        set({ isLoading: true, error: null })
        try {
          const response = await authAPI.login(credentials)
          const { access_token, user } = response.data
          localStorage.setItem('arogya_token', access_token)
          set({ user, token: access_token, isAuthenticated: true, isLoading: false })
          return { success: true, user }
        } catch (error) {
          const msg = error.response?.data?.detail || 'Login failed'
          set({ isLoading: false, error: msg })
          return { success: false, error: msg }
        }
      },
      register: async (userData) => {
        set({ isLoading: true, error: null })
        try {
          const response = await authAPI.register(userData)
          set({ isLoading: false })
          return { success: true, data: response.data }
        } catch (error) {
          const msg = error.response?.data?.detail || 'Registration failed'
          set({ isLoading: false, error: msg })
          return { success: false, error: msg }
        }
      },
      logout: () => {
        localStorage.removeItem('arogya_token')
        set({ user: null, token: null, isAuthenticated: false })
      },
      updateUser: (userData) => set({ user: { ...get().user, ...userData } }),
      fetchMe: async () => {
        try {
          const response = await authAPI.getMe()
          set({ user: response.data, isAuthenticated: true })
        } catch { 
          localStorage.removeItem('arogya_token')
          set({ user: null, isAuthenticated: false, token: null })
        }
      }
    }),
    { name: 'arogya-auth', partialize: (s) => ({ token: s.token, user: s.user, isAuthenticated: s.isAuthenticated }) }
  )
)
export default useAuthStore
