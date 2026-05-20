import { useMe } from '@/hooks/useAuth'
import { DashboardLayout } from '@/components/layout/DashboardLayout'
import { RoleGuard } from '@/components/auth/RoleGuard'
import styles from './UserDashboard.module.css'

export function UserDashboard() {
  const { data: user } = useMe()

  const initials = user
    ? (user.firstName[0] + user.lastName[0]).toUpperCase()
    : '?'

  return (
    <DashboardLayout>
      <div className={styles.profileCard}>
        <div className={styles.avatar}>{initials}</div>
        <div>
          <div className={styles.profileName}>{user?.firstName} {user?.lastName}</div>
          <div className={styles.profileMeta}>{user?.email} · Member since today</div>
        </div>
      </div>

      <div className={styles.hero}>
        <h2 className={styles.hello}>
          Your workspace, <em>{user?.firstName}</em>.
        </h2>
        <p className={styles.helloSub}>Everything you need, right here.</p>
      </div>

      <div className={styles.statsGrid}>
        <div className={`${styles.statCard} ${styles.green}`}>
          <div className={styles.statLabel}>Projects</div>
          <div className={styles.statValue}>7</div>
          <div className={`${styles.statDelta} ${styles.up}`}>2 active</div>
        </div>
        <div className={`${styles.statCard} ${styles.blue}`}>
          <div className={styles.statLabel}>Tasks done</div>
          <div className={styles.statValue}>34</div>
          <div className={`${styles.statDelta} ${styles.up}`}>↑ 5 this week</div>
        </div>
        <div className={`${styles.statCard} ${styles.purple}`}>
          <div className={styles.statLabel}>API calls</div>
          <div className={styles.statValue}>1.2k</div>
          <div className={styles.statDelta}>of 5k limit</div>
        </div>
      </div>

      <div className={styles.contentGrid}>
        <div className={styles.panel}>
          <div className={styles.panelTitle}>Account info</div>
          <div className={styles.row}><span className={styles.muted}>Plan</span><span>Free tier</span></div>
          <div className={styles.row}>
            <span className={styles.muted}>Role</span>
            <span className={styles.badge}>{user?.role}</span>
          </div>
          <div className={styles.row}><span className={styles.muted}>Status</span><span className={styles.active}>● Active</span></div>
          <div className={styles.row}><span className={styles.muted}>2FA</span><span className={styles.muted}>Not enabled</span></div>
        </div>

        <div className={styles.panel}>
          <div className={styles.panelTitle}>Recent activity</div>
          <ActivityItem dot="green" text="Logged in successfully" time="Just now" />
          <ActivityItem dot="blue"  text="Project Alpha updated" time="Yesterday" />
          <ActivityItem dot="green" text="API key generated"     time="3 days ago" />
        </div>
      </div>

      {/* Only visible to admin — demonstrates component-level guard even on user route */}
      <RoleGuard allowedRoles={['ADMIN']} fallback={null}>
        <div className={styles.adminOnlyBanner}>
          <span>🔒 Admin panel shortcut — visible only to admins</span>
        </div>
      </RoleGuard>
    </DashboardLayout>
  )
}

function ActivityItem({ dot, text, time }: { dot: string; text: string; time: string }) {
  return (
    <div className={styles.activityItem}>
      <div className={`${styles.activityDot} ${styles[dot]}`} />
      <div>
        <div className={styles.activityText}>{text}</div>
        <div className={styles.activityTime}>{time}</div>
      </div>
    </div>
  )
}
