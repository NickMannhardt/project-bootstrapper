# project-bootstrapper

Bootstrap template for Claude Code projects.

## Stack

| Layer | Technology |
|---|---|
| Frontend | React 18 + TypeScript + Vite + Ant Design 5 |
| Backend | TypeScript + Express + serverless-express |
| Database | Neon (managed PostgreSQL) |
| Frontend hosting | Vercel |
| Backend hosting | AWS Lambda |

## Structure

```
project-bootstrapper/
├── frontend/
│   ├── src/
│   │   ├── components/AppLayout.tsx   # Collapsible sidebar layout
│   │   ├── pages/Home.tsx
│   │   ├── App.tsx
│   │   └── main.tsx
│   ├── index.html
│   ├── vite.config.ts
│   └── package.json
├── backend/
│   ├── src/
│   │   ├── routes/health.ts           # GET /health
│   │   ├── db/client.ts               # pg Pool
│   │   └── index.ts                   # Express app + Lambda handler
│   ├── migrations/                    # SQL migration files
│   ├── tsconfig.json
│   └── package.json
├── .env.example
├── CLAUDE.md
└── README.md
```

## Getting Started

1. Copy `.env.example` → `.env` and fill in values
2. `cd backend && npm install && npm run dev`
3. `cd frontend && npm install && npm run dev` (separate terminal)

## API

| Method | Path | Description |
|---|---|---|
| GET | `/health` | Returns `{ status: "ok", timestamp }` |
