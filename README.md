# MedicFile

A REST API for managing patient records and therapy sessions, built with Express 5, PostgreSQL and Prisma ORM 8.

Doctors record and manage therapy sessions for patients. Patients can sign up and view their own sessions.

> Work in progress — built as a learning/portfolio project.

## Tech stack

- **Node.js 24** + **Express 5** (native ESM)
- **PostgreSQL** via **Prisma ORM 8** (release candidate)
- **Zod** for request validation
- **argon2** for password hashing, **jose** for JWT auth

## Getting started

### Prerequisites

- Node.js 22.18+ (24 recommended)
- A running PostgreSQL instance

### Setup

```bash
npm install
```

Create a `.env` file in the project root:

```env
DATABASE_URL=postgresql://user:password@localhost:5432/medicfile
TOKEN_SECRET=a-long-random-secret
TOKEN_EXPIRE=1h
DOCTOR_EMAIL=doctor@example.com
DOCTOR_PASSWORD=change-me
```

Apply migrations and seed the initial doctor account:

```bash
npx prisma db migrate
npm run seed-db
```

Start the server:

```bash
node ./src/app.js
```

The API listens on `http://localhost:8000`.

## API

All routes are prefixed with `/api/v1`. Protected routes expect an `Authorization: Bearer <token>` header.

| Method | Route | Role |
|---|---|---|
| POST | `/auth/sign-up` | public |
| POST | `/auth/login` | public |
| GET / POST | `/patients` | doctor |
| GET / PATCH / DELETE | `/patients/:id` | doctor |
| GET / POST | `/sessions` | doctor |
| GET | `/sessions/me` | user |
| GET | `/sessions/:id` | doctor, user |
| PATCH / DELETE | `/sessions/:id` | doctor |

List endpoints support `page`, `limit` and `sort` query parameters.

## Scripts

| Command | Description |
|---|---|
| `npm run seed-db` | Seed roles and the initial doctor account |
| `npm run db-format` | Format the Prisma schema files |

## Project structure

```
src/
├── app.js          # App setup, startup and graceful shutdown
├── controller/     # Route handlers
├── core/           # Errors and security (hashing, tokens)
├── middleware/     # Auth, validation, query parsing, error handling
├── prisma/         # DB client and schema models
├── routes/         # Route definitions
├── schema/         # Zod request/response schemas
└── scripts/        # Seed script
```
