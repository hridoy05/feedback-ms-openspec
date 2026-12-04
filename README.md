# Feedback App

A simple web app where anonymous visitors submit feedback and a single admin reviews and tracks it.

Built with Next.js (App Router), TypeScript, Tailwind CSS, PostgreSQL, and Drizzle ORM.

## Prerequisites

- Node.js 22+
- npm 10+
- A PostgreSQL database (a hosted URL such as Neon works for local development)

## Setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Create your local environment file from the example and set a database URL:

   ```bash
   cp .env.example .env.local
   ```

   Edit `.env.local` and set `DATABASE_URL` to your PostgreSQL connection string. Include `?sslmode=require` for hosted databases such as Neon.

3. Start the development server:

   ```bash
   npm run dev
   ```

   Open http://localhost:3000.

## Database

Drizzle schema lives in `lib/db/schema.ts` and the client in `lib/db/index.ts`. Migrations are generated into `drizzle/`.

```bash
npx drizzle-kit generate
npx drizzle-kit migrate
```

`drizzle.config.ts` loads `DATABASE_URL` from `.env.local`.

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start the development server |
| `npm run build` | Build for production |
| `npm run start` | Run the production build |
| `npm run lint` | Run ESLint |

## Project Structure

```
app/            Next.js App Router routes
components/     Shared UI components
lib/db/         Drizzle client and schema
drizzle/        Generated SQL migrations
drizzle.config.ts
```

## Notes

- Tailwind CSS v4 is pinned (`tailwindcss` / `@tailwindcss/turbopack` at `4.3.3`).
- Hosting and test tooling are not set up yet.
