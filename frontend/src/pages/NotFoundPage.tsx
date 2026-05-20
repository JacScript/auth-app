import { Link } from '@tanstack/react-router'
import styles from './NotFoundPage.module.css'

export function NotFoundPage() {
  return (
    <div className={styles.page}>
      <p className={styles.code}>404</p>
      <h1 className={styles.title}>Page not found.</h1>
      <p className={styles.sub}>The route you're looking for doesn't exist.</p>
      <Link to="/" className={styles.link}>← Back to home</Link>
    </div>
  )
}
