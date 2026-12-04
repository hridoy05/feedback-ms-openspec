# Feature List

Agreed features from the Explore conversation, ordered by dependency. Each change name is kebab-case and can be used directly with `/openspec-new-change`.

| # | Change name | Scope (one line) | Depends on | Type | Status |
|---|-------------|------------------|------------|------|--------|
| 1 | `scaffold-nextjs-drizzle-postgres` | Set up the Next.js app with PostgreSQL + Drizzle (the agreed stack). | — | MVP | planned |
| 2 | `add-feedback-submission` | Anonymous visitor form: title, body, type, honeypot, success confirmation. | 1 | MVP | planned |
| 3 | `add-admin-login` | Single-admin password login (config/env) with session cookie and logout. | 1 | MVP | planned |
| 4 | `add-admin-inbox` | Admin inbox listing items (title, type, status, date), newest first. | 2, 3 | MVP | planned |
| 5 | `view-feedback-detail` | Open an item: full body, type, status, timestamp. | 4 | MVP | planned |
| 6 | `update-feedback-status` | Move status `new -> in progress -> done \| declined` (one-way). | 5 | MVP | planned |
| 7 | `manage-internal-note` | Add/edit the admin-only internal note on an item. | 5 | MVP | planned |
| 8 | `delete-feedback-item` | Delete a feedback item. | 5 | MVP | planned |

## Notes

- All rows are agreed MVP scope. There are no "future" rows because the out-of-scope items were never agreed as features.
- Row 1 is included because the stack (Next.js / PostgreSQL / Drizzle) was agreed; it is the foundation the feature rows depend on. Drop it if setup should instead be folded into row 2.
- Each feature is independently deliverable. Detailed requirements will be written later in the OpenSpec specs, not here.
