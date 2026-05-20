# Nexus Auth — Full-Stack Auth System

React + TypeScript + TanStack / Spring Boot + PostgreSQL

---

## Stack

| Layer     | Tech                                                              |
|-----------|-------------------------------------------------------------------|
| Frontend  | React 18, TypeScript, Vite                                        |
| Routing   | TanStack Router v1 (type-safe, file-based, with route guards)     |
| Server state | TanStack Query v5 (caching, invalidation, optimistic updates)  |
| Forms     | TanStack Form v0.24 (type-safe, field-level validation)           |
| HTTP      | Axios (JWT interceptor + transparent token refresh)               |
| Backend   | Spring Boot 3.2, Spring Security, JWT (jjwt 0.12)                 |
| Database  | PostgreSQL 15+, Flyway migrations                                 |
| Auth      | Stateless JWT (access 24h) + refresh token (7d, DB-persisted)     |

---

## Prerequisites

- Java 21+
- Maven 3.9+
- Node 20+
- PostgreSQL 15+

---

## 1. Database

```sql
CREATE DATABASE nexus_auth;
```

Flyway runs automatically on startup — no manual SQL needed.

The migration seeds a default admin:
- Email: `admin@nexus.dev`
- Password: `admin123`

---

## 2. Backend

```bash
cd backend

# Override DB credentials if needed
export DB_USERNAME=postgres
export DB_PASSWORD=postgres

# Generate a strong JWT secret (base64-encoded 256-bit key)
export JWT_SECRET=404E635266556A586E3272357538782F413F4428472B4B6250645367566B5970

mvn spring-boot:run
```

Backend runs on `http://localhost:8080`.

### Key endpoints

| Method | Path                        | Auth required | Role    |
|--------|-----------------------------|---------------|---------|
| POST   | `/api/v1/auth/register`     | No            | —       |
| POST   | `/api/v1/auth/login`        | No            | —       |
| POST   | `/api/v1/auth/refresh`      | No            | —       |
| POST   | `/api/v1/auth/logout`       | Yes           | Any     |
| GET    | `/api/v1/auth/me`           | Yes           | Any     |
| GET    | `/api/v1/admin/dashboard`   | Yes           | ADMIN   |
| GET    | `/api/v1/admin/users`       | Yes           | ADMIN   |

---

## 3. Frontend

```bash
cd frontend
npm install
npm run dev
```

Frontend runs on `http://localhost:5173`. Vite proxies `/api` → `localhost:8080`.

---

## Architecture decisions

### Route guards (TanStack Router `beforeLoad`)
Three layers of protection:
1. `/login` and `/register` redirect authenticated users to their dashboard.
2. The `protected` parent route redirects unauthenticated users to `/login`.
3. The `admin` child route redirects non-admins to `/user/dashboard`.

### Token refresh
Axios response interceptor catches 401s, queues concurrent requests, silently
refreshes using the stored refresh token, replays the original request. If refresh
fails, clears tokens and redirects to `/login`.

### `RoleGuard` component
Wraps TanStack Query's `useMe` to conditionally render UI based on role — used for
component-level visibility (buttons, panels, banners) independent of route guards.

### TanStack Form
Each form field owns its own validation state. `form.Subscribe` renders the submit
button reactively without re-rendering the whole form. No third-party schema library
needed for this scope; add `zod` adapters if validation complexity grows.

---

## Production checklist

- [ ] Rotate `JWT_SECRET` to a cryptographically generated value
- [ ] Set `DB_PASSWORD` via secrets manager, not env var
- [ ] Enable HTTPS; set `Secure` and `SameSite` on cookies if switching to httpOnly
- [ ] Add rate limiting (Spring's `bucket4j` or an API gateway)
- [ ] Set CORS `allowedOrigins` to your actual production domain
- [ ] Add `@PreAuthorize` annotations to service methods (defense in depth)
- [ ] Configure Flyway baseline for existing DB before running against production
