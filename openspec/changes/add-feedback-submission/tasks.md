# Tasks

## 1. Feedback data model

- [x] 1.1 Add the `feedback_type` and `feedback_status` enums and the `feedback` table to `lib/db/schema.ts` with the columns, types, and defaults from design.md; verify `npx tsc --noEmit` passes.
- [x] 1.2 Generate the migration with `npx drizzle-kit generate`; verify the new SQL under `drizzle/` creates both enums and the `feedback` table, and that `drizzle/meta/_journal.json` lists it.
- [x] 1.3 Apply the migration with `npx drizzle-kit migrate`; verify it succeeds and the `feedback` table exists with the expected columns.

## 2. Submission Server Action

- [x] 2.1 Implement the Server Action that reads the form data and validates trimmed `title`, `body`, and `type`; verify an empty title/body or unsupported type inserts nothing and returns field-level errors.
- [x] 2.2 On valid input, insert a row and rely on column defaults for `status`, `notes`, and `created_at`; verify a valid submission creates exactly one row with status `new`, empty notes, and a creation timestamp.
- [x] 2.3 Check the honeypot first and return the same success state without inserting when it is filled; verify a submission with a filled honeypot creates no row yet still reports success.

## 3. Public form UI

- [x] 3.1 Replace the starter `app/page.tsx` with a Server Component that renders the feedback form (title input, body input, type select for `bug`/`idea`/`other`) and the hidden honeypot; verify the fields and options render and the honeypot is neither visible nor focusable.
- [x] 3.2 Add a Client Component form wrapper using `useActionState` bound to the action; verify an invalid submit shows field errors and a valid submit shows the success confirmation with no link to the item.
- [x] 3.3 Apply basic Tailwind styling consistent with the existing layout; verify `npm run lint` passes.

## 4. Integration verification

- [x] 4.1 Run `npm run build` and verify the production build succeeds.
- [x] 4.2 Exercise the flow end to end: a valid submit shows success and creates a row, a filled honeypot shows success and creates no row, and an empty required field shows an error and creates no row.

## Workflow follow-up

- Archive the change after the project's review requirements are satisfied.
