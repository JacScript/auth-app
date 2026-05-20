import { createRouter, createRoute, createRootRoute, redirect } from '@tanstack/react-router'
import { queryClient } from '@/lib/queryClient'
import { authApi } from '@/api/auth'
import { AUTH_QUERY_KEY } from '@/hooks/useAuth'
import type { UserInfo } from '@/types'

import { RootLayout }        from '@/components/layout/RootLayout'
import { LoginPage }         from '@/pages/LoginPage'
import { RegisterPage }      from '@/pages/RegisterPage'
import { AdminDashboard }    from '@/pages/admin/AdminDashboard'
import { UserDashboard }     from '@/pages/user/UserDashboard'
import { NotFoundPage }      from '@/pages/NotFoundPage'

// Helper: fetch or reuse cached user
async function getUser(): Promise<UserInfo | null> {
  if (!localStorage.getItem('accessToken')) return null
  try {
    return await queryClient.ensureQueryData({
      queryKey: AUTH_QUERY_KEY,
      queryFn: authApi.me,
    })
  } catch {
    return null
  }
}

// ─── Routes ───────────────────────────────────────────────────────────────────

const rootRoute = createRootRoute({ component: RootLayout })

const loginRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/login',
  beforeLoad: async () => {
    const user = await getUser()
    if (user) {
      throw redirect({ to: user.role === 'ADMIN' ? '/admin/dashboard' : '/user/dashboard' })
    }
  },
  component: LoginPage,
})

const registerRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/register',
  beforeLoad: async () => {
    const user = await getUser()
    if (user) {
      throw redirect({ to: user.role === 'ADMIN' ? '/admin/dashboard' : '/user/dashboard' })
    }
  },
  component: RegisterPage,
})

// Protected parent — any authenticated user
const protectedRoute = createRoute({
  getParentRoute: () => rootRoute,
  id: 'protected',
  beforeLoad: async () => {
    const user = await getUser()
    if (!user) throw redirect({ to: '/login' })
  },
})

// Admin-only
const adminRoute = createRoute({
  getParentRoute: () => protectedRoute,
  path: '/admin',
  beforeLoad: async () => {
    const user = await getUser()
    if (user?.role !== 'ADMIN') throw redirect({ to: '/user/dashboard' })
  },
})

const adminDashboardRoute = createRoute({
  getParentRoute: () => adminRoute,
  path: '/dashboard',
  component: AdminDashboard,
})

// User
const userRoute = createRoute({
  getParentRoute: () => protectedRoute,
  path: '/user',
})

const userDashboardRoute = createRoute({
  getParentRoute: () => userRoute,
  path: '/dashboard',
  component: UserDashboard,
})

// Index redirect
const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  beforeLoad: async () => {
    const user = await getUser()
    throw redirect({
      to: user
        ? user.role === 'ADMIN' ? '/admin/dashboard' : '/user/dashboard'
        : '/login',
    })
  },
})

const notFoundRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '*',
  component: NotFoundPage,
})

// ─── Router ───────────────────────────────────────────────────────────────────

const routeTree = rootRoute.addChildren([
  indexRoute,
  loginRoute,
  registerRoute,
  protectedRoute.addChildren([
    adminRoute.addChildren([adminDashboardRoute]),
    userRoute.addChildren([userDashboardRoute]),
  ]),
  notFoundRoute,
])

export const router = createRouter({
  routeTree,
  context: {},
  defaultPreload: 'intent',
})

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router
  }
}
