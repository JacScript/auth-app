import type { ReactNode } from 'react'
import { useMe } from '@/hooks/useAuth'
import type { Role } from '@/types'

interface Props {
  allowedRoles: Role[]
  children: ReactNode
  fallback?: ReactNode
}

/**
 * Conditionally renders children based on the current user's role.
 * Use this for component-level visibility (buttons, sections, panels).
 * Route-level protection lives in the router's beforeLoad guards.
 */
export function RoleGuard({ allowedRoles, children, fallback = null }: Props) {
  const { data: user } = useMe()

  if (!user || !allowedRoles.includes(user.role)) {
    return <>{fallback}</>
  }

  return <>{children}</>
}
