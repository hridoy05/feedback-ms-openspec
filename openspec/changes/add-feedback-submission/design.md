# Design

## Context

See `proposal.md` — Why. The scaffold provides a Next.js App Router app (TypeScript, Tailwind) with a Drizzle client at `lib/db/index.ts`; `lib/db/schema.ts` is empty and no migrations exist yet. The agreed data model in `AGENTS.md` covers the full feedback item, but only submission behavior is in scope for this change. Visual design and most validation rules are still TBD (`docs/design-system/README.md`), so this design keeps the UI plain and validation minimal.

## Goals / Non-Goals

**Goals:**

- One anonymous feedback form that persists an item and confirms success.
- A server-side honeypot that silently blocks bots.
- A feedback table that also holds the agreed `status` and `notes` fields so later changes do not re-migrate the table.

**Non-Goals:**

- Admin login, inbox, detail, status changes, notes editing, or delete (later changes).
- Business/anti-spam rules beyond the honeypot; rate limiting stays out of scope.
- Any visitor return view, tracking, or account.
- Visual design beyond basic, functional Tailwind styling.

## Decisions

### Data model

Add a `feedback` table and two Postgres enums in `lib/db/schema.ts`:

- `feedback_type`: `bug`, `idea`, `other`.
- `feedback_status`: `new`, `in progress`, `done`, `declined`.
- `feedback` columns: `id` (serial primary key), `title` (text, not null), `body` (text, not null), `type` (enum, not null), `status` (enum, not null, default `new`), `notes` (text, not null, default empty string), `created_at` (timestamptz, not null, default now).

Rationale: storing the whole agreed model now avoids a second migration when admin features land, and defaulting `status`/`notes` keeps the insert path simple. Alternative considered: a submission-only table with fewer columns, rejected because it creates migration churn and a schema mismatch with the agreed model.

### Submission flow

Use a React Server Action bound to the form, rendered by a Server Component page at `/` (replacing the starter page). A small Client Component wraps the form and reads the action result via `useActionState` to render either field errors or the success confirmation in place. Rationale: keeps DB access on the server, needs no API route, and the in-place success state avoids creating a revisitable success URL or any visitor "view". Alternative considered: a route handler plus a separate success page, rejected as more surface than needed.

### Validation

Server-side validation is authoritative: trim `title` and `body`, reject when either is empty, and reject `type` outside the enum. The action returns a state object with field-level errors on failure and a success flag on success. Database errors are treated as a generic failure with no partial insert. Client-side `required`/`select` attributes are convenience only. Length caps and other rules are left undefined because they are unagreed (see Open Questions); columns stay `text` with no artificial limit.

### Honeypot

Add a visually hidden text input named `website` (off-screen, `aria-hidden`, `tabIndex={-1}`, `autoComplete="off"`) that real visitors do not fill. The Server Action checks it first: if non-empty, skip validation and insert and return the same success state a valid submission gets. Rationale: silent blocking per the spec; using the same success state means a bot cannot distinguish rejection from success. Alternative considered: reject with an error, rejected because it reveals the trap.

### Confirmation

On success (real or honeypot-blocked) the form area is replaced by a short success message. No link to the item, no status view, no way to submit-and-track.

## Risks / Trade-offs

- **Honeypot only stops naive bots** → Accepted; rate limiting and stronger anti-spam are explicitly out of scope.
- **No length caps lets oversized submissions into `text` columns** → Accepted for now; DB/HTTP limits bound it, and caps can be added when rules are agreed.
- **In-place success state relies on JS for the client wrapper** → Accepted; the action still works as a plain form post, and a non-JS fallback can be added later if required.
- **Adding status/notes columns before they are used** → Low risk; defaults keep inserts valid and they match the agreed model.

## Migration Plan

1. Add enums and table to `lib/db/schema.ts`.
2. Run `npx drizzle-kit generate` to create the SQL migration under `drizzle/`, then `npx drizzle-kit migrate` against the configured database.
3. Rollback: drop the `feedback` table and its enums if the change is reverted before later features depend on them.

## Open Questions

- Field length limits (e.g., title/body maximums) — not agreed; revisit when validation rules are decided.
- Whether the form stays at `/` or later moves under a dedicated visitor route when the admin back office is added.
