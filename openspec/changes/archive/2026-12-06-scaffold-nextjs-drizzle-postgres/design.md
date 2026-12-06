# Design

## Context

See `proposal.md` for motivation. This is a greenfield repository: it currently contains only OpenSpec artifacts (`openspec/`), project docs (`docs/`), and agent config. There is no application code yet, and no application stack is installed. This change creates the base app so later feature changes have somewhere to build.

## Goals / Non-Goals

**Goals:**

- A runnable Next.js (App Router) application written in TypeScript.
- Tailwind CSS configured for styling.
- PostgreSQL connectivity through Drizzle ORM, configured from an environment variable.
- A working `drizzle-kit` generate/migrate workflow ready for future tables.
- A minimal, idiomatic project layout the later changes can extend.

**Non-Goals:**

- No feedback table, form, admin screens, or any feature behavior (those arrive in later changes).
- No authentication or session handling.
- No hosting or deployment setup.
- No test tooling or CI (deferred; see Open Questions).
- No UI/visual design decisions beyond enabling Tailwind.

## Decisions

- **TypeScript over JavaScript.** Drizzle schema and query types are a major benefit for the data layer; catches errors at build time.
- **App Router over Pages Router.** It is the current Next.js default and aligns with server components / server actions likely used by later feature changes.
- **Tailwind CSS over CSS Modules or plain CSS.** Utility-first styling keeps the scaffold small and lets the (still TBD) design system be expressed without committing to a component library.
- **npm over pnpm/yarn/bun.** Most universally available; no extra tooling to install or document.
- **`drizzle-kit` `generate` + `migrate` over `push`.** Versioned SQL migrations are safer and reviewable for PostgreSQL; `push` is treated as a dev convenience only.
- **`DATABASE_URL` environment variable over a checked-in config file.** Standard 12-factor approach and keeps credentials out of the repo.
- **Folder layout:**

  ```
  app/                 Next.js App Router routes, layouts, pages
  components/          shared UI components
  lib/db/index.ts      Drizzle client (singleton)
  lib/db/schema.ts     table definitions (starts empty; feature changes add tables)
  drizzle/             generated SQL migrations
  drizzle.config.ts    drizzle-kit configuration
  .env.local           DATABASE_URL (gitignored)
  ```

  This keeps the data layer isolated in `lib/db` and routes in `app/`, matching Next.js conventions.

## Risks / Trade-offs

- **Credentials leakage** → `.env.local` is gitignored; only `DATABASE_URL` is read from the environment; no secrets committed.
- **Empty schema leaves migration tooling unproven** → verify `drizzle-kit generate` runs cleanly even before the first table exists.
- **Tailwind major-version drift** → pin the Tailwind version at implementation time and record it.
- **Local PostgreSQL availability** → document the required `DATABASE_URL`; do not assume a specific local database setup.
- **Hosting unknown** → make no deployment assumptions; nothing in the scaffold should depend on a host.

## Migration Plan

1. Add the app files, dependencies, and config listed above.
2. Create `.env.local` with a local `DATABASE_URL`.
3. Run the dev server to confirm the app boots and Tailwind is applied.
4. Run `drizzle-kit generate` and `migrate` to confirm the workflow connects to PostgreSQL.
5. Rollback: remove the added files/dependencies and drop the local database; nothing is deployed.

## Open Questions

- Hosting / deployment target (TBD).
- Test tooling and framework (TBD).
- Tailwind major version to pin (decide at implementation).
- Whether to provide a containerized local PostgreSQL setup (not agreed; do not add by default).
