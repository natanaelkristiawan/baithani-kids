# AGENTS.md

Sunday-school management app (Next.js + shadcn/ui) for a church. Copy is English, taken from the mockups.

## Layout

- `app/` — Next.js App Router routes built from the mockups: `/` (public), `/sign-in`, `/sign-up`, `/dashboard`, `/attendance`, `/kids`, `/materi`, `/materi/new`, `/materi/[slug]`, `/teachers`, `/events`, `/parent`, `/parent/attendance`, `/parent/profile`, `/register-child`.
- `components/site/` — shared shell, bottom nav, filter pills, lesson art. `components/ui/` — shadcn/ui, owned code.
- `lib/data.ts` — the mock data shown on every screen (kids, lessons, teachers, events). Swap for Supabase queries, keep the shapes.
- `public/avatars/` — local avatar SVGs. No remote image hosts; keep assets local.
- `core/<screen>/code.html` — original static mockups. Reference visuals only; don't edit them.
- `core/design_9fdc20.md`, `core/sunday_school_app_design_system.md` — design spec. Tokens, colors, type, and layout rules live there; reuse them, don't invent new ones.

Commands: `npm run dev`, `npm run build`, `npm start`.

## Skills

Load these at the start of any task in this repo:

| Skill | When |
| --- | --- |
| `ponytail` | Always. Smallest complete change, no speculative code. |
| `no-ai-slop` | Always for prose, UI copy, comments, commit messages. |
| `nextjs` | Any Next.js code. Not installed here — follow "Next.js" below until it is. |
| `supabase` | Any DB, auth, or edge function work. Not installed here — follow "Supabase" below until it is. |

## Stack

Next.js App Router + TypeScript + Tailwind + shadcn/ui + Supabase. Nothing else without asking.

## Next.js

- App Router only. Server Components by default; `"use client"` only for state, effects, or browser APIs — push it to the smallest leaf that needs it.
- Data fetching and auth checks on the server. Server Actions for mutations; no client-side `fetch` to our own API routes for first paint.
- Route groups: `(app)` for signed-in screens, `(auth)` for sign in/register. Each screen from `core/` maps to one route.
- `loading.tsx` and `error.tsx` for every data route. No blank screens while waiting.
- Route handlers only for webhooks and third-party callbacks. Everything else is a Server Action.
- Images via `next/image`; fonts via `next/font`. No layout shift on the mockups' type scale.
- Follow the mockups' spacing, radius, and colors; map them to theme tokens, not literals.

## Supabase

Data lives in the hosted project (`pyjacuxihfvcocnurcuv`). `lib/data.ts` is only a read fallback when a query fails; fix the schema instead of relying on it.

- Auth: Supabase email/password. `parents.user_id` and `teachers.user_id` point at `auth.users`; the role comes from which row exists.
- Sign-up creates the user via the admin client. With `EMAIL_ACTIVATION_ENABLED=true` the account stays unconfirmed, a single-use link lands in `account_activations`, Resend sends it, and `/activate/[token]` confirms before `/sign-in`. With the flag false/unset the account is confirmed immediately and the user is signed in on sign-up.
- `SUPABASE_SERVICE_ROLE_KEY` and the Resend key (`RESEND_API_KEY`, or `NEXT_PUBLIC_SMTP` as configured on Vercel) are server-only; `lib/email.ts` and `lib/supabase/admin.ts` import `server-only` to enforce it.
- Vercel env: `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, `NEXT_PUBLIC_SMTP`, `EMAIL_ACTIVATION_ENABLED`. `NEXT_PRIVATE_TOKEN_DEPLOY` is only for applying migrations, not runtime.
- RLS enabled on every table and scoped by role: teachers read all kids/attendance, parents read their own kids, lessons/events stay public.
- Schema and seed live in `supabase/migrations/` and are applied. Add new changes as new migration files, never edit an applied one.
- Teachers and parents are separate roles in the same app — scope policies to the signed-in user and never use `using (true)` for user data.
- Schema changes go in migration files under `supabase/migrations`, not the dashboard. Migrations are append-only.
- Types from `supabase gen types typescript`, committed and regenerated after every migration; no hand-written table types.
- Server: `@supabase/ssr` with cookie-based sessions. Client components get the anon key only.
- Service-role key stays in server code and never reaches the browser bundle.
- Store dates as `timestamptz`; attendance is unique per `(kid_id, service_date)`.
- Env: `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY` public; `SUPABASE_SERVICE_ROLE_KEY` server-only. Never commit `.env*` except `.env.example`.

## UI — shadcn/ui

- Every interactive element and layout primitive comes from shadcn/ui: Button, Input, Dialog, Sheet, Tabs, Card, Badge, Avatar, Table, Form, Toast, DropdownMenu. Do not hand-roll what shadcn has.
- Use `npx shadcn@latest add <component>`; components live in `components/ui` and are owned code — edit them instead of wrapping them.
- Style through theme tokens, not per-component overrides: map the design spec's colors into CSS variables in `globals.css`, then use `bg-primary`, `text-muted-foreground`, etc.
- Radius (`--radius-sm: 8px`, `md: 16px`, `lg: 20px`, `xl: 24px`), spacing, and shadows come from tokens. No inline `style` for color or spacing.
- Tailwind utilities for layout only; keep the design system's numbers in the theme.
- Icons: `lucide-react` (shadcn default). No icon fonts.
- Forms: Server Actions; add shadcn `Form` + `react-hook-form` + `zod` when a form grows past the register-child one. Validation messages in English.
- Toasts: shadcn `Sonner`/`Toast`. No `alert()`.
- Mobile-first; mockups target phone widths. Bottom nav from `core/` on `< main`.

## Conventions

- Don't delete or restyle a mockup without being asked; treat `core/` as the visual source of truth.
- One test or assert-based self-check for non-trivial logic. Trivial edits need none.
- Short comments explain why, not what.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
