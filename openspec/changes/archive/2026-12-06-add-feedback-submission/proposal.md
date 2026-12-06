# Proposal

## Why

The application now has a Next.js + PostgreSQL + Drizzle foundation, but anonymous visitors have no way to actually send feedback. This change adds the public submission surface so visitors can submit an item that the admin can later review.

## What Changes

- Add an anonymous visitor feedback form that collects `title`, `body`, and `type` (`bug` | `idea` | `other`).
- Validate submissions server-side and store accepted feedback as a new item with status `new`.
- Add a honeypot field that silently rejects submissions from basic bots without revealing that they were blocked.
- Show visitors a success confirmation after a valid submission. There is no visitor account, return view, or status tracking.
- Add the database table for feedback items and its Drizzle migration.

## Capabilities

### New Capabilities

- `feedback-submission`: Anonymous visitor submission of feedback (form fields, validation, honeypot handling, persistence, and success confirmation).

### Modified Capabilities

- None.

## Impact

- New route/page for the public feedback form and its success confirmation.
- New Drizzle schema and migration for a feedback item table (fields matching the agreed data model).
- Server-side submission handling; no authentication required for visitors.
- No changes to admin flows, which arrive in later changes.
- Decisions to confirm in design: where validation lives (server action vs. route handler), exact field limits, success confirmation presentation, and how the honeypot value is checked and rejected.
