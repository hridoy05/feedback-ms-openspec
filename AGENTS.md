# AGENTS.md

Permanent instructions for AI coding agents working in this repository.

## Project Overview

A simple web app where anonymous visitors submit feedback and a single admin reviews and tracks it.

Agreed feature scope:

- **Visitor (anonymous):** submit feedback with `title`, `body`, and `type` (`bug` | `idea` | `other`); receive a success confirmation; a honeypot field silently blocks basic bots.
- **Admin (single shared account):** log in with one password (from config/env) and a session cookie; view an inbox of items (title, type, status, date; newest first); open an item (full body, type, status, timestamp); move status `new -> in progress -> done | declined`; add/edit an internal note; delete an item.

Deliberately out of scope for now:

- visitor login, "my feedback", or visitor-facing status tracking
- email, notifications, or admin replies to visitors
- voting, public board, or roadmap
- priority, tags, assignment, multiple admins or roles
- search, filter, or pagination on the inbox
- rate limiting beyond the honeypot

## Technology Stack

Decided: Next.js (App Router) with TypeScript and Tailwind CSS; PostgreSQL with Drizzle ORM and drizzle-kit migrations; npm. Hosting and test tooling remain **TBD** — do not assume them without explicit approval.

| Area | Decision |
|------|----------|
| Language | TypeScript |
| Framework | Next.js (App Router) |
| Styling | Tailwind CSS |
| Database / storage | PostgreSQL |
| ORM | Drizzle |
| Migrations | drizzle-kit |
| Package manager | npm |
| Hosting | TBD |
| Test tooling | TBD |

## Coding and Naming Conventions

**TBD** — no conventions agreed yet. Once the stack is chosen, record concrete rules here (file naming, case style, formatting, lint/format commands) rather than inventing them.

## Folder Structure and Module Boundaries

**TBD** — depends on the chosen stack. When decided, document the directory layout and the boundary between the visitor-facing submission surface and the admin back office.

## Architecture Rules

- Visitor side is a single anonymous submission form; there is no visitor account or return view.
- Admin side is a back office reachable only after login.
- Feedback tracking is admin-only.
- Do not add public browsing, voting, or roadmap features.
- All other architecture (layering, services, deployment) is **TBD**.

## API and Database Conventions

**TBD** — API style and database are not chosen. Do not invent endpoints, schemas, or ORM conventions.

Agreed data model (storage/representation still TBD):

- `title` (text)
- `body` (text)
- `type`: `bug` | `idea` | `other`
- `status`: `new` | `in progress` | `done` | `declined`
- `created_at` (timestamp)
- `notes` (internal, admin-only)

Status transitions are one-way: `new -> in progress -> done | declined`. No reopen and no `triaged` state.

## Validation and Error Handling

- The public form must handle the honeypot server-side (silently reject submissions that fill it).
- All other validation rules, error formats, and error-handling conventions are **TBD**.

## Authentication and Security Guidelines

- Single admin account, authenticated with one password supplied via config/env (no user table) and a session cookie.
- The public submission form includes a honeypot field; rate limiting is out of scope for now.
- Visitors are anonymous: no visitor accounts, no stored visitor passwords, no email collection.
- Additional security requirements (session lifetime, CSRF, transport, secrets handling) are **TBD**.

## Testing and Git Conventions

**TBD** — no test framework or Git workflow (branching, commit message format, review process) has been agreed. Do not invent one; confirm with the maintainer.

## OpenSpec Workflow

- This repository uses OpenSpec with the `spec-driven` schema (`openspec/`).
- Work proceeds as scoped OpenSpec changes: create a change, produce its artifacts, implement its tasks, then archive it.
- Keep implementation inside the current change's scope; record out-of-scope needs instead of building them.
- Do not create OpenSpec artifacts that a change does not call for.

## Agent Working Rules

- Source of truth order: **AGENTS.md > docs/design-system/ > openspec/specs/ > current Change artifacts > chat.**
- If two sources conflict, stop and report the conflict. Do not pick one silently.
- Never invent requirements, technologies, or architecture. Mark unknowns as TBD and ask.
- Stay inside the current Change scope. Report out-of-scope needs instead of implementing them.
- Stop and wait for approval when a step is finished.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
