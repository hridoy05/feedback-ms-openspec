# Tasks

## 1. Configuration and session helpers

- [x] 1.1 Add `ADMIN_PASSWORD` and `ADMIN_SESSION_SECRET` to `.env.example` with guidance for a long random secret; verify `git status` shows no real secret or `.env.local` change staged.
- [x] 1.2 Add the server-only session module with `createSession`, `getSession`, `destroySession`, and `requireAdmin`, using an HMAC-signed cookie (`httpOnly`, `sameSite: lax`, `path: /`, `secure` in production, 7-day expiry) and constant-time verification; verify `npx tsc --noEmit` passes.
- [x] 1.3 Verify the session helpers directly (e.g. a throwaway script or REPL): a signed cookie verifies, a tampered value and an expired payload are rejected, and `ADMIN_SESSION_SECRET` missing fails loudly.

## 2. Login and logout actions

- [x] 2.1 Implement the `login` Server Action: reject empty password with a validation error, compare against `ADMIN_PASSWORD` via SHA-256 digests in `crypto.timingSafeEqual`, return a generic "Incorrect password." on mismatch with no session, and on success create the session then redirect to `/admin`; verify each branch returns the expected state or redirect.
- [x] 2.2 Implement the `logout` Server Action: destroy the session cookie and redirect to `/admin/login`; verify calling it removes the cookie and lands on the login page.
- [x] 2.3 Verify `npx tsc --noEmit` and `npm run lint` pass after the actions are added.

## 3. Admin routes and UI

- [x] 3.1 Add the login page and client login form at `app/admin/login/page.tsx` using `useActionState` bound to `login`, showing a password field, a pending-disabled submit button, and an `aria-live` error region; verify the page renders and an incorrect password shows the generic error without navigating.
- [x] 3.2 Make the login page redirect to `/admin` when `getSession()` already returns a valid session; verify an authenticated visit to `/admin/login` lands on `/admin`.
- [x] 3.3 Add `app/admin/(protected)/layout.tsx` that calls `requireAdmin()`, and a minimal `app/admin/(protected)/page.tsx` placeholder with a signed-in message and a logout form; verify an unauthenticated `/admin` request redirects to `/admin/login` and shows no admin content.
- [x] 3.4 Apply plain Tailwind styling consistent with the existing page; verify `npm run lint` passes.
- [x] 3.5 Add `proxy.ts` to verify the session cookie for `/admin` requests and redirect invalid sessions to `/admin/login` (and authenticated `/admin/login` visits to `/admin`) before rendering; verify an unauthenticated `/admin` request returns a redirect instead of a page whose body contains admin content.

## 4. Integration verification

- [x] 4.1 Run `npm run build` and verify the production build succeeds with the new routes.
- [x] 4.2 Exercise the flow end to end: wrong password shows the generic error and sets no cookie; correct password reaches `/admin` and sets an `httpOnly` session cookie; visiting `/admin/login` while logged in redirects to `/admin`; logout clears the cookie and blocks `/admin` until login again.
- [x] 4.3 Confirm tampering with the session cookie value in the browser returns the admin user to `/admin/login`.

## Workflow follow-up

- Archive the change after the project's review requirements are satisfied.
