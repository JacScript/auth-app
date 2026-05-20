import { apiClient, clearTokens } from './client'
import type { AuthResponse, UserInfo } from '@/types'

export interface LoginPayload {
  email: string
  password: string
}

export interface RegisterPayload {
  firstName: string
  lastName: string
  email: string
  password: string
}

export const authApi = {
  login: async (payload: LoginPayload): Promise<AuthResponse> => {
    const { data } = await apiClient.post<AuthResponse>('/auth/login', payload)
    localStorage.setItem('accessToken', data.accessToken)
    localStorage.setItem('refreshToken', data.refreshToken)
    return data
  },

  register: async (payload: RegisterPayload): Promise<AuthResponse> => {
    const { data } = await apiClient.post<AuthResponse>('/auth/register', payload)
    localStorage.setItem('accessToken', data.accessToken)
    localStorage.setItem('refreshToken', data.refreshToken)
    return data
  },

  logout: async (): Promise<void> => {
    try {
      await apiClient.post('/auth/logout')
    } finally {
      clearTokens()
    }
  },

  me: async (): Promise<UserInfo> => {
    const { data } = await apiClient.get<UserInfo>('/auth/me')
    return data
  },
}

export const adminApi = {
  getDashboard: async () => {
    const { data } = await apiClient.get('/admin/dashboard')
    return data
  },
  getUsers: async (): Promise<UserInfo[]> => {
    const { data } = await apiClient.get<UserInfo[]>('/admin/users')
    return data
  },
}
