# Krato Architecture

## Monorepo Layout

```text
├── apps/
│   ├── web/              # React + Vite + Tailwind frontend (@krato/web)
│   └── api/              # Node.js HTTP API + Neon Postgres (@krato/api)
├── packages/
│   └── shared/           # Shared TypeScript types & seed data (@krato/shared)
├── docs/                 # Architecture and developer documentation
└── infrastructure/       # Neon Postgres schema & infra reference
```

## Local Development

1. Run database migrations (against `DATABASE_URL_UNPOOLED` in `.env.local`):
   ```bash
   npm run db:migrate
   ```
2. Start the API server (`http://localhost:3001`):
   ```bash
   npm run server
   ```
3. Start the Vite web app (`http://localhost:5173`, proxying `/api/*` to `:3001`):
   ```bash
   npm run dev
   ```
4. Build all workspaces:
   ```bash
   npm run build
   ```
