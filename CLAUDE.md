# project-bootstrapper

## Stack
- **Frontend:** React + TypeScript + Vite + Ant Design → deploy to Vercel
- **Backend:** TypeScript + Express + `@vendia/serverless-express` → deploy to AWS Lambda
- **Database:** Neon (PostgreSQL), raw SQL via `pg`, migrations in `backend/migrations/`

## Environment Variables
| Variable | Description |
|---|---|
| `DATABASE_URL` | Neon PostgreSQL connection string |
| `PORT` | Local backend port (default `3001`) |

## Local Dev
```bash
# Backend
cd backend && npm install && npm run dev

# Frontend (separate terminal)
cd frontend && npm install && npm run dev
```

Frontend: http://localhost:5173 — proxies `/api/*` → `http://localhost:3001`  
Backend: http://localhost:3001

## Conventions
- Migrations: sequential `.sql` files in `backend/migrations/` (`001_*.sql`, `002_*.sql`, …). Never edit existing files.
- Routes: one file per resource in `backend/src/routes/`
- No ORM — raw SQL via the `pg` pool exported from `backend/src/db/client.ts`
- Commit each file change individually before moving to the next
