import { request } from './client'
import type { TokenOut, User } from './types'

export function login(username: string, password: string) {
  return request<TokenOut>('/auth/login', {
    method: 'POST',
    body: { username, password },
    auth: false,
  })
}

export function me() {
  return request<User>('/auth/me')
}

export function logout() {
  return request<{ message: string }>('/auth/logout', { method: 'POST' })
}

export function changePassword(current_password: string, new_password: string) {
  return request<{ message: string }>('/auth/change-password', {
    method: 'POST',
    body: { current_password, new_password },
  })
}
