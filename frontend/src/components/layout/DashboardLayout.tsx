import { type ReactNode } from 'react'
import { Link } from '@tanstack/react-router'
import { useMe, useLogout } from '@/hooks/useAuth'
import styles from './DashboardLayout.module.css'

interface Props { children: ReactNode }

export function DashboardLayout({ children }: Props) {
  const { data: user } = useMe()
  const logout = useLogout()

  const isAdmin = user?.role === 'ADMIN'

  return (
    <div className={styles.root}>
      <nav className={styles.nav}>
        <div className={styles.navBrand}>
          <div className={`${styles.brandIcon} ${isAdmin ? styles.adminIcon : ''}`}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
              <path d="M12 2L2 7l10 5 10-5-10-5z"/>
              <path d="M2 17l10 5 10-5"/>
              <path d="M2 12l10 5 10-5"/>
            </svg>
          </div>
          <span className={styles.brandName}>Nexus</span>
        </div>

        <div className={styles.navLinks}>
          {isAdmin ? (
            <>
              <Link to="/admin/dashboard" activeProps={{ className: styles.activeLink }} className={styles.navLink}>
                Dashboard
              </Link>
              <Link to="/admin/dashboard" className={styles.navLink}>Users</Link>
            </>
          ) : (
            <>
              <Link to="/user/dashboard" activeProps={{ className: styles.activeLink }} className={styles.navLink}>
                Dashboard
              </Link>
              <Link to="/user/dashboard" className={styles.navLink}>Projects</Link>
            </>
          )}
        </div>

        <div className={styles.navRight}>
          <span className={`${styles.roleBadge} ${isAdmin ? styles.adminBadge : styles.userBadge}`}>
            {user?.role}
          </span>
          <span className={styles.navUser}>{user?.firstName} {user?.lastName}</span>
          <button
            className={styles.logoutBtn}
            onClick={() => logout.mutate()}
            disabled={logout.isPending}
          >
            {logout.isPending ? 'Signing out…' : 'Sign out'}
          </button>
        </div>
      </nav>

      <main className={styles.main}>
        {children}
      </main>
    </div>
  )
}
