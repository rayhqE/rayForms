# rayForms

**rayForms** is a full-stack form builder SaaS built in a Turborepo monorepo. It features a visual form builder, secure cookie-based auth, shareable public form links, a submissions view, and an OpenAPI-documented backend powered by tRPC + Express.

> **This is an MVP** — built as a hands-on learning project to implement a full end-to-end SaaS architecture. Core flows are functional; the project is actively being developed toward a complete product.

---

## Tech Stack

| Layer | Tech |
|---|---|
| Monorepo | Turborepo + pnpm workspaces |
| Frontend | Next.js (App Router), React, Tailwind CSS 4, TanStack Query, tRPC client, shadcn/ui |
| Backend | Express, tRPC server, OpenAPI via `trpc-to-openapi`, Scalar docs |
| Database | PostgreSQL with Drizzle ORM + Drizzle Kit |
| Auth | Email/password, JWT access token + refresh sessions (cookie-based) |

---

## Features

- **Authentication** — Sign up / sign in with email + password, JWT sessions with cookie-based refresh
- **Form builder** — Create forms and manage fields (label, type, required, ordering)
- **Field types** — Short text, long text, email, number, single select, multi-select, checkbox, rating, date
- **Public form links** — Share forms by ID; respondents can fill and submit without an account
- **Submissions view** — See all responses per form with dynamic field columns
- **OpenAPI docs** — Auto-generated from tRPC metadata, served via Scalar at `/docs`

---

## Monorepo Structure

```
rayForms/
  apps/
    web/              Next.js frontend
    api/              Express API server (tRPC + OpenAPI + Scalar docs)
  packages/
    database/         Drizzle schema, models, migrations
    services/         Domain services (form, form-field, form-submission, user)
    trpc/             Shared tRPC server + client package
    logger/           Shared logger
    eslint-config/    Shared lint config
    typescript-config/ Shared TS config
```

---

## App Routes (Frontend)

| Route | Description |
|---|---|
| `/` | Redirects to dashboard or login |
| `/login` | Sign in |
| `/signup` | Sign up |
| `/dashboard` | Main dashboard |
| `/dashboard/forms` | List of user's forms |
| `/dashboard/forms/:id` | Form builder (field CRUD) |
| `/dashboard/forms/:id/submissions` | Submissions view |
| `/form/:form_id` | Public form page (shareable) |

---

## API Endpoints

Base: `/trpc/*` (tRPC) · `/api/*` (OpenAPI routes) · `GET /docs` (Scalar)

**Authentication**
```
POST /api/auth/login
POST /api/auth/signup
GET  /api/auth/me
POST /api/auth/logout
```

**Forms**
```
POST /api/form/createForm
POST /api/form/listForms
POST /api/form/getFields
POST /api/form/createField
POST /api/form/updateField
POST /api/form/deleteField
GET  /api/form/getForm             (public)
POST /api/form/submitForm          (public)
GET  /api/form/getFormSubmissions
```

---

## Environment Variables

Uses `dotenv` via scripts, so a root `.env` is shared across all apps.

```env
# Database
DATABASE_URL=

# Auth
JWT_SECRET=
JWT_EXPIRES_IN=15m
REFRESH_TOKEN_EXPIRES_IN=30d

# API (apps/api)
PORT=8000
BASE_URL=http://localhost:8000
CORS_ORIGIN=http://localhost:3000

# Frontend (apps/web)
NEXT_PUBLIC_API_URL=http://localhost:8000/trpc
```

---

## Local Setup

**1. Install dependencies**
```bash
pnpm install
```

**2. Configure `.env`** at the repo root (see above).

**3. Start Postgres (optional local DB)**
```bash
docker compose up -d
```

**4. Run migrations**
```bash
pnpm db:generate
pnpm db:migrate
```

**5. Start all apps**
```bash
pnpm dev
```

| Service | URL |
|---|---|
| Web | http://localhost:3000 |
| API | http://localhost:8000 |
| API Docs | http://localhost:8000/docs |

---

## Scripts

| Command | Description |
|---|---|
| `pnpm dev` | Run all dev servers via Turbo |
| `pnpm build` | Build all packages and apps |
| `pnpm lint` | Lint the workspace |
| `pnpm check-types` | Typecheck the workspace |
| `pnpm db:generate` | Generate Drizzle migration files |
| `pnpm db:migrate` | Apply Drizzle migrations |

---

## Status

This project is a work in progress. What's planned but not yet implemented:

- [ ] Form publish / unpublish / archive / delete
- [ ] Google sign-in
- [ ] Response analytics dashboard
- [ ] CSV export
- [ ] Email notifications
- [ ] Custom form themes
- [ ] Explore / public form discovery page
- [ ] Pricing page

---

*Built by Rayyan as a full-stack SaaS learning project.*
