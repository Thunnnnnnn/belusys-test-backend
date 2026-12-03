# Belusys test backend

NestJS backend configured with TypeORM and MySQL. Requires Node.js 22 or later,
npm, and a MySQL server. Docker Compose can be used to start a local MySQL server.

## Setup

```sh
npm install
cp .env.example .env
docker compose up -d --wait
npm run start:dev
```

Alternatively, configure the `DB_*` values in `.env` for an existing MySQL
server and create the database beforehand. The sample passwords are only for
local development. Do not commit `.env` or use those passwords in production.
When using Docker, MySQL's database and user settings are applied only when its
data volume is first initialized.

The API listens on `http://localhost:3000` by default; `GET /` returns
`Hello World!`. Set `PORT` to change the HTTP port. The application requires a
working database connection to start.

TypeORM automatically loads entities registered through `TypeOrmModule.forFeature`.
Automatic schema synchronization is disabled; use migrations for schema changes.

## Verification

```sh
npm run build
npm test
npm run test:e2e
npm run test:mysql
```

The e2e test uses a mock database connection for the HTTP route. `test:mysql`
requires the configured MySQL server and checks both `SELECT 1` and the HTTP
route using the actual TypeORM connection.
