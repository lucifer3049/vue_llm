import { defineStore } from 'pinia'
import * as authApi from '@/api/auth'
import { clearToken, getToken, setToken } from '@/api/client'
import type { User } from '@/api/types'

interface AuthState {
  token: string | null
  user: User | null
}

export const useAuthStore = defineStore('auth', {
  state: (): AuthState => ({
    token: getToken(),
    user: null,
  }),
  getters: {
    isAuthenticated: (s) => !!s.token,
    isAdmin: (s) => s.user?.role === 'admin' || s.user?.role === 'super_admin',
    isSuperAdmin: (s) => s.user?.role === 'super_admin',
  },
  actions: {
    async login(username: string, password: string) {
      const { access_token } = await authApi.login(username, password)
      setToken(access_token)
      this.token = access_token
      await this.loadMe()
    },
    async loadMe() {
      this.user = await authApi.me()
    },
    async logout() {
      try {
        await authApi.logout()
      } catch {
        /* stateless JWT: client-side disposal is what matters */
      }
      this.reset()
    },
    async changePassword(current: string, next: string) {
      await authApi.changePassword(current, next)
    },
    /** Local-only teardown (also used by the 401 handler). */
    reset() {
      clearToken()
      this.token = null
      this.user = null
    },
  },
})
