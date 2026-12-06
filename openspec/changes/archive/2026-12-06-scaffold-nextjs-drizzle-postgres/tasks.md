# Tasks

## 1. Project Initialization

- [x] 1.1 Initialize a Next.js App Router + TypeScript application in the repo root using npm; verify `npm run dev` boots and serves the default page.
- [x] 1.2 Configure Tailwind CSS (pin a major version) and import it in the app; verify a utility class visibly styles the page.
- [x] 1.3 Add `.gitignore` entries for `node_modules/`, `.next/`, and `.env.local`; verify `git status` does not list them.
- [x] 1.4 Create `.env.example` documenting `DATABASE_URL`; verify no real credentials are committed.

## 2. Database and Drizzle

- [x] 2.1 Add `drizzle-orm`, `drizzle-kit`, and a PostgreSQL driver; verify `npm install` completes without errors.
- [x] 2.2 Add `lib/db/index.ts` creating the Drizzle client from `DATABASE_URL`; verify the project type-checks and the module imports cleanly.
- [x] 2.3 Add an empty `lib/db/schema.ts` and a `drizzle.config.ts` pointing at it; verify `drizzle-kit` reads the config without error.
- [x] 2.4 Run `drizzle-kit generate` then `drizzle-kit migrate` against a local PostgreSQL `DATABASE_URL`; verify the commands connect and complete successfully.

## 3. Setup Documentation

- [x] 3.1 Document local setup (install, `DATABASE_URL`, dev server, migrate) in `README.md`; verify the documented commands run as written on a clean checkout.

## 4. Integration Verification

- [x] 4.1 From a clean state (fresh install, env from `.env.example`, `npm run dev`, `drizzle-kit migrate`), verify the app boots with Tailwind applied and connects to PostgreSQL.

## Workflow follow-up

- Archive the change after the project's review requirements are satisfied.
- Verify the archived result.
