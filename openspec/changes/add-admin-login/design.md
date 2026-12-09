# Design

## Context

See `proposal.md` — Why. The app already has an App Router layout, a public feedback page, and a Drizzle data layer, but no auth or admin routes. Next.js 16 is installed; its `middleware` convention is deprecated in favor of `proxy`, and `cookies()` from `next/headers` is async. No test tooling or visual design has been agreed, so verification stays at type-check/lint/build plus manual checks and the UI stays plain Tailwind.

Per the agreed scope and the answered questions: there is one admin password from env (`ADMIN_PASSWORD`, plaintext, timing-safe comparison), a 7-day signed session cookie, and a minimal protected `/admin` placeholder with logout.

## Goals / Non-Goals

**Goals:**

- Password login that establishes a signed, `httpOnly`, expiring session cookie.
- A protected `/admin` placeholder that proves the session gate works and will be replaced by the inbox.
- Logout that clears the session.
- Small, reusable server-side session helpers that later admin features can call.

**Non-Goals:**

- Admin inbox, detail, status, notes, or delete (later changes).
- Multiple admins, roles, password reset, "remember me", or visitor accounts.
- Login rate limiting, lockout, or CAPTCHA (rate limiting is out of scope).
- Database tables for users or sessions.
- Visual design beyond functional Tailwind consistent with the existing page.

## Decisions

### Route structure

- `proxy.ts` — request-level gate that verifies the session cookie and redirects `/admin` requests for missing, invalid, or expired sessions to `/admin/login` (and authenticated visits to `/admin/login` back to `/admin`).
- `app/admin/login/page.tsx` — public login form at `/admin/login`.
- `app/admin/(protected)/layout.tsx` — server layout that also verifies the session and redirects to `/admin/login` when invalid.
- `app/admin/(protected)/page.tsx` — minimal `/admin` placeholder ("signed in" + logout), replaced by the inbox later.

Both the login page and the protected layout export `instant = false`: they read cookies on every request, so they are intentionally dynamic and must be allowed to block rather than fail the Cache Components prerender check.

Rationale: a route group lets the protected layout guard `/admin` and every future admin route while leaving `/admin/login` outside the guard. A layout-only check is not sufficient here: with Cache Components enabled, a redirect thrown while the layout streams is a client-side redirect, so the static shell and child page content (the placeholder) can already be included in the response for an unauthenticated request. Therefore `proxy.ts` performs the authoritative redirect before any admin rendering, and the layout's `requireAdmin()` remains as defense-in-depth and as the check future admin data access reuses. Proxy defaults to the Node.js runtime in Next.js 16, so it can verify the same HMAC token with the shared token module. Alternative considered: layout-only protection — rejected because it leaks placeholder content under PPR streaming.

### Password verification

Read `ADMIN_PASSWORD` from the environment at request time. On submit, trim nothing from the password (passwords are exact), reject an empty value with a validation message, and otherwise compare using SHA-256 digests inside `crypto.timingSafeEqual` to avoid a length/timing side channel. On mismatch, return a single generic error ("Incorrect password.") with no session. Rationale: matches the agreed single-password model and avoids hash-storage deps. Alternative considered: a scrypt/bcrypt hash in env — rejected per the answered question and to avoid new dependencies.

### Session cookie

Use a stateless signed cookie. Value = `base64url(payload).base64url(HMAC-SHA256(payload, ADMIN_SESSION_SECRET))`, where payload contains the issue time and expiry. Verification recomputes the HMAC (constant-time compare), parses the payload, and rejects it when malformed, mismatched, or expired. Cookie options: `httpOnly: true`, `sameSite: "lax"`, `path: "/"`, `secure` in production, `maxAge` 7 days. Rationale: no session table or shared state, sufficient for one admin, and tamper-evident. Alternative considered: storing a random session id in the DB — rejected as unnecessary schema for one admin.

### Session helpers

Add a server-only module (e.g. `lib/auth/session.ts`) exposing:

- `createSession()` — builds and sets the cookie.
- `getSession()` — reads and verifies the cookie, returning authenticated or `null`.
- `destroySession()` — deletes the cookie.
- `requireAdmin()` — redirects to `/admin/login` when `getSession()` is `null`, otherwise returns.

`proxy.ts` uses `verifySessionToken` for its request-level gate; the protected layout and future admin data access call `requireAdmin()`, and the login page calls `getSession()` as a second bounce for already-authenticated users. Missing config (`ADMIN_PASSWORD` or `ADMIN_SESSION_SECRET`) fails loudly at request time rather than silently allowing or denying access.

### Login and logout actions

Implement Server Actions (e.g. `app/admin/login/actions.ts`) used with `useActionState`:

- `login(prevState, formData)`: validate, verify password, `createSession()`, then `redirect("/admin")`; on failure return `{ error }` for the client form to show.
- `logout()`: `destroySession()`, then `redirect("/admin/login")`.

Rationale: Server Actions keep secrets and cookie writes on the server and provide built-in Origin checks for CSRF. Alternatives considered: route handlers plus fetch — rejected as extra surface; a GET logout link — rejected because state-changing logout should be a POST form action.

### UI

Plain Tailwind matching the existing page: a centered card with a password input, submit button (disabled while pending), and an `aria-live` error region. The placeholder `/admin` shows a short confirmation and a logout button. No visual design decisions beyond this.

### Environment

Document in `.env.example`: `ADMIN_PASSWORD` and `ADMIN_SESSION_SECRET` (with guidance to use a long random value). Do not commit real values; `.env.local` stays gitignored.

## Risks / Trade-offs

- **Plaintext password in env** → Accepted per the answered question; keep `.env.local` uncommitted and restrict who can read env.
- **Stateless cookie cannot be revoked individually before expiry** → Accepted; rotating `ADMIN_SESSION_SECRET` invalidates all sessions, and logout clears the cookie.
- **No login rate limiting** → Accepted; explicitly out of scope. Note it as a future hardening step rather than building it now.
- **Layout redirects stream under Cache Components** → Mitigated by the `proxy.ts` request-level gate; the layout check stays as defense-in-depth. Both share the same signed-token verification so they cannot disagree.
- **`secure` cookie needs HTTPS in production** → Accepted; hosting is TBD, and the flag is enabled only in production so local HTTP development still works.
- **Missing env config** → Fail loudly on use; keeps misconfiguration from silently opening or breaking the admin area.
- **Placeholder `/admin` is replaced later** → Low risk; the protected layout and session helpers are the durable parts the inbox change reuses.

## Migration Plan

1. Add env keys to `.env.example`; set local values in `.env.local`.
2. Add the session helper and server actions.
3. Add the `proxy.ts` request-level gate, the login page, the protected layout, and the placeholder `/admin` page.
4. Verify `npm run lint` and `npm run build`, then manually test login, wrong password, protected redirect, already-authenticated redirect, and logout.
5. Rollback: remove the new routes/helpers/env keys; no database or persisted-state changes to undo, and any existing cookies simply stop verifying.

## Open Questions

- None that affect scope or approach. Login rate limiting and stronger session revocation remain future hardening, explicitly out of scope for this change.
