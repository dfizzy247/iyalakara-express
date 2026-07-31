# Day 2 Implementation Playbook

## Ìyálákàrà Express

**Theme:** Building Like an Engineer
**Duration:** Day 2 of 3 (bootcamp build day)
**Goal of the Day:** Take the five approved planning documents from Day 1 and produce a working, navigable, ordering-capable application, milestone by milestone, without violating any approved architecture or design decision.

This is an internal engineering execution playbook, not a tutorial. It sequences implementation into five milestones, each following a fixed engineering workflow, so that AI-assisted development stays disciplined, reviewable, and traceable back to the approved source documents.

---

## Project Overview

**Day 1** produced five approved documents: `CLAUDE.md` (engineering rules), `PRD.md` (product requirements), `ARCHITECTURE.md` (technical design), `DESIGN_SYSTEM.md` (visual language), and `PROJECT_CONTEXT.md` (canonical distilled reference, authoritative where it conflicts with the other four). Product photography was relocated from repo-root folders into `public/images/<category>/`, matching `ARCHITECTURE.md` §3.1. No application code exists yet.

**Day 2** covers everything from initial scaffold to a feature-complete, polished front end: project setup, homepage, browsing and product discovery, cart, checkout, and an accessibility/motion polish pass. Each milestone is implemented, tested, and committed independently before the next begins.

**Expected outcome by end of day:** a mobile-first, accessible, front-end-only ordering experience that runs the full journey defined in `PRD.md` §5, browse, select, review cart, checkout, confirmation, entirely on mock data, with no backend, auth, or real payment processing. The repository is committed and pushed, ready for Day 3.

---

## Pre-Implementation Checklist

Complete before starting Milestone 1.

- [ ] Install dependencies (`npm install` or equivalent) and confirm a clean install with no peer-dependency errors.
- [ ] Verify git status is clean (no unrelated uncommitted changes) before starting new work.
- [ ] Run linting and confirm zero errors on the current baseline.
- [ ] Start the development server.
- [ ] Verify the application loads in a browser without console errors or warnings.

---

## AI Collaboration Rules

Execution rules for working with Claude Code throughout Day 2:

| Rule | Why it matters |
|---|---|
| Read existing project documentation first | Every prompt should be grounded in `PROJECT_CONTEXT.md` and the four source docs, not assumptions. |
| Respect the approved architecture and design system | Decisions in `ARCHITECTURE.md` and `DESIGN_SYSTEM.md` are stable; deviating silently breaks consistency and trust in the plan. |
| Implement only one milestone at a time | Keeps changes reviewable and testable; prevents partially-finished, hard-to-debug states. |
| Explain important architectural decisions briefly | Reinforces the "why," not just the "what," per `CLAUDE.md`'s engineering workflow. |
| Reuse existing components whenever possible | `ProductCard`, `AddToCartButton`, `Header`, and `Footer` are shared across routes by design; new one-off variants add maintenance cost. |
| Avoid unnecessary dependencies | The tech stack is fixed per `CLAUDE.md` §Tech Stack; a new dependency needs explicit justification. |
| Keep prompts focused on the current milestone | Broad, multi-milestone prompts produce code that is harder to review and test in isolation. |
| Review generated code before accepting it | AI-generated code is a draft until a human (or a review pass) confirms it matches the requirement and the design system. |
| Test every completed milestone before continuing | Prevents defects from compounding across milestones. |
| Commit only after a logical milestone is complete | Keeps git history meaningful and bisectable; matches the "Recommended Git Commit" defined per milestone below. |

---

## Engineering Workflow

Repeat this sequence for every feature or task within a milestone. It extends `CLAUDE.md`'s five-step workflow (Understand, Plan, Review, Implement, Verify) with explicit Test and Commit steps for Day 2 execution discipline.

```text
Understand
    ↓
Plan
    ↓
Review
    ↓
Implement
    ↓
Test
    ↓
Verify
    ↓
Commit
```

| Step | Purpose |
|---|---|
| **Understand** | Confirm the feature's purpose, where it fits in the app, and the user problem it solves, per `PRD.md`. |
| **Plan** | Describe architecture, components, data flow, state ownership, accessibility, responsiveness, and performance considerations before writing code. |
| **Review** | Critically evaluate the plan for unnecessary complexity, UX or accessibility concerns, and performance risk. Simplify before implementing. |
| **Implement** | Write production-ready, typed, accessible code following the approved architecture and design system. |
| **Test** | Exercise the feature directly (functional, responsive, accessibility) rather than assuming correctness. |
| **Verify** | Confirm edge cases, empty states, and error states behave as specified. |
| **Commit** | Record the completed, tested milestone work with a Conventional Commit message. |

---

# Milestones

## Milestone 1 — Homepage

### Goal

Build the marketing homepage that establishes brand trust and premium positioning, and serves as the entry point into the menu, per `ARCHITECTURE.md` §1.1.

### Dependencies

- Next.js App Router project scaffolded (TypeScript, Tailwind CSS, shadcn/ui installed and configured with the tokens in `DESIGN_SYSTEM.md` §16).
- `lib/data/menu.ts` exists as the typed mock catalog module (`ARCHITECTURE.md` §3.1, Implementation Priority 1 per `PROJECT_CONTEXT.md` §9).
- Product and brand imagery available under `public/images/<category>/` and `public/images/brand/`.

Because nothing is scaffolded yet, the first task below covers project setup. This is treated as part of Milestone 1 rather than a separate milestone, to keep the five-milestone structure intact.

### Tasks

| Task | Objective | Requirements | Acceptance Criteria |
|---|---|---|---|
| Project scaffold | Stand up the Next.js App Router project with the approved stack. | TypeScript, Tailwind CSS, shadcn/ui, Zustand, React Hook Form, Zod, Framer Motion installed per `CLAUDE.md` §Tech Stack; folder structure matches `ARCHITECTURE.md` §3.1; Tailwind theme tokens match `DESIGN_SYSTEM.md` §16. | `npm run dev` serves a working app with the approved color/type tokens available; no extra dependencies beyond the approved stack. |
| Catalog data module | Create `lib/data/menu.ts` as the single source of catalog data. | Typed per `types/product.ts`; covers all eight categories (`PRD.md` §1 table); no product variants (`PROJECT_CONTEXT.md` §3). | Importing the module gives every category, product, image path, and price used elsewhere in the app. |
| Hero | Communicate premium positioning immediately on load. | Uses approved brand photography from `public/images/brand/`; heading uses `font-heading` (Fraunces/Lora); CTA into `/menu`. | Loads above the fold on a 360px viewport; CTA is keyboard-operable with a visible focus ring. |
| Categories | Give a scannable entry point into all eight catalog categories. | `CategoryGrid` component (`ARCHITECTURE.md` §1.1); links to `/menu/[category]`; 1 column mobile, scaling per `DESIGN_SYSTEM.md` §8. | All eight categories are present and link correctly; touch targets meet 44×44px minimum. |
| Featured Foods / Combos | Highlight high-visibility items, including breakfast combos as a distinct offering (`PRD.md` §6). | Reuses `ProductCard`; combos treated as regular catalog items, not a separate bundling mechanism (`PRD.md` Engineering Decision #3). | Featured items render from `lib/data/menu.ts`, not hardcoded data; `ProductCard` is reused, not duplicated. |
| Story | Convey brand heritage and warmth (`DESIGN_SYSTEM.md` §1). | Short narrative section using body typeface; imagery from `public/images/brand/`. | Section is legible at 16px minimum body size; no gold text on ivory background (`DESIGN_SYSTEM.md` §2 accessibility flag). |
| Testimonials | Reinforce trust for diaspora and first-time customers (`PRD.md` Persona 2). | Static mock testimonial content (no backend); presentational component only. | Renders correctly at all breakpoints; no layout shift on load. |
| Call-to-Action | Convert homepage visitors into menu browsers. | Reuses the primary button style (`iyalakara-green-700` background); links to `/menu`. | Visible without scrolling on common mobile viewports; keyboard-operable. |

### Testing

- **Functional:** every section renders with real data from `lib/data/menu.ts`; all links navigate correctly; no placeholder/lorem content remains.
- **Responsive:** verify at 360px, 640px, 768px, 1024px, 1280px per `DESIGN_SYSTEM.md` §9.
- **Accessibility:** heading order has no skipped levels; all images have descriptive alt text (`DESIGN_SYSTEM.md` §15); keyboard tab order follows visual order; contrast checked against `DESIGN_SYSTEM.md` §2 flag on gold usage.

### Recommended Git Commit

```
feat(homepage): scaffold app and build homepage with hero, categories, featured items, story, and CTA
```

### Before Moving On

- [ ] Feature behaves as expected
- [ ] No console errors
- [ ] Lint passes
- [ ] Responsive on common screen sizes (360px–1280px)
- [ ] Keyboard accessible, visible focus rings throughout
- [ ] `lib/data/menu.ts` is the single source of all rendered catalog data
- [ ] Ready for commit

---

## Milestone 2 — Ordering Experience

### Goal

Build the product browsing experience: menu overview, category pages, search/filtering, and product detail, per `ARCHITECTURE.md` §1.2–1.4.

### Dependencies

- Milestone 1 complete (`lib/data/menu.ts`, project scaffold, reusable `ProductCard`).

### Tasks

| Task | Objective | Requirements | Acceptance Criteria |
|---|---|---|---|
| Menu overview (`/menu`) | Give a single browsable view of all categories. | `CategorySection` per category, each rendering `ProductCard[]` (`ARCHITECTURE.md` §1.2); Server Component, statically rendered. | All eight categories and their products are listed; page requires no client JavaScript to render the catalog. |
| Category page (`/menu/[category]`) | List all products within one category. | Dynamic route generated from `lib/data/menu.ts` category slugs (`ARCHITECTURE.md` §3.2); `ProductGrid` + `ProductCard`. | Each of the eight category slugs resolves to a page listing only that category's products. |
| Search | Let users find a product by name without leaving the browsing flow. | Client-side filter over the static catalog data; no new route, no backend call (`ARCHITECTURE.md` §3.6, no API routes). | Typing a query narrows visible products in real time; empty results show a clear empty state, not a blank screen. |
| Category filters | Let users narrow a view (e.g., on `/menu`) without a full page navigation. | Client-side filtering over `lib/data/menu.ts`; state is local to the component, not lifted to a global store (`ARCHITECTURE.md` §3.4). | Filter selection updates the visible grid without a full page reload. |
| Product detail (`/menu/[category]/[product]`) | Give full detail on one product to support an informed add-to-cart decision. | Dynamic route generated from category + product slugs; `ProductImage`, `ProductInfo`, `QuantityStepper`, `AddToCartButton`. **No variant selector**: `PROJECT_CONTEXT.md` §3 supersedes `ARCHITECTURE.md`'s original component list and confirms every catalog image is an independent product, not a variant of another. | Page renders image, name, description, price, and a quantity stepper; no spice-level/pack-size variant control is present anywhere. |

### Testing

- **Functional:** every category and product slug resolves; search and filters narrow results correctly and recover cleanly from zero-result states.
- **Responsive:** product grids collapse to 1 column mobile, scaling to 2/3/4 columns per `DESIGN_SYSTEM.md` §8.
- **Accessibility:** search input has a visible label (not placeholder-only, `DESIGN_SYSTEM.md` §15); filter controls are keyboard-operable; product images have descriptive alt text.

### Recommended Git Commit

```
feat(menu): add menu overview, category pages, search, filters, and product detail views
```

### Before Moving On

- [ ] Feature behaves as expected
- [ ] No console errors
- [ ] Lint passes
- [ ] Responsive on common screen sizes
- [ ] Keyboard accessible, including search and filter controls
- [ ] No variant selector present on product detail
- [ ] Ready for commit

---

## Milestone 3 — Shopping Cart

### Goal

Implement the ordering workflow: persistent cart state, a quick-access cart drawer, and a full cart page, per `ARCHITECTURE.md` §1.5 and §3.4.

### Dependencies

- Milestone 2 complete (`AddToCartButton` has products to act on).

### Tasks

| Task | Objective | Requirements | Acceptance Criteria |
|---|---|---|---|
| Zustand store (`store/cart-store.ts`) | Own cart state across routes without prop-drilling. | Single global store, persisted to `sessionStorage` via `persist` middleware, covering cart contents (`PROJECT_CONTEXT.md` §3, §10); no second global store. | Adding an item from any route updates the header cart badge and cart page; cart survives a page refresh within the same tab and clears on tab close. |
| Cart drawer | Give a one-click, no-navigation view of cart contents from anywhere in the app. | Client Component; reads directly from `cart-store.ts`; supports quantity update and removal inline. | Opens from the header cart icon on every page; updates reflect immediately in both the drawer and the header badge. |
| Cart page (`/cart`) | Let the user fully review and adjust the order before checkout. | `CartList` → `CartItem[]`, `CartSummary`, `EmptyCartState` (`ARCHITECTURE.md` §1.5); blocks progression to checkout when empty. | Quantities update and items remove correctly; running subtotal recalculates on every change (FR-5); checkout is unreachable from an empty cart. |

### Testing

- **Functional:** add, update, and remove items from multiple entry points (product detail, drawer, cart page); confirm the subtotal is always correct.
- **Responsive:** drawer behaves correctly on mobile (full-height or bottom-sheet pattern) and desktop.
- **Accessibility:** cart count/total changes are announced via a polite live region (`DESIGN_SYSTEM.md` §15); remove controls have accessible labels, not icon-only; quantity steppers are keyboard-operable.

### Recommended Git Commit

```
feat(cart): add persisted Zustand cart store, cart drawer, and cart page
```

### Before Moving On

- [ ] Feature behaves as expected
- [ ] No console errors
- [ ] Lint passes
- [ ] Responsive on common screen sizes
- [ ] Keyboard accessible; cart updates announced to screen readers
- [ ] Cart persists across a page refresh and clears on tab close
- [ ] Ready for commit

---

## Milestone 4 — Checkout

### Goal

Allow users to complete a simulated order: delivery details form, validation, and a payment step, per `ARCHITECTURE.md` §1.6 and `PRD.md` §6.

**Scope note:** the original milestone brief called for "Paystack Test Mode Integration." A real payment gateway integration, even in test mode, contradicts three approved decisions: `PRD.md` §7 lists real payment processing as explicitly out of scope, `PRD.md` Engineering Decision #2 states checkout ends in a simulated confirmation screen rather than a transaction, and `ARCHITECTURE.md` Decision #5 states no API routes exist in this build (real payment verification normally requires a server-side call). This milestone therefore implements a **Paystack-styled payment step that is fully simulated**: visually consistent with a real payment card/button, but resolved entirely through the existing mock `lib/services/order.ts` flow. No SDK, no API keys, no network call, no new dependency.

### Dependencies

- Milestone 3 complete (checkout reads the cart from `cart-store.ts` for its order summary).

### Tasks

| Task | Objective | Requirements | Acceptance Criteria |
|---|---|---|---|
| Checkout form | Collect delivery details before order submission. | React Hook Form, local component state only, not lifted to global state (`ARCHITECTURE.md` §3.4); fields: name, address, phone (`PRD.md` §5). | Form renders with visible labels (not placeholder-only); single-column layout at all breakpoints (`DESIGN_SYSTEM.md` §8). |
| Validation | Prevent submission of incomplete or malformed delivery details. | Zod schema in `lib/validation/`, satisfying FR-7; errors announced via `aria-live="polite"` and linked via `aria-describedby` (`DESIGN_SYSTEM.md` §15). | Submitting invalid input blocks submission and surfaces field-level errors; errors are announced to screen readers. |
| Order summary | Let the user review the order before submitting. | Read-only; editing happens only on `/cart`, not inline at checkout (`PROJECT_CONTEXT.md` §3). | Summary reflects the current cart contents exactly; no edit controls are present on this page. |
| Simulated payment step | Give checkout a payment-like moment without a real payment gateway. | Paystack-styled UI only (card-style layout or "Pay" button matching the brand's primary color); on submit, calls `lib/services/order.ts`, a mock async function that resolves after a short delay and returns a confirmation object; cart store is cleared on success (`ARCHITECTURE.md` §3.5). | No real network call to any payment provider; copy avoids implying a real transaction occurred, per `PRD.md` §11 risk mitigation. |

### Testing

- **Functional:** valid submission clears the cart and produces a confirmation object; invalid submission blocks progress with visible, accessible errors.
- **Responsive:** single-column form usable at 360px through desktop.
- **Accessibility:** full keyboard path from item list through summary to submit, with no keyboard traps (`DESIGN_SYSTEM.md` §14); error announcements verified with a screen reader or accessibility tree inspection.

### Recommended Git Commit

```
feat(checkout): add checkout form, Zod validation, and simulated payment step
```

### Before Moving On

- [ ] Feature behaves as expected
- [ ] No console errors
- [ ] Lint passes
- [ ] Responsive on common screen sizes
- [ ] Keyboard accessible, including form validation errors
- [ ] No real payment network call is made anywhere in this flow
- [ ] Ready for commit

---

## Milestone 5 — Application Polish

### Goal

Prepare the application for production readiness: motion, accessibility, refactoring, and a final UI review, per `DESIGN_SYSTEM.md` §11–15.

### Dependencies

- Milestones 1–4 complete (there is a full journey to polish).

### Tasks

| Task | Objective | Requirements | Acceptance Criteria |
|---|---|---|---|
| Motion and micro-interactions | Reinforce feedback and hierarchy without decoration. | Framer Motion; durations capped at 350ms per `DESIGN_SYSTEM.md` §12; every animation confirms an action or orients the user; respects `prefers-reduced-motion`. | Add-to-cart, drawer open/close, and card hover use the specified timing tokens; motion is disabled or reduced to instant when `prefers-reduced-motion` is set. |
| Accessibility improvements | Close any remaining gaps against `DESIGN_SYSTEM.md` §15. | Contrast audit (especially gold usage, §2); 44×44px touch targets; focus ring consistency (§14); semantic landmarks and heading order. | Automated accessibility check (e.g., axe) and manual keyboard pass show no critical issues. |
| Refactoring | Remove duplication and unjustified complexity introduced under milestone time pressure. | No new abstractions beyond what is used in at least two places; components remain focused on one responsibility (`CLAUDE.md` §Coding Style). | No component exceeds its single responsibility; shared logic (formatting, slugs) lives in `lib/utils/`, not duplicated inline. |
| Final UI review | Confirm the full experience matches the approved design system end to end. | Visual pass against `DESIGN_SYSTEM.md` (color, type, spacing, radius, shadows) across all routes. | No visual inconsistency with the approved tokens remains on any page. |

### Testing

- **Functional:** full journey (home → menu → product → cart → checkout → confirmation) completed end to end without errors.
- **Responsive:** full journey re-tested at 360px, 768px, and 1280px.
- **Accessibility:** full keyboard-only pass through the entire journey; screen reader spot-check on cart updates and form errors; `prefers-reduced-motion` verified with the OS setting enabled.

### Recommended Git Commit

```
polish(app): add motion, close accessibility gaps, refactor shared logic
```

### Before Moving On

- [ ] Feature behaves as expected
- [ ] No console errors
- [ ] Lint passes
- [ ] Responsive on common screen sizes
- [ ] Keyboard accessible across the full journey
- [ ] Motion respects `prefers-reduced-motion`
- [ ] Ready for commit

---

# End-of-Day Checklist

- [ ] Homepage completed
- [ ] Menu and product browsing completed
- [ ] Shopping cart functioning
- [ ] Checkout working
- [ ] Simulated payment step implemented and reviewed
- [ ] Animations applied appropriately
- [ ] Accessibility reviewed
- [ ] Components refactored where justified
- [ ] Git commits completed
- [ ] Repository pushed to GitHub
- [ ] Project ready for Day Three
