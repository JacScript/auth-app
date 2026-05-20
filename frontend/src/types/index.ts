export type Role = 'ADMIN' | 'USER'

export interface UserInfo {
  id: string
  email: string
  firstName: string
  lastName: string
  role: Role
}

export interface AuthResponse {
  accessToken: string
  refreshToken: string
  user: UserInfo
}

export interface ApiError {
  title: string
  detail: string
  status: number
  errors?: Record<string, string>
}
