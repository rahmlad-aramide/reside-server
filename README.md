# Awesome Project Build with TypeORM

Steps to run this project:

1. Run `npm i` command
2. Setup database settings inside `data-source.ts` file
3. Run `npm start` command

---

## Local database (testing)

A throwaway Postgres in Docker with seeded data, completely separate from the hosted DB.
It uses its own env file (`.env.localdb`), so your normal `.env` (with the hosted `DATABASE_URL`) is never touched.

**Requires:** Docker, Node, `npm i` done once.

### First time
```bash
cp local-db.env.example .env.localdb   # git-ignored; already created on this machine
npm run db:up                          # start Postgres on localhost:5433 (waits until healthy)
npm run db:seed                        # build schema from the entities + load seed data (safe to re-run)
npm run dev:local                      # API on http://localhost:8080 using the local DB
```
Then start the frontend (`pnpm dev` in `residebase-frontend`) — **on port 5173**, which the API's CORS allows.

### Day to day
| Command | What it does |
|---|---|
| `npm run db:up` | Start the local DB container (data persists in a Docker volume) |
| `npm run db:down` | Stop it (data kept) |
| `npm run db:reset` | **Drop everything**, recreate schema, re-seed — use this to get back to a clean known state |
| `npm run db:seed` | Create missing tables and seed only if not seeded yet |
| `npm run db:destroy` | Stop and delete the volume (all data gone; run `db:up` + `db:seed` after) |
| `npm run dev:local` | Run the API against the local DB (`ENV_FILE=.env.localdb`) |

Connect with any client: `postgresql://residebase:residebase@localhost:5433/residebase_local`.

### Seed data
All accounts use password **`Password123!`** (emails are `@example.com` because the API's validator rejects reserved TLDs like `.test`).

| Role | Email |
|---|---|
| Buyer / tenant | `buyer@example.com` (Ridwan Adeyemi) |
| Landlord | `landlord@example.com` |
| Agent | `agent@example.com` |
| Admin | `admin@example.com` |

Plus 8 properties (Lagos, Abuja/FCT, Ibadan; rent and sale), 4 favourites and 2 listing alerts for the buyer. Edit `src/scripts/seed.ts` to change it, then `npm run db:reset`.

### Notes
- **Schema comes from `synchronize`, not migrations** (there are none in the repo). The seed script does this for the local DB only and refuses to run if `DATABASE_URL` is set or `DB_HOST` isn't localhost.
- **Seed runs from compiled JS** (`tsc` then `node dist/scripts/seed.js`) because `tsx` doesn't emit the decorator metadata TypeORM needs.
- **File uploads** (KYC documents etc.) normally go to Supabase. With no `SUPABASE_URL` set (as in `.env.localdb`) they're written to `./uploads` (git-ignored) and served at `http://localhost:8080/uploads/...`.
- Port **5433** is used to avoid clashing with other Postgres containers on 5432. Change it in `docker-compose.local.yml` **and** `.env.localdb` together.
- Email, SMS, Paystack, Google/Facebook OAuth are not configured locally.

### Schema changes that need applying to a non-local database
The local DB builds its schema from the entities automatically. A database managed another way (e.g. the hosted one) needs these applied by hand:
```sql
-- listing alerts: title type + notification channels (Listing Alerts screen)
ALTER TABLE listing_alerts ADD COLUMN IF NOT EXISTS "titleType" varchar;
ALTER TABLE listing_alerts ADD COLUMN IF NOT EXISTS channels jsonb NOT NULL DEFAULT '["email"]';
-- purchase offers: extra Digital Offer form fields
ALTER TABLE purchase_offers ADD COLUMN IF NOT EXISTS "offerType" varchar;
ALTER TABLE purchase_offers ADD COLUMN IF NOT EXISTS "preferredClosing" date;
ALTER TABLE purchase_offers ADD COLUMN IF NOT EXISTS "depositAmount" bigint;
-- inspection bookings: scope + inspector (Inspection & Tour screen)
ALTER TABLE inspection_bookings ADD COLUMN IF NOT EXISTS scope jsonb;
ALTER TABLE inspection_bookings ADD COLUMN IF NOT EXISTS inspector varchar;
-- co-ownership groups: agreement terms (Co Ownership screen)
ALTER TABLE co_ownership_groups ADD COLUMN IF NOT EXISTS agreement jsonb;
-- community notices: category (Event/Info/Newsletter/Urgent) for the tenant notice board
ALTER TABLE community_notices ADD COLUMN IF NOT EXISTS category varchar;
-- users: emergency contact (tenant dashboard)
ALTER TABLE users ADD COLUMN IF NOT EXISTS "emergencyContact" jsonb;
```

Other backend notes: `GET /conversations/legal-advisor` chats with the user whose email is `LEGAL_ADVISOR_EMAIL` (env), else the oldest admin account. Make sure one exists in production.
`GET /payments/tax-summary?year=YYYY` is now implemented (totals per payment type for the signed-in tenant). `GET /leases/:id` now also returns `landlord` and `application.agent`.
Tenant seed data (lease, payments, maintenance, notices, wallet, bank accounts, autopay) is created for `buyer@example.com`; all tenant-app money is in kobo.

New this round: `POST /applications/:id/submit` (draft -> submitted; requires gov_id, income_proof and headshot documents; the backend previously had no way to submit a draft). Move-in/out room endpoints now return each room's `photos`. No new columns.
Seed: rental properties now store `basePrice` in kobo as an annual rent; the non-leased rentals each have an available unit (monthly rent = basePrice/12) so the application flow can be tried (e.g. "Studio Apartment").

Landlord round: `/landlord/dashboard` returns rent-roll figures; `/landlord/tenants` annotates each lease with `rentStatus` ("paid" | "due" | "overdue") and `dueDay`; `/landlord/payouts` includes tenant/lease/unit/property; applications list/get include `tenant` (+ `employment`, `documents` for non-tenants); leases list includes `tenant`; move-out rooms include `photos`. No new columns. Seed adds a landlord rent roll (5 leases, 3 pending applications, a move-out comparison, chats).

Seller round: new `GET /sale-listings/mine` and `GET /sale-listings/mine/offers` (seller dashboard), new `GET /properties/:id/floor-plans`, accepting an offer when another is already accepted on the same listing now returns 409. No new columns. Seed adds comparable sales, competing offers, a sold listing and property photos.

Agent round: new `GET /agent/open-applications` and `GET /agent/clients`; `/agent/dashboard` adds listing/landlord/city counts, `newApplications` and a 6 month commission `trend`; `/agent/commissions` now includes lease, property, unit, landlord and tenant. No new columns. Seed adds agent assignments and commissions.

## Production / Dokploy
Dockerfile, `/health`, migrations (`npm run migrate`, auto-run on container start), `npm run admin:create`, helmet and an auth rate limit were added. See `../DEPLOYMENT.md` for the full checklist and env vars.

Also: `npm run schema:diff` (prints/applies SQL to bring an older database in line with the entities), and `ADMIN_EMAIL`/`ADMIN_PASSWORD` env vars bootstrap an admin during `npm run migrate` when none exists.
