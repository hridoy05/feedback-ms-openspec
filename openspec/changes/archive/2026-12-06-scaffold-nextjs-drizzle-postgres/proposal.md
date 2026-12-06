# Proposal

## Why

Every agreed feedback feature (submission, admin login, inbox, status changes, notes, delete) needs a working application foundation. This change establishes the agreed stack — a Next.js app backed by PostgreSQL through Drizzle ORM — so later feature changes build on one scaffold instead of each re-creating it.

## What Changes

- Initialize a Next.js application in this repository.
- Configure a PostgreSQL database connection sourced from environment variables.
- Set up Drizzle ORM: schema location, Drizzle config, and the migration workflow.
- Add local development setup for running the app and database together.
- Establish the base project folder layout and environment/config files.

## Capabilities

### New Capabilities

- None — this is setup/tooling with no spec-level behavior. The change opts out of specs via `skip_specs: true` in `.openspec.yaml`.

### Modified Capabilities

- None.

## Impact

- New dependencies: Next.js, a PostgreSQL driver, and Drizzle ORM plus its migration tooling.
- New environment/config files for database credentials.
- No user-facing behavior; all feature behavior arrives in later changes.
- Open decisions to resolve in design (do not assume): language (TypeScript vs JavaScript), Next.js router, styling approach, test tooling, package manager, and migration workflow.
