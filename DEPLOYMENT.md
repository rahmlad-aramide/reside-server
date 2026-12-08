# Deployment TODO (Dokploy: backend and frontend as two separate applications)

Both apps are deployed from their own folder, so create **two Applications** in one Dokploy project (e.g. `residebase`), plus a Postgres database.
Placeholders: `api.example.com` (backend domain) and `app.example.com` (frontend domain). Replace with yours.

## 0. Code gaps (all done)

- [x] **Repo layout**: `residebase-server/` and `residebase-frontend/` deploy as two Applications. Point each at its own repo, or the same repo with Build Path `/residebase-server` / `/residebase-frontend`.
- [x] **`dist/` removed from git** and ignored. Dokploy builds it.
- [x] **Schema**: `src/migrations/*-InitialSchema.ts` creates every table (and the `uuid-ossp` extension). Verified on an empty DB and checked for drift (a second generate finds no changes). The server image **runs pending migrations on every start** (`RUN_MIGRATIONS=false` to skip). Manual: `npm run migrate`.
  - After changing any entity, create a migration: start a *clean-schema* DB at the previous state, then `npm run migration:generate -- src/migrations/<Name>` and commit it. Never rely on `synchronize` in production.
  - Do not run `db:seed` / `db:reset` against production (they wipe data).
- [x] **First admin**: `npm run admin:create` (compiled: `node dist/scripts/create-admin.js`) with `ADMIN_EMAIL`, `ADMIN_PASSWORD` (min 12 chars), optional `ADMIN_FIRST_NAME`, `ADMIN_LAST_NAME`. Re-running promotes an existing user; add `ADMIN_RESET_PASSWORD=true` to also reset the password. In Dokploy open the backend **Terminal** and run:
  `ADMIN_EMAIL=you@x.com ADMIN_PASSWORD='long-password' node dist/scripts/create-admin.js`
- [x] **Health**: `GET /health` returns 200 `{"status":"ok"}` when the DB answers, 503 otherwise. The image has a Docker `HEALTHCHECK` on it.
- [x] **Dockerfiles**: `residebase-server/Dockerfile` (multi-stage, non-root, node 22) and `residebase-frontend/Dockerfile` (pnpm build, nginx with SPA fallback and asset caching). Both built and run locally.
- [x] **Hardening**: `helmet` and a rate limit on `/v1/auth/*` (100 requests / 15 min / IP, `trust proxy` set for Traefik).
- [x] **Uploads**: Supabase in production, or set `LOCAL_UPLOADS=true` and mount a persistent volume at `/app/uploads` (the container runs as user `node`; make the volume writable by uid 1000). Files are served at `BASE_URL/uploads/...`.
- [ ] **You still need to**: commit the new files and the `dist/` removal, rotate any real secret from the old `.env`, and keep `.env` files out of git.

## Render (temporary host)

The same code runs on Render (no Docker needed).

- **Build command:** `npm install && npm run build`
- **Start command:** `npm run migrate && npm start`
- **Health check path:** `/health`. The server now binds its port before the database connects, so Render's port scan succeeds; `/health` returns 503 until the DB answers.
- **Env vars:** same table as section 2 (`NODE_ENV=production`, `ALLOWED_ORIGINS`, `JWT_*`, `SESSION_SECRET`, DB settings, Supabase, Paystack, ...). `HOST`/`PORT` can be left unset (Render sets `PORT`).
- **First admin without a shell** (Render free has no shell): set `ADMIN_EMAIL` and `ADMIN_PASSWORD` (12+ chars) on the service. `npm run migrate` creates the admin on the next start **only if no admin exists**. Remove both variables afterwards. Alternative from your machine: `DATABASE_URL=<hosted url> ADMIN_EMAIL=.. ADMIN_PASSWORD=.. node dist/scripts/create-admin.js` after `npm run build`.
- **Existing hosted database** (tables made earlier by `synchronize` / the old seed, no migration history): the first `npm run migrate` detects this and *baselines* (records the initial migration without running it). That does not add columns the entities gained since. Run `npm run schema:diff` (prints the SQL, changes nothing), review it, then `APPLY=yes npm run schema:diff`. From your machine: `DATABASE_URL=<hosted url> npm run schema:diff` after `npm run build`. Take a backup first.
- Render free services sleep after inactivity; the first request after that can take about a minute.

### Troubleshooting: `(ENOTFOUND) tenant/user postgres.<ref> not found`
That message comes from the **Supabase pooler**, not from the app: it does not recognise the user/project in your connection string. Check, in order:
1. The Supabase project is **not paused** (free projects pause after a week of inactivity; restore it in the dashboard).
2. Copy the string again from Supabase, **Connect > Session pooler** (host like `aws-0-<region>.pooler.supabase.com`, port 5432, user `postgres.<project-ref>`). A wrong **region in the host** gives exactly this error. Do not use the direct `db.<ref>.supabase.co` host: it is IPv6-only and Render cannot reach it.
3. The password belongs to this project; if it contains `@ : / # ?` it must be URL-encoded inside `DATABASE_URL`, or use the separate `DB_*` variables instead.
4. `DATABASE_URL` is set in Render's Environment tab (the log line `injected env (0) from .env` only means there is no `.env` file, which is normal on Render).

## 1. Postgres (Dokploy database service)

- [ ] Create a **Postgres 17** database in the project (match `docker-compose.yml`).
- [ ] Note the **internal host** (service name), port 5432, user, password, db name. Use the internal host so the DB is **not exposed publicly**.
- [ ] Turn on scheduled **backups** (Dokploy: Backups tab, with an S3 destination).
- [ ] The schema is created by the migration when the backend first starts. Then create the admin (section 0). The seed users must not exist in production.
- [ ] Redis: the code reads `REDIS_*` but nothing in `src` imports a Redis client, so it is **not needed** now.

## 2. Backend application (`residebase-server`)

**Source / build**
- [ ] Provider: Git, branch `main`, Build Path `/residebase-server` if a monorepo.
- [ ] Build type: Nixpacks/Railpack or Dockerfile.
  - Install: `npm ci`
  - Build: `npm run build` (runs `tsc -p .`; output `dist/`)
  - Start: `npm start` (`node dist/server.js`)
  - Node 22 or newer (the code uses `.ts` import specifiers rewritten by `tsc`, so keep the TypeScript version from `package-lock.json`).
- [ ] Container port: **8080** (`PORT` env, default 8080).
- [ ] Healthcheck path: `/health`.

**Environment variables** (Dokploy: Environment tab)

| Variable | Value / note |
|---|---|
| `NODE_ENV` | `production` |
| `PORT` | `8080` |
| `HOST` | `0.0.0.0` |
| `BASE_URL` | public API URL, `https://api.example.com` |
| `ALLOWED_ORIGINS` | **frontend origin(s), comma separated**, e.g. `https://app.example.com` (exact, no trailing slash). Missing this = every browser request fails CORS. |
| `DB_HOST` `DB_PORT` `DB_USERNAME` `DB_PASSWORD` `DB_NAME` | from the Dokploy Postgres service (internal host). Or `DATABASE_URL`. |
| `DB_SSL` | `false` for the internal Dokploy DB, `true` for a managed external DB. Note: `DATABASE_URL` always forces SSL, so prefer the `DB_*` form for the internal DB. |
| `JWT_SECRET`, `JWT_REFRESH_SECRET`, `SESSION_SECRET` | long random values (`openssl rand -hex 48`), all different |
| `JWT_ACCESS_EXPIRES_IN`, `JWT_REFRESH_EXPIRES_IN` | optional (`15m`, `7d`) |
| `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, `SUPABASE_STORAGE_BUCKET` | required for uploads in production |
| `PAYSTACK_SECRET_KEY`, `PAYSTACK_PUBLIC_KEY` | **live** keys when ready; test keys on staging. Payments/wallet/escrow deposits don't work without them. |
| `EMAIL_HOST`, `EMAIL_PORT`, `EMAIL_USER`, `EMAIL_PASS` | SMTP (port 465 default) |
| `GEMINI_API_KEY` | if the AI/legal-advice features are used |
| `GOOGLE_CLIENT_ID/SECRET`, `FACEBOOK_APP_ID/SECRET` | optional (OAuth routes are stubs; the frontend buttons are disabled) |
| `SMS_PROVIDER_API_KEY` | optional |
| `RUN_MIGRATIONS` | optional, `false` to skip auto-migrate on start |
| `LOCAL_UPLOADS` | optional, `true` to store uploads on a volume instead of Supabase |
| `REDIS_*` | not needed |

**Domain / network**
- [ ] Domains tab: host `api.example.com`, container port 8080, HTTPS on, certificate **Let's Encrypt**.
- [ ] DNS: A record `api` pointing to the Dokploy server IP.
- [ ] Do not publish a host port; let Traefik route to the container.
- [ ] Paystack dashboard: set the webhook/callback URL to the API domain (check the payment route for the exact path).

**Verify**
- [ ] `https://api.example.com/docs` loads; `GET /v1/properties` returns 200.
- [ ] Logs show the DB connected with no TypeORM errors.

## 3. Frontend application (`residebase-frontend`)

- [ ] Provider: Git, Build Path `/residebase-frontend`.
- [ ] Build type: **Dockerfile** (context `/residebase-frontend`). It runs `pnpm build` and serves `dist/` with nginx on port **80**, with the SPA fallback already configured (`nginx.conf`).
- [ ] **Build Arg** (Vite inlines it at build time, so a runtime env var is not enough): `VITE_API_URL=https://api.example.com/v1`. Changing it requires a rebuild.
- [ ] Container port **80**.
- [ ] Domains tab: `app.example.com`, HTTPS + Let's Encrypt, and DNS A record `app`.
- [ ] Add that exact origin to the backend `ALLOWED_ORIGINS`, then redeploy/restart the backend.

## 4. Order of first deploy

1. [ ] Postgres up.
2. [ ] Backend deployed with all env vars (migrations run on start); check `/docs` and `/health`; create the admin.
3. [ ] Frontend deployed with `VITE_API_URL`; open it, register, log in.
4. [ ] Update `ALLOWED_ORIGINS` if the frontend domain changed; restart backend.
5. [ ] Smoke test: register, login, browse properties, upload an image (Supabase), make a test payment (Paystack test keys).
6. [ ] Create the first admin user and approve a landlord KYC.

## 5. Ongoing

- [ ] Enable **Auto Deploy** (webhook from the git provider) per app, or deploy manually.
- [ ] Set up a separate **staging** project (own DB, Paystack test keys) before production changes.
- [ ] Schema changes: ship a migration with each entity change (section 0). It runs automatically on the next deploy.
- [ ] Persistent volume for `/app/uploads` is only needed with `LOCAL_UPLOADS=true`.
- [ ] Monitoring: Dokploy logs and alerts, plus an uptime check on `/health`.
