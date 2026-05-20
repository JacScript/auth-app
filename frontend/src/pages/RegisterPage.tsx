import { useForm } from '@tanstack/react-form'
import { Link } from '@tanstack/react-router'
import { useRegister } from '@/hooks/useAuth'
import styles from './AuthPage.module.css'

export function RegisterPage() {
  const register = useRegister()

  const form = useForm({
    defaultValues: { firstName: '', lastName: '', email: '', password: '' },
    onSubmit: async ({ value }) => {
      await register.mutateAsync(value)
    },
  })

  const apiError = register.error as { response?: { data?: { detail?: string } } } | null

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

        <h1 className={styles.title}>Create account.</h1>
        <p className={styles.subtitle}>You'll be assigned the User role by default.</p>

        {apiError && (
          <div className={styles.errorBox}>
            {apiError.response?.data?.detail ?? 'Something went wrong. Try again.'}
          </div>
        )}

        <form
          onSubmit={(e) => { e.preventDefault(); form.handleSubmit() }}
          className={styles.form}
        >
          <div className={styles.row}>
            <form.Field
              name="firstName"
              validators={{ onChange: ({ value }) => value.length < 2 ? 'Too short' : undefined }}
            >
              {(field) => (
                <div className={styles.field}>
                  <label className={styles.label}>First name</label>
                  <input
                    type="text"
                    className={styles.input}
                    placeholder="Jane"
                    value={field.state.value}
                    onChange={(e) => field.handleChange(e.target.value)}
                    onBlur={field.handleBlur}
                  />
                  {field.state.meta.errors.length > 0 && (
                    <span className={styles.fieldError}>{field.state.meta.errors[0]}</span>
                  )}
                </div>
              )}
            </form.Field>

            <form.Field
              name="lastName"
              validators={{ onChange: ({ value }) => value.length < 2 ? 'Too short' : undefined }}
            >
              {(field) => (
                <div className={styles.field}>
                  <label className={styles.label}>Last name</label>
                  <input
                    type="text"
                    className={styles.input}
                    placeholder="Smith"
                    value={field.state.value}
                    onChange={(e) => field.handleChange(e.target.value)}
                    onBlur={field.handleBlur}
                  />
                  {field.state.meta.errors.length > 0 && (
                    <span className={styles.fieldError}>{field.state.meta.errors[0]}</span>
                  )}
                </div>
              )}
            </form.Field>
          </div>

          <form.Field
            name="email"
            validators={{
              onChange: ({ value }) => {
                if (!value) return 'Email is required'
                if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return 'Invalid email'
                return undefined
              },
            }}
          >
            {(field) => (
              <div className={styles.field}>
                <label className={styles.label}>Email</label>
                <input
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
            validators={{
              onChange: ({ value }) =>
                value.length < 8 ? 'Must be at least 8 characters' : undefined,
            }}
          >
            {(field) => (
              <div className={styles.field}>
                <label className={styles.label}>Password</label>
                <input
                  type="password"
                  className={styles.input}
                  placeholder="Min. 8 characters"
                  value={field.state.value}
                  onChange={(e) => field.handleChange(e.target.value)}
                  onBlur={field.handleBlur}
                  autoComplete="new-password"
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
                {isSubmitting ? 'Creating account…' : 'Create account'}
              </button>
            )}
          </form.Subscribe>
        </form>

        <div className={styles.divider}><span>or</span></div>

        <p className={styles.switchLink}>
          Already have an account? <Link to="/login" className={styles.link}>Sign in</Link>
        </p>
      </div>
    </div>
  )
}
