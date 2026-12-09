# Proposal

## Why

The application can already accept anonymous feedback, but there is no way for the single admin to reach a back office. Every subsequent admin feature (inbox, detail, status changes, notes, delete) must be protected behind a login. This change adds that single-admin authentication gate so the admin surface can be built on top of a real session.

## What Changes

- Add a single-admin login page that accepts one password and verifies it against a configured environment value (`ADMIN_PASSWORD`).
- Establish an authenticated session using a signed `httpOnly` session cookie with a 7-day lifetime, signed with a server-side secret.
- Add a logout action that clears the session cookie.
- Add a minimal protected `/admin` placeholder that confirms the admin is logged in and offers logout. It will be replaced by the admin inbox in a later change.
- Redirect unauthenticated requests for the admin area to the login page, and already-authenticated visits to login back to `/admin`.
- Reject incorrect passwords with a generic error and no session.

## Capabilities

### New Capabilities

- `admin-auth`: Single-admin password authentication, session cookie lifecycle, and logout for the protected back office.

### Modified Capabilities

- None.

## Impact

- New admin login route/page and login form, plus a minimal protected `/admin` placeholder route.
- New server-side session helpers (sign/verify cookie, read current session) and a login/logout Server Action.
- New environment variables: `ADMIN_PASSWORD` and a session signing secret (e.g. `ADMIN_SESSION_SECRET`); documented in `.env.example`.
- No database changes; no user table or session table is introduced.
- No changes to the public feedback submission behavior.
- Out of scope: rate limiting on login, multi-admin/roles, password reset, visitor accounts, and the inbox/detail/status/notes/delete features (later changes).
