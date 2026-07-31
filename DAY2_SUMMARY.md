# Day 2 Summary — Building Like an Engineer

## Status

All five milestones from `DAY2_IMPLEMENTATION_PLAYBOOK.md` are complete. The app is a working, fully click-through Next.js application: browse the menu, add to cart, check out, and land on a confirmation screen, entirely on mock data with no backend. `lint` and `tsc --noEmit` are both clean. **Nothing is committed yet.**

Point a fresh Day 3 session at this file (and `PROJECT_CONTEXT.md` for the underlying architecture/design rules) to pick up where Day 2 left off.

---

## Stack actually installed

Next.js 16.2.12 (App Router, Turbopack), React 19.2.4, TypeScript, Tailwind CSS v4 (CSS-first config in `app/globals.css`, no `tailwind.config.js`), shadcn/ui (style `base-nova`, built on `@base-ui/react`, not Radix), Zustand 5, React Hook Form 7, Zod 4, Framer Motion 12, Lucide icons.

**Important for Day 3:** several of these are newer major versions than typical training-data assumptions cover. Concretely hit this session:

- Next.js 16 route `params`/`searchParams` are now `Promise<{...}>` and must be `await`ed (confirmed against `node_modules/next/dist/docs`, not assumed).
- Zod 4 changed internals, but the `.min(n, "message")` shorthand still works.
- shadcn's current CLI defaults to a `@base-ui/react`-based primitive layer, not Radix.

Verify against the installed `node_modules` (or that package's own docs/types) before assuming an API in this repo — don't rely on training-data defaults for these specific packages.

---

## What was built, per milestone

**M1 — Homepage.** Scaffolded the project; built `lib/data/menu.ts` (8 categories, 30 products, no product variants per `PROJECT_CONTEXT.md`); `Header`/`Footer`/`ProductCard`; homepage sections (Hero, CategoryGrid, FeaturedFoods, Story, Testimonials, Cta). Design tokens from `DESIGN_SYSTEM.md` wired into `app/globals.css` via Tailwind v4's `@theme`.

**M2 — Ordering Experience.** `/menu` (client-side search + category-filter chips over the static catalog, no new route/backend), `/menu/[category]`, `/menu/[category]/[product]` — all three statically generated via `generateStaticParams` with `notFound()` for invalid slugs. `QuantityStepper` and `AddToCartButton` were built here but left intentionally inert (no cart yet existed).

**M3 — Shopping Cart.** One Zustand store (`store/cart-store.ts`), persisted to `sessionStorage`, no second store. Cart drawer (`CartTrigger`, opens from the header icon) plus a full `/cart` page. Wired M2's `AddToCartButton` to the store's `addItem`.

**M4 — Checkout.** `CheckoutForm` (React Hook Form + Zod, visible labels, real `aria-invalid`/`aria-describedby`/`role="alert"` errors), read-only `OrderSummary`, a Paystack-*styled* but fully simulated `SubmitOrderButton` (no SDK, no keys, no network call — resolves via the mock `lib/services/order.ts`). `/checkout/confirmation` implements the "no order → redirect to `/menu`" fallback from `PROJECT_CONTEXT.md` §7, with a `useCartHasHydrated` guard to avoid a false-negative redirect caused by `sessionStorage` rehydrating asynchronously.

**M5 — Application Polish.** Consolidated 30 duplicated focus-ring class strings (spread across 18 files) into two Tailwind `@utility` classes (`focus-ring`, `focus-ring-inverted`) in `globals.css`. Fixed one real 44px touch-target violation (menu filter chips were `h-9`). Added a global `prefers-reduced-motion` CSS fallback plus `useReducedMotion()` guards in the two new Framer Motion pieces (add-to-cart feedback animation, cart-drawer slide/fade). Added `priority` prop plumbing through `ProductCard`/`ProductGrid` to fix an LCP warning on the first above-the-fold product image.

---

## Real bugs found and fixed during verification (not pre-planned)

1. **Cart drawer rendered squashed inside the header's 64px bar** instead of covering the viewport. Root cause: `Header` has `backdrop-blur` (`backdrop-filter`), which per the CSS spec creates a new containing block for `position: fixed` descendants — so the drawer's "fixed to viewport" overlay was actually fixed relative to the 64px header. This bug existed since M3; it was only caught visually in M5 once screenshots started working reliably. **Fixed** by portaling the drawer to `document.body` via `createPortal` — the standard pattern for this exact class of bug. Verified via computed styles (drawer height now matches `window.innerHeight` exactly).
2. **React hydration console warning** (`cz-shortcut-listen` attribute on `<body>`). Root cause: the ColorZilla Chrome extension injects that attribute after page load; confirmed via diffing raw server-rendered HTML (attribute absent) against the live DOM (attribute present) — not an app bug. **Fixed** with `suppressHydrationWarning` on the `<body>` element in `app/layout.tsx`, scoped to that one node only.

---

## Deviations from the original planning docs (with reasoning)

- **Milestone 4's original brief** called for real "Paystack Test Mode Integration." This contradicted `PRD.md` §7 (no real payment processing) and `ARCHITECTURE.md` Decision #5 (no API routes). Resolved with the user's explicit sign-off before building: checkout stays fully simulated, Paystack-*styled* UI only.
- **Added a confirmation page to M4** even though the playbook's own M4 task table omitted it — `PRD.md` FR-8 and `ARCHITECTURE.md` §1.7 both require one, and checkout has nowhere to go without it.
- **No `VariantSelector` was built.** `ARCHITECTURE.md`'s Product Detail component list still names one, but `PROJECT_CONTEXT.md` §3 already supersedes that (no product variants, every catalog image is an independent product) — the newer, authoritative doc was followed.

---

## Known caveat — not fully resolved

The two Framer Motion interactions (add-to-cart feedback animation, cart-drawer slide) were checked via the browser automation tool, but that tool's tab ran with `document.visibilityState: "hidden"` for this entire session (never OS-focused), which suspends `requestAnimationFrame` — the engine Framer Motion runs on. Both animations were confirmed to reach the correct final state and settle correctly, but smooth mid-transition playback was never directly observed. **Worth a 30-second manual check** in a real, focused browser tab before considering this fully verified.

---

## Repo state at end of Day 2

- All Day 2 files are staged (`git status` shows `A`) but **nothing has been committed**.
- `Oluremi-Tinubu-Iyalakara-Express-Portrait.png` shows as deleted — pre-existing from Day 1, unrelated to Day 2 work, left untouched.
- `npm run lint` and `npx tsc --noEmit` are both clean.
- Dev server: `npm run dev` (Turbopack) → `http://localhost:3000`.

---

## Suggested Day 3 starting point

Day 3's scope isn't defined in any existing doc — `PRD.md`, `ARCHITECTURE.md`, `DESIGN_SYSTEM.md`, and the playbook only cover through Day 2's five milestones. Before starting Day 3 work, decide explicitly what it should cover. Candidates, roughly in likely priority order:

1. **Manual QA pass**: the Framer Motion caveat above, plus a real cross-device/responsive check (this session's browser tool could show desktop widths but couldn't reliably force a mobile viewport).
2. **Commit and push** the Day 2 work (currently staged, uncommitted).
3. Accessibility pass with a real screen reader (this session verified markup/ARIA correctness programmatically, not by ear).
4. Deployment (Vercel or similar), if that's in scope for the bootcamp.
5. A written retrospective/README for the finished project, if the bootcamp wants one.
