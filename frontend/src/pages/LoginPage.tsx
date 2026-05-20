import { useForm } from '@tanstack/react-form'
import { Link } from '@tanstack/react-router'
import { useLogin } from '@/hooks/useAuth'
import styles from './AuthPage.module.css'

export function LoginPage() {
  const login = useLogin()

  const form = useForm({
    defaultValues: { email: '', password: '' },
    onSubmit: async ({ value }) => {
      await login.mutateAsync(value)
    },
  })

  const apiError = login.error as { response?: { data?: { detail?: string } } } | null

  return (
    <div className={styles.page}>
      <div className={styles.bgGrid} />
      <div className={`${styles.glow} ${styles.glowGreen}`} />
      <div className={`${styles.glow} ${styles.glowBlue}`} />

      <div className={styles.card}>
        <div className={styles.brand}>
          <div className={styles.brandIcon}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
              <path d="M12 2L2 7l10 5 10-5-10-5z"/>
              <path d="M2 17l10 5 10-5"/>
              <path d="M2 12l10 5 10-5"/>
            </svg>
          </div>
          <span className={styles.brandName}>Nexus / Auth</span>
        </div>

        <h1 className={styles.title}>Welcome back.</h1>
        <p className={styles.subtitle}>Sign in to continue to your dashboard.</p>

        {apiError && (
          <div className={styles.errorBox}>
            {apiError.response?.data?.detail ?? 'Something went wrong. Try again.'}
          </div>
        )}

        <form
          onSubmit={(e) => { e.preventDefault(); form.handleSubmit() }}
          className={styles.form}
        >
          <form.Field
            name="email"
            validators={{ onChange: ({ value }) => !value ? 'Email is required' : undefined }}
          >
            {(field) => (
              <div className={styles.field}>
                <label className={styles.label} htmlFor="email">Email</label>
                <input
                  id="email"
                  type="email"
                  className={styles.input}
                  placeholder="you@example.com"
                  value={field.state.value}
                  onChange={(e) => field.handleChange(e.target.value)}
                  onBlur={field.handleBlur}
                  autoComplete="email"
                />
                {field.state.meta.errors.length > 0 && (
                  <span className={styles.fieldError}>{field.state.meta.errors[0]}</span>
                )}
              </div>
            )}
          </form.Field>

          <form.Field
            name="password"
            validators={{ onChange: ({ value }) => !value ? 'Password is required' : undefined }}
          >
            {(field) => (
              <div className={styles.field}>
                <label className={styles.label} htmlFor="password">Password</label>
                <input
                  id="password"
                  type="password"
                  className={styles.input}
                  placeholder="••••••••"
                  value={field.state.value}
                  onChange={(e) => field.handleChange(e.target.value)}
                  onBlur={field.handleBlur}
                  autoComplete="current-password"
                />
                {field.state.meta.errors.length > 0 && (
                  <span className={styles.fieldError}>{field.state.meta.errors[0]}</span>
                )}
              </div>
            )}
          </form.Field>

          <form.Subscribe selector={(s) => s.isSubmitting}>
            {(isSubmitting) => (
              <button type="submit" className={styles.submitBtn} disabled={isSubmitting}>
                {isSubmitting ? 'Signing in…' : 'Sign in'}
              </button>
            )}
          </form.Subscribe>
        </form>

        <div className={styles.divider}><span>or</span></div>

        <p className={styles.switchLink}>
          No account? <Link to="/register" className={styles.link}>Create one</Link>
        </p>
      </div>
    </div>
  )
}
