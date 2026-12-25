# Infrastructure

- **Neon Config**: Root `neon.ts` and `.neon` link the project to Neon (`spring-snow-22562271`, `production` branch).
- **Database Schema**: Documented in `infrastructure/neon/schema.sql` and applied via `npm run db:migrate` (`apps/api/src/migrate.ts`) using `DATABASE_URL_UNPOOLED`.
- **Runtime**: `apps/api` connects to Neon Postgres using the pooled `DATABASE_URL` from `.env.local`.
