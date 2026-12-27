# rayForms

A form builder for creating forms, sharing them with a link and collecting responses.

**Live:** [ray-forms.vercel.app](https://ray-forms.vercel.app) · **API docs:** [rayforms.onrender.com/docs](https://rayforms.onrender.com/docs)

![rayForms landing page](apps/web/public/thumbnail.png)

rayForms is a full-stack web app. You create a form, add the fields you need and share its public link. Anyone with the link can respond without an account, and every response shows up in your dashboard.

It is an MVP, and more features are on the way. See [What's next](#whats-next).

## Features

- Sign up and sign in with email and password
- Form builder to add, edit and delete fields
- Five field types: text, number, email, yes/no and password
- Label, description, placeholder and required setting for each field
- Public link for every form, with no account needed to respond
- Submissions page for each form, with a column for every field
- Interactive API docs generated from the tRPC routes
- Light and dark theme

## How it works

1. You sign up, and the API sets a signed JWT in an HTTP-only cookie.
2. You create a form in the dashboard and add fields to it.
3. You share the public link, `/form/<form-id>`.
4. Someone fills in the form, and the API saves the response in PostgreSQL.
5. You read the responses on the form's submissions page.

The web app calls the API through tRPC, so types are shared from the database to the UI. The same routes are also available as a REST API under `/api`, documented at `/docs`.

## Tech stack

| Area | Tools |
|---|---|
| Monorepo | Turborepo, pnpm workspaces |
| Frontend | Next.js 16, React 19, TypeScript |
| UI | Tailwind CSS 4, shadcn/ui |
| Data fetching | tRPC 11, TanStack Query |
| Backend | Express 5, tRPC 11 |
| API docs | trpc-to-openapi, Scalar |
| Database | PostgreSQL with Drizzle ORM |
| Authentication | JWT in an HTTP-only cookie |
| Hosting | Vercel (web), Render (API), Neon (database) |

## Project structure

```
apps/
  web/         Next.js frontend
  api/         Express server for tRPC, REST and API docs
packages/
  database/    Drizzle schema and migrations
  services/    Business logic for users, forms, fields and submissions
  trpc/        tRPC routes and client
  logger/      Shared logger
```

## Getting started

### What you need

- Node.js 20.9 or newer
- pnpm
- Docker, or your own PostgreSQL database

### 1. Install

```bash
git clone https://github.com/rayhqE/rayForms.git
cd rayForms
pnpm install
```

### 2. Add environment variables

Create a `.env` file in the project root:

```bash
DATABASE_URL=postgres://postgres:postgres@localhost:5432/dev
JWT_SECRET=<a long random string>
```

Then link it into every app and package. On Windows, run this in Git Bash:

```bash
bash setup.sh
```

### 3. Set up the database

```bash
docker compose up -d
pnpm --filter @repo/database db:migrate
```

### 4. Run

```bash
pnpm dev
```

| Service | URL |
|---|---|
| Web app | [localhost:3000](http://localhost:3000) |
| API | [localhost:8000](http://localhost:8000) |
| API docs | [localhost:8000/docs](http://localhost:8000/docs) |

## Deployment

The web app and API are deployed separately, each with its own environment variables.

| Variable | Where | Value |
|---|---|---|
| `NEXT_PUBLIC_API_URL` | Web | URL of the API, without `/trpc` |
| `DATABASE_URL` | API | PostgreSQL connection string |
| `JWT_SECRET` | API | A long random string |
| `CORS_ORIGIN` | API | URL of the web app |
| `BASE_URL` | API | URL of the API, used in the API docs |
| `NODE_ENV` | API | `prod` (not `production`) |

Build the API with `pnpm --filter @repo/api build` and start it with `pnpm --filter @repo/api start`.

Migrations do not run on deploy. After a schema change, run `db:migrate` against the production database.

## What's next

- [ ] Log out and account settings
- [ ] Publish, unpublish and delete forms
- [ ] Response analytics
- [ ] CSV export
- [ ] Email notifications
- [ ] Google sign-in
