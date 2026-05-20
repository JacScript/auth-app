import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useNavigate } from '@tanstack/react-router'
import { authApi, type LoginPayload, type RegisterPayload } from '@/api/auth'
import type { UserInfo } from '@/types'

export const AUTH_QUERY_KEY = ['auth', 'me'] as const

export function useMe() {
  return useQuery<UserInfo>({
    queryKey: AUTH_QUERY_KEY,
    queryFn: authApi.me,
    // Only fetch if we have a token — avoids noisy 401s on initial load
    enabled: !!localStorage.getItem('accessToken'),
    retry: false,
    staleTime: 5 * 60 * 1000,
  })
}

export function useLogin() {
  const queryClient = useQueryClient()
  const navigate = useNavigate()

  return useMutation({
    mutationFn: (payload: LoginPayload) => authApi.login(payload),
    onSuccess: (data) => {
      queryClient.setQueryData(AUTH_QUERY_KEY, data.user)
      const dest = data.user.role === 'ADMIN' ? '/admin/dashboard' : '/user/dashboard'
      navigate({ to: dest })
    },
  })
}

export function useRegister() {
  const queryClient = useQueryClient()
  const navigate = useNavigate()

  return useMutation({
    mutationFn: (payload: RegisterPayload) => authApi.register(payload),
    onSuccess: (data) => {
      queryClient.setQueryData(AUTH_QUERY_KEY, data.user)
      navigate({ to: '/user/dashboard' })
    },
  })
}

export function useLogout() {
  const queryClient = useQueryClient()
  const navigate = useNavigate()

  return useMutation({
    mutationFn: authApi.logout,
    onSettled: () => {
      queryClient.removeQueries({ queryKey: AUTH_QUERY_KEY })
      navigate({ to: '/login' })
    },
  })
}
