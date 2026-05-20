import { useQuery } from '@tanstack/react-query'
import { adminApi } from '@/api/auth'
import { useMe } from '@/hooks/useAuth'
import { RoleGuard } from '@/components/auth/RoleGuard'
import { DashboardLayout } from '@/components/layout/DashboardLayout'
import styles from './AdminDashboard.module.css'

export function AdminDashboard() {
  const { data: user } = useMe()

  const { data: stats } = useQuery({
    queryKey: ['admin', 'dashboard'],
    queryFn: adminApi.getDashboard,
  })

  const { data: users = [] } = useQuery({
    queryKey: ['admin', 'users'],
    queryFn: adminApi.getUsers,
  })

  return (
    <DashboardLayout>
      <div className={styles.hero}>
        <h2 className={styles.hello}>
          Hello, <em>{user?.firstName}</em>.
        </h2>
        <p className={styles.helloSub}>Here's what's happening across the platform today.</p>
      </div>

      <div className={styles.statsGrid}>
        <StatCard label="Total users"     value={stats?.totalUsers  ?? '—'} color="orange" delta="↑ 12% this month" up />
        <StatCard label="Active sessions" value={stats?.activeSessions ?? '—'} color="green"  delta="↑ 4 from yesterday" up />
        <StatCard label="API requests"    value={stats ? `${(stats.apiRequests / 1000).toFixed(1)}k` : '—'} color="blue" delta="↓ 3% vs last week" />
        <StatCard label="Error rate"      value={stats ? `${stats.errorRate}%` : '—'} color="purple" delta="↓ 0.1% improved" up />
      </div>

      {/* Component-level: only admins see the users table (redundant here since route is admin-only, but demonstrates the pattern) */}
      <RoleGuard allowedRoles={['ADMIN']}>
        <section className={styles.section}>
          <p className={styles.sectionTitle}>All users</p>
          <div className={styles.panel}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Role</th>
                </tr>
              </thead>
              <tbody>
                {users.map((u) => (
                  <tr key={u.id}>
                    <td>{u.firstName} {u.lastName}</td>
                    <td className={styles.muted}>{u.email}</td>
                    <td>
                      <span className={`${styles.badge} ${u.role === 'ADMIN' ? styles.adminBadge : styles.userBadge}`}>
                        {u.role}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </RoleGuard>
    </DashboardLayout>
  )
}

function StatCard({
  label, value, color, delta, up,
}: {
  label: string; value: string | number; color: string; delta?: string; up?: boolean
}) {
  return (
    <div className={`${styles.statCard} ${styles[color]}`}>
      <div className={styles.statLabel}>{label}</div>
      <div className={styles.statValue}>{value}</div>
      {delta && <div className={`${styles.statDelta} ${up ? styles.up : ''}`}>{delta}</div>}
    </div>
  )
}
