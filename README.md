# Loga Optical

Product catalogue, appointment requests and admin dashboard for Loga Optical, Tirunelveli.
Enquiry-only site: no cart, no payments. Full plan: `docs/IMPLEMENTATION_PLAN.md`.

## Requirements
- Node.js 20.9+ and pnpm (`npm install -g pnpm`)

## Local setup (Windows PowerShell)
```powershell
pnpm install
copy .env.example .env.local
pnpm dev            # http://localhost:3000
```
The site runs without Supabase credentials. They are only needed from Phase 2.

## Scripts
| Command | Purpose |
|---|---|
| `pnpm dev` | Start dev server |
| `pnpm typecheck` | TypeScript check |
| `pnpm lint` | ESLint |
| `pnpm build` | Production build |

## Structure
```
src/app/(public)/   public pages (header + footer layout)
src/app/admin/      admin routes (login placeholder)
src/components/     ui/ (primitives), layout/, shared/
src/config/site.ts  site name, navigation, temporary category list
src/lib/            env, utils, supabase/ (server, browser clients)
```

## Images
Put photos in `public/images/` and set their paths in `src/config/images.ts`. Until set, a neutral illustration is shown.

## Store details
Set the `NEXT_PUBLIC_STORE_*`, WhatsApp and Maps values in `.env.local`. Anything left blank is hidden on the site.

## Products
Add real products to `src/config/products.ts` (interim until admin CRUD). Prices show only if set.

## Forms
Appointment and contact forms save to Supabase. Run `supabase/migrations/0001_public_forms.sql` in the Supabase SQL editor, then set the Supabase env vars. Without them the forms show a fallback message.

## Environment
Copy `.env.example` to `.env.local`. Never commit `.env.local`. The service-role key is server-only.

## Status
- [x] Phase 0: scaffold
- [x] Phase 1: design foundation, layout, placeholder routes, Supabase client structure
- [x] Phase 2: homepage
- [ ] Next phases: see implementation plan
