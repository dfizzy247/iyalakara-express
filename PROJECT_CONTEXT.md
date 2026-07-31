# PROJECT_CONTEXT.md

## Ìyálákàrà Express — Canonical Project Reference

**Status:** Approved, post-architecture-review. This is the single source of truth for implementation prompts.
**Full detail lives in:** `CLAUDE.md` (engineering rules), `PRD.md` (product requirements), `ARCHITECTURE.md` (technical design), `DESIGN_SYSTEM.md` (visual language). This document is a distilled summary with review corrections applied — where it conflicts with an older section of those four docs, this document wins.

---

## 1. Project Summary

A premium, mobile-first web app for ordering traditional Nigerian breakfast food (akara, bread, pap, kuli-kuli, beverages, roasted corn, market items, combos). Built in three days as an AI-assisted engineering bootcamp deliverable. Front-end only: static/mock catalog data, no backend, no auth, no database, no admin.

## 2. Product Vision

Translate the trust and warmth of the "Ìyálákàrà" (traditional akara seller) into a modern, credible ordering experience — premium without losing cultural authenticity. Primary users: busy professionals wanting fast mobile ordering, diaspora customers wanting an authentic and trustworthy presentation, and household organizers ordering across multiple categories in one session. Full personas and journey: `PRD.md` §4–5.

## 3. Approved Architecture

- **Pattern:** Next.js App Router, Server Components by default; Client Components only for genuinely interactive islands (add-to-cart, cart page, checkout form, header cart badge).
- **Routes:** `/`, `/menu`, `/menu/[category]`, `/menu/[category]/[product]`, `/cart`, `/checkout`, `/checkout/confirmation`. Category/product routes are statically generated from the mock data module.
- **State:** One Zustand store (`cart-store.ts`), persisted to `sessionStorage` via Zustand's `persist` middleware — this covers both cart contents and the last submitted order, so it survives a page refresh within a tab but clears when the tab closes. No second store. Checkout form state is local (React Hook Form), never lifted to global state.
- **No API routes in v1.** Order submission is a mock async function in `lib/services/order.ts`, isolated as the seam for a future real backend. _(Amended Day 3, 2026-07-31: a minimal, database-free API layer, `GET /api/menu`, `POST /api/orders`, `GET /api/orders/:id`, was added over this seam using Next.js Route Handlers. It reuses existing modules and adds no database, auth, or dependency. See `ARCHITECTURE.md` §3.6 Day 3 amendment and `DAY3_PRODUCTION_PLAYBOOK.md` Milestone 2.)_
- **No product variants.** Every catalog image is an independent, flat product (confirmed against the actual asset folders — e.g., Akara's four images are four separate products, not one product with four variants). No `VariantSelector` component or variant-aware pricing/cart logic.
- **Combos are fixed, non-customizable SKUs** — a single product with a static description of contents, not a bundling/configuration engine.
- Full detail: `ARCHITECTURE.md`.

## 4. Approved Design Decisions

- **Primary color:** `iyalakara-green-700` (`#1E4D3A`), sampled from the brand apron/wordmark. **Gold (`heritage-gold-*`) is never used as text/foreground color** — verified contrast against ivory/white backgrounds fails WCAG AA even for the "text-safe" shade. Gold is restricted to backgrounds (with dark text on top), icons, and borders.
- **Two-font system:** warm serif (Fraunces/Lora) for headings only; humanist sans (Plus Jakarta Sans/Inter) for all body/UI text. The brand's script wordmark is logo-only, never a UI typeface.
- **Neutrals are warm-tinted** (stone/charcoal, not blue-gray) throughout.
- **Focus rings always use green** (`iyalakara-green-700`), regardless of local surface color, guaranteeing a visible keyboard focus state everywhere.
- **Spacing/breakpoints:** Tailwind defaults, unmodified. **Border radius:** moderate throughout (never square, never pill-heavy except true pills). **Motion:** capped at 350ms, purposeful only, respects `prefers-reduced-motion`.
- **Icons:** Lucide, stroke-based, one consistent weight, always paired with a text/`aria-label` equivalent.
- Full detail: `DESIGN_SYSTEM.md`.

## 5. Folder Structure Summary

```
app/                # routes (home, menu, category, product, cart, checkout, confirmation)
components/         # layout/, product/, cart/, checkout/, ui/ (shadcn primitives)
lib/
  data/menu.ts       # typed mock catalog — single source for all products/categories
  validation/        # Zod schemas (checkout form)
  services/order.ts  # simulated order submission — future backend seam
  utils/             # formatCurrency, cn, slug helpers
store/cart-store.ts  # Zustand, persisted to sessionStorage — cart + lastOrder
types/               # Product, Category, Cart, Order types
public/images/<category>/   # product photography, relocated from repo-root folders
```
Full tree: `ARCHITECTURE.md` §3.1.

## 6. Technology Stack

Next.js (App Router), React, TypeScript, Tailwind CSS, shadcn/ui, Zustand (with `persist`), React Hook Form, Zod, Framer Motion, Lucide icons. No additional major dependency without explicit justification.

## 7. Core Features

1. Homepage / brand landing (hero, category entry points, featured combos)
2. Category-based menu browsing (`/menu`, `/menu/[category]`)
3. Product detail view (image, description, price, quantity — no variants)
4. Cart (add/update/remove, persisted for the session)
5. Checkout (delivery details, RHF + Zod validation, **read-only order summary** — editing happens only on `/cart`)
6. Order confirmation (simulated; **must handle direct/refresh access with no order present by redirecting to `/menu`**)
7. Breakfast combos as a distinct, fixed-SKU catalog section
8. Fully responsive, accessible UI per `DESIGN_SYSTEM.md`

## 8. Deferred Features (Out of Scope for This Build)

Authentication, user accounts, order history, admin dashboard, real payment processing, database/CMS, inventory management, multi-vendor support, live order tracking, notifications, product variants/customization, multi-language, multi-region/currency. Full list: `PRD.md` §7.

## 9. Implementation Priorities

1. Catalog data module (`lib/data/menu.ts`) and asset relocation to `public/images/<category>/` — everything else depends on this.
2. Browsing flow: home → menu → category → product detail (Server Components, static generation).
3. Cart store (Zustand + `persist`/sessionStorage) and add-to-cart interaction.
4. Cart page (view/update/remove).
5. Checkout form (RHF + Zod) and simulated order service.
6. Confirmation page, including the no-order fallback.
7. Accessibility and responsive pass against `DESIGN_SYSTEM.md` (focus states, contrast, touch targets, reduced motion).

## 10. Non-Negotiable Engineering Rules

- No auth, no database, no admin surface — mock data only. _(Day 3: a minimal, database-free API layer of Next.js Route Handlers over the existing mock data was added for portfolio demonstration; no database, auth, or admin was introduced. See §3 amendment.)_
- No product variant system — one image, one product.
- Single Zustand store, persisted via `sessionStorage`; no second global store.
- Gold is never used as text color; verify any new color pairing against WCAG AA before use.
- Server Components by default; Client Components only where interactivity is required.
- Reuse existing components (`ProductCard`, `AddToCartButton`, `Header`, `Footer`) before creating new ones.
- Every interactive element must be keyboard-operable with a visible focus ring; every animation must respect `prefers-reduced-motion`.
- Tech stack is fixed (Section 6); no new major dependency without justification.
- When a decision here conflicts with an older statement in `CLAUDE.md`/`PRD.md`/`ARCHITECTURE.md`/`DESIGN_SYSTEM.md`, this document is authoritative.
