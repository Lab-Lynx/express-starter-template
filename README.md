# Express + TypeScript Starter

A small Express API written in TypeScript, tested with Vitest. It has a
database (Prisma with SQLite), sign-in tokens, and one working example feature
(notes) that you can read and copy from.

## Requirements

- Node.js 22.12 or newer (`node -v` to check)

## Setup

```bash
npm install
cp .env.example .env
npm run db:migrate    # create the database file
npm run db:seed       # add two example users and print a token for each
```

## Run it

```bash
npm run dev
```

The server starts on http://localhost:3000 and restarts when you save a file.

Try it:

```bash
curl http://localhost:3000/health

curl -X POST http://localhost:3000/api/notes \
  -H "Content-Type: application/json" \
  -d '{"title":"My first note","content":"Hello"}'

curl http://localhost:3000/api/notes
```

## Test it

```bash
npm test              # run all tests
npm run typecheck     # check TypeScript types
```

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Start the server in watch mode |
| `npm run build` | Compile TypeScript to `dist/` |
| `npm start` | Run the compiled build |
| `npm test` | Run the tests once |
| `npm run test:watch` | Run the tests again when you save a file |
| `npm run db:migrate` | Update the database after you change `prisma/schema.prisma` |
| `npm run db:seed` | Add two example users and print a token for each |
| `npm run typecheck` | Type-check without building |

## Project structure

```
prisma/
  schema.prisma   the database tables
  migrations/     how the tables changed over time
src/
  app.ts          builds the Express app (no listen)
  server.ts       starts the server
  config.ts       reads environment variables
  routes/         URL paths -> controller functions
  controllers/    read the request, call a service, send the response
  services/       business logic
  validators/     zod schemas that check request bodies
  middleware/     validation, sign-in check and error handling
  lib/            the shared database client
  utils/          small helpers (HttpError, asyncHandler, tokens)
  generated/      made by Prisma, do not edit
tests/            Vitest + Supertest tests
```

## API

| Method | Path | Description |
|---|---|---|
| GET | `/health` | Health check |
| GET | `/api/notes` | List notes |
| GET | `/api/notes/:id` | Get one note |
| POST | `/api/notes` | Create a note (`title` required, `content` optional) |
| PATCH | `/api/notes/:id` | Update a note |
| DELETE | `/api/notes/:id` | Delete a note |
| GET | `/api/users/me` | The signed-in user (needs a token) |

Errors always look like `{ "error": "message" }`.

## Signed-in users

Put `requireAuth` in front of a route that needs a signed-in user. It reads the
token and sets `req.user` (`id` and `role`).

There is no login endpoint yet. To try a protected route, use a token from
`npm run db:seed`. It works for one hour:

```bash
curl http://localhost:3000/api/users/me -H "Authorization: Bearer <token>"
```

In tests, make a token with `signToken` from `src/utils/token.ts`.

## Working on a task

1. Check out your task branch: `git fetch && git checkout <branch-name>`
2. Make your changes and add or update tests.
3. Run `npm test` and `npm run typecheck` until both pass.
4. Commit and push: `git push`

Every push runs the same checks on GitHub Actions. You can see the result in
the Actions tab of your repository.

## Tips

- Throw `new HttpError(404, 'message')` to return an error response.
- Express 4 does not catch errors in `async` handlers automatically. Wrap them
  with `asyncHandler` from `src/utils/async-handler.ts`.
- All data is in `dev.db`. To start again, delete that file and run
  `npm run db:migrate`. Tests use their own file, so they never touch your data.
- Commit the new folder in `prisma/migrations` when you change the schema.
