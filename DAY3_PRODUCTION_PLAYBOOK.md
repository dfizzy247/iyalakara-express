# Day 3 Production Playbook

## Ìyálákàrà Express

**Theme:** Ship Like a Professional
**Duration:** Day 3 of 3 (bootcamp release day)
**Goal of the Day:** Transform the working Day 2 prototype into a polished, production-ready, portfolio-quality project: verified, optimized, tested, deployed to production, and documented, without violating the approved product and architecture decisions except where an explicit, justified change is recorded.

This is an internal engineering release playbook, not a tutorial. It sequences release work into eight milestones, each following a fixed release workflow, so that AI-assisted delivery stays disciplined, reviewable, and traceable back to the approved source documents (`CLAUDE.md`, `PRD.md`, `ARCHITECTURE.md`, `DESIGN_SYSTEM.md`, `PROJECT_CONTEXT.md`, `DAY2_IMPLEMENTATION_PLAYBOOK.md`).

---

## Project Overview

**Completed on Day 2.** All five Day 2 milestones shipped: homepage, browsing and product discovery, cart, checkout, and a polish pass. The result is a mobile-first, accessible, front-end-only ordering experience running the full `PRD.md` §5 journey on mock data, with no backend, auth, or real payment. Lint and type checks are clean. The Day 2 work is staged but not yet committed, and a production build blocker was identified at Day 3 start (see Milestone 1).

**Accomplished on Day 3.** Verify the baseline, introduce a minimal API layer, complete the order-success experience, optimize performance where measurable, run a structured QA and accessibility pass, deploy to production on Vercel, and prepare the repository and portfolio assets for public sharing.

**Expected outcome by end of day.** A live, verified production deployment; a clean, organized Git history; a professional README and supporting documentation; and a set of portfolio assets that communicate the engineering decisions behind the build, not just its feature list.

---

## Pre-flight Checklist

Complete before beginning release work. Do not start Milestone 1 tasks until every item passes.

- [ ] Pull the latest changes from the remote and confirm the local branch is up to date.
- [ ] Install dependencies with a clean install and confirm no peer-dependency errors.
- [ ] Verify Git status and account for every staged or modified file before proceeding.
- [ ] Run linting and confirm zero errors on the current baseline.
- [ ] Run the type checker and confirm zero errors.
- [ ] Build the production bundle and confirm the build completes without error.
- [ ] Preview the production build locally and confirm the full journey renders.
- [ ] Confirm the application is stable, with no console errors or warnings, before making further changes.

---

## Release Workflow

Follow this sequence throughout Day 3. It replaces the Day 2 build workflow with a release-oriented one.

```text
Verify
    ↓
Assess
    ↓
Improve
    ↓
Test
    ↓
Validate
    ↓
Deploy
    ↓
Document
    ↓
Release
```

| Stage | Purpose |
|---|---|
| **Verify** | Confirm the current build is stable and reproducible before changing anything. A release starts from a known-good baseline. |
| **Assess** | Measure the real state (build output, bundle size, Lighthouse, accessibility tree) rather than assuming. Decisions follow evidence. |
| **Improve** | Apply only changes with measurable value: correctness fixes, performance wins, and completion of the order-success experience. |
| **Test** | Exercise each change directly across functional, responsive, cross-browser, and accessibility dimensions. |
| **Validate** | Confirm the whole journey still works end to end after changes, including edge and error states. |
| **Deploy** | Ship to production on Vercel from a clean, committed baseline. |
| **Document** | Record the project as a professional, portfolio-quality repository. |
| **Release** | Verify the live deployment, finalize assets, and declare the project ready for public sharing. |

---

## Standing Release Rules

Execution rules for Day 3, extending the Day 2 AI collaboration rules.

| Rule | Why it matters |
|---|---|
| Verify before you change | Every milestone starts from a green build. Changing code on top of a broken baseline hides the true cause of failures. |
| Respect approved decisions; record any change explicitly | Approved decisions in `PRD.md`, `ARCHITECTURE.md`, and `PROJECT_CONTEXT.md` are stable. A deviation is documented with its trade-off, never made silently. |
| Measure, do not assume | Performance and accessibility claims must be backed by build output, Lighthouse, or an accessibility audit, not intuition. |
| One milestone at a time | Keeps changes reviewable and each commit meaningful and bisectable. |
| No database, no auth, no admin | The API milestone introduces route handlers only. It does not introduce persistence, accounts, or an admin surface. |
| Verify the deployed app, not just the local build | A release is not complete until the production URL is exercised end to end. |
| Prefer completion over addition | Day 3 finishes and hardens existing features. New scope needs justification against `PRD.md` §7. |

---

# Milestones

## Milestone 1 — Project Verification

### Goal

Confirm the application is stable and the build is reproducible before any release work begins.

### Tasks

| Task | Objective | Requirements |
|---|---|---|
| Verify Git status | Establish a clean, accounted-for starting point. | Every staged and modified file is explained. The Day 2 work is committed as a clean baseline before Day 3 changes begin, following the per-milestone commit messages in `DAY2_IMPLEMENTATION_PLAYBOOK.md`. |
| Install dependencies | Guarantee a reproducible environment. | Clean install from the lockfile, no peer-dependency errors, no new dependency added. |
| Run linting | Confirm the baseline passes static analysis. | Zero lint errors. |
| Run the type checker | Confirm type safety before release work. | Zero type errors. |
| Build the application | Prove the app compiles and prerenders for production. | The production build completes with no error across all static and dynamic routes. |
| Preview the production build | Confirm the built output serves correctly, not just the dev server. | The full journey (home, menu, category, product, cart, checkout, confirmation) renders from the production build. |
| Resolve blocking issues | Fix anything that prevents a clean production build. | See the known blocker below. |

**Known blocker at Day 3 start.** The production build fails while prerendering `/checkout/confirmation`. The page's hydration guard reads the persisted store during server prerender, where it is unavailable, throwing during static generation. The dev server, lint, and type check do not surface this, which is why a production build is mandatory in the pre-flight checklist. Resolve by making the hydration guard safe during prerender (start from a not-hydrated state and read persisted state only on the client), then confirm a clean build. This is a correctness fix, not a design change.

### Acceptance Criteria

- Git status is clean and the Day 2 baseline is committed.
- Lint, type check, and production build all pass with zero errors.
- The production preview serves the full journey without console errors.
- The confirmation-page prerender blocker is resolved and does not recur.

### Testing

- Run lint, type check, and production build in sequence, confirming each exits cleanly.
- Serve the production build and walk the full journey end to end.
- Directly exercise `/checkout/confirmation` both with a submitted order and by direct navigation with no order, confirming the no-order fallback still redirects to `/menu` (`PROJECT_CONTEXT.md` §7).

### Recommended Git Commit

```
fix(checkout): make cart hydration guard safe during production prerender
```

### Release Gate

Before continuing, verify:

- [ ] Build succeeds
- [ ] Lint passes
- [ ] No console errors
- [ ] Responsive behavior verified
- [ ] Accessibility maintained
- [ ] Feature ready for production

---

## Milestone 2 — Backend API

### Goal

Introduce a minimal, clean API layer using Next.js Route Handlers, demonstrating a professional API contract over the existing mock data without adding a database, auth, or persistence.

### Approved Decision Change (required reading)

`ARCHITECTURE.md` §3.6 and Decision #5, and `PROJECT_CONTEXT.md` §3 and §10, state that **no API routes exist in this build** and that order submission stays isolated behind `lib/services/order.ts`. This milestone changes that decision. The change and its trade-offs are recorded here rather than made silently.

| Consideration | Original decision (no API routes) | Day 3 change (minimal API layer) |
|---|---|---|
| Rationale | Calling an API from the same app with mock data behind it adds indirection without benefit at build time. | Day 3's goal is a production-quality, portfolio-grade project. A real, well-shaped API contract demonstrates route-handler design, request validation, and HTTP semantics, which has clear portfolio and learning value. |
| Cost | None. | Added indirection and a second code path for the same data. |
| Constraint preserved | No database, no auth, no admin. | Unchanged. Route handlers serve the existing static catalog and the existing simulated order flow only. No database, no auth, no admin, no new dependency. |
| Seam | `lib/services/order.ts` was designed as the exact seam for a future backend (`ARCHITECTURE.md` §3.6). | This milestone fills that seam with route handlers, which is the intended extension point, not a rewrite. |

**Scope guardrail.** This is an API contract demonstration, not a real backend. It must not introduce a database, authentication, persistence beyond process memory or the existing session store, or any out-of-scope feature from `PRD.md` §7.

### Tasks

| Endpoint | Objective | Contract summary |
|---|---|---|
| `GET /api/menu` | Expose the catalog over HTTP. | Returns the full category and product catalog sourced from `lib/data/menu.ts`. Read-only. No parameters required. Optional category filter by slug. |
| `POST /api/orders` | Accept a simulated order submission. | Accepts delivery details and cart line items. Validates the payload with the existing Zod schema before processing. Returns a confirmation containing an order identifier, submitted items, delivery details, subtotal, and timestamp. No payment is processed. |
| `GET /api/orders/:id` | Return a previously submitted order. | Returns the confirmation for a given order identifier, or a not-found response when the identifier is unknown. |

Keep every handler thin. Business logic stays in `lib/`, so route handlers only parse, validate, delegate, and shape the HTTP response.

### Known Limitation (record honestly)

On a serverless deployment (Vercel), process memory is not shared across invocations, so an in-memory order created by `POST /api/orders` may not be retrievable by a later `GET /api/orders/:id`. The client already retains the last order in the session store for the confirmation experience, so the user journey does not depend on server-side order retrieval. `GET /api/orders/:id` therefore demonstrates the contract shape and behaves reliably within a single session or a stateful environment. Do not present it as durable order storage. Document this limitation in the README.

### Acceptance Criteria

- All three endpoints return correct, well-typed responses with appropriate HTTP status codes.
- `POST /api/orders` rejects invalid payloads with a clear validation error and an appropriate status code, reusing the existing Zod schema.
- No database, auth, persistence layer, or new dependency is introduced.
- Route handlers contain no business logic beyond parse, validate, delegate, and respond.
- The decision change above is reflected in `ARCHITECTURE.md` and `PROJECT_CONTEXT.md`, or a short amendment note is added there, so the docs stay the source of truth.

### Testing

- Exercise each endpoint for success, validation failure, and not-found cases.
- Confirm `GET /api/menu` output matches `lib/data/menu.ts` exactly.
- Confirm invalid `POST /api/orders` payloads are rejected with field-level validation, matching the checkout form's rules.
- Confirm no secrets, internal paths, or stack traces leak in error responses.

### Recommended Git Commit

```
feat(api): add menu and orders route handlers over mock data
```

### Release Gate

Before continuing, verify:

- [ ] Build succeeds
- [ ] Lint passes
- [ ] No console errors
- [ ] Responsive behavior verified
- [ ] Accessibility maintained
- [ ] Feature ready for production

---

## Milestone 3 — Order Success Experience

### Goal

Complete and enrich the post-checkout experience by enhancing the existing `/checkout/confirmation` page, keeping every new element simulated and client-side.

### Scope Note (stay within PRD §7)

`PRD.md` §7 and `PROJECT_CONTEXT.md` §8 list live order tracking and notifications as out of scope. The order status timeline and delivery countdown in this milestone are **simulated, presentational UX only**: driven entirely on the client, with no backend polling, no real tracking, and no notifications. Copy must not imply a real order is being prepared or delivered, consistent with the `PRD.md` §11 honesty requirement. Build on the existing confirmation page rather than creating a duplicate route, per the reuse principle in `CLAUDE.md` and `PROJECT_CONTEXT.md` §10.

### Tasks

| Task | Objective | Requirements |
|---|---|---|
| Order success page | Confirm the simulated order clearly and honestly. | Enhance the existing `/checkout/confirmation` page. Preserve the no-order fallback that redirects to `/menu` (`PROJECT_CONTEXT.md` §7). |
| Order status timeline | Give a sense of order progression. | A static, presentational sequence of stages. Simulated only, no live data. Accessible as an ordered list with clear current-step semantics. |
| Delivery countdown | Reinforce the brand's fast-breakfast promise. | A client-side ten-minute countdown, clearly framed as illustrative. Must respect `prefers-reduced-motion` and must not create a distracting or trapping interaction. Announce updates politely and sparingly, not on every tick. |
| Order confirmation experience | Close the journey with trust reinforced. | Reuse existing summary components where possible. Keep new components small, isolated, and single-responsibility. |

### Acceptance Criteria

- The confirmation page shows the order summary, a simulated status timeline, and a countdown, with no implication of a real transaction or delivery.
- Direct or refreshed access with no order still redirects to `/menu`.
- New components are reusable, isolated, and do not exceed one responsibility.
- The countdown respects `prefers-reduced-motion` and does not flood assistive technology with announcements.

### Testing

- Complete checkout and confirm the success experience renders with correct order data.
- Refresh and directly navigate to the confirmation route with no order and confirm the redirect.
- Verify the countdown behavior with reduced motion enabled.
- Keyboard-only and screen-reader spot-check of the timeline and countdown.

### Recommended Git Commit

```
feat(confirmation): add simulated order status timeline and delivery countdown
```

### Release Gate

Before continuing, verify:

- [ ] Build succeeds
- [ ] Lint passes
- [ ] No console errors
- [ ] Responsive behavior verified
- [ ] Accessibility maintained
- [ ] Feature ready for production

---

## Milestone 4 — Performance Optimization

### Goal

Improve runtime performance where the improvement is measurable, avoiding premature optimization per `CLAUDE.md`.

### Tasks

Assess first, then improve only where evidence justifies it.

| Area | What to review | Improve when |
|---|---|---|
| Image optimization | `next/image` usage, sizing, formats, and the `priority` flag on the first above-the-fold image. | An image ships oversized, unoptimized, or causes layout shift or an LCP warning. |
| Dynamic imports | Client-only, below-the-fold, or interaction-triggered components (for example the cart drawer). | A heavy client component is loaded eagerly but needed only on interaction. |
| Lazy loading | Off-screen imagery and non-critical client islands. | Deferring load measurably reduces initial payload without harming the experience. |
| Bundle size | Per-route JavaScript in the build output. | A route ships more client JavaScript than its interactivity requires. |
| Code splitting | Route-level and component-level split points. | A shared heavy module inflates unrelated routes. |
| Unnecessary re-renders | Store selectors and component boundaries around cart state. | A state change re-renders more of the tree than necessary. |
| Unused assets | Images, files, and exports no longer referenced. | An asset or export is confirmed unreferenced. |

### Acceptance Criteria

- Every applied change is backed by a before-and-after measurement (build output or Lighthouse).
- No change harms the visual design, accessibility, or the approved motion budget.
- No unused asset or dead export remains that was identified during the review.

### Testing

- Compare production build output before and after each change.
- Run Lighthouse on home, menu, product detail, and checkout, and confirm no regression.
- Confirm images render crisply at all breakpoints with no layout shift.

### Recommended Git Commit

```
perf(app): optimize images and split heavy client islands
```

### Release Gate

Before continuing, verify:

- [ ] Build succeeds
- [ ] Lint passes
- [ ] No console errors
- [ ] Responsive behavior verified
- [ ] Accessibility maintained
- [ ] Feature ready for production

---

## Milestone 5 — Testing and Quality Assurance

### Goal

Verify the application behaves correctly across the dimensions that matter for a public release, before deployment.

### Tasks

| Area | What to verify |
|---|---|
| Functional testing | The full journey (home, menu, category, product, cart, checkout, confirmation) works end to end, including quantity updates, removal, and running totals. |
| Responsive testing | Correct layout and usability at 360px, 640px, 768px, 1024px, and 1280px per `DESIGN_SYSTEM.md`. |
| Cross-browser testing | The journey works on current Chromium, Firefox, and WebKit or Safari. |
| Accessibility validation | Keyboard operability, visible focus rings, heading order, landmarks, alt text, live-region announcements, and WCAG AA contrast, with special attention to the gold-is-never-text rule (`PROJECT_CONTEXT.md` §4). |
| Checkout flow | Valid submission clears the cart and confirms; invalid submission blocks with accessible field-level errors. |
| API routes | The three endpoints behave correctly for success, validation failure, and not-found, and leak no internal detail. |
| Edge case testing | Empty cart, direct confirmation access with no order, refresh mid-flow, and zero-result search or filter states. |
| Manual QA | The two Framer Motion interactions (add-to-cart feedback, cart drawer) play smoothly in a real, focused browser tab, closing the open verification caveat noted at the end of Day 2. |
| Lighthouse audit | Performance, Accessibility, and Best Practices measured on key routes. |

### Recommended Lighthouse Targets

Prioritize meaningful improvements over perfect scores. Targets are goals, not gates, on a mobile profile for an image-heavy catalog.

| Category | Target | Note |
|---|---|---|
| Performance | 85 or above on mobile | The catalog is image-heavy; correct `next/image` usage matters more than a perfect number. |
| Accessibility | 95 or above | Backed by a manual keyboard and screen-reader pass, not the automated score alone. |
| Best Practices | 95 or above | No console errors, correct image aspect ratios, safe links. |

### Acceptance Criteria

- The full journey passes on the three major browser engines.
- No critical or serious accessibility issue remains, confirmed by automated and manual checks.
- All API routes and edge cases behave as specified.
- The Day 2 motion verification caveat is closed by direct observation.
- Lighthouse results meet or exceed the targets, or any shortfall is explained and justified.

### Testing

- Execute a written QA pass covering every row above and record results.
- Capture Lighthouse reports for home, menu, product detail, and checkout.
- Perform a full keyboard-only run and a screen-reader spot-check of cart updates and form errors.

### Recommended Git Commit

```
test(qa): complete pre-release functional, accessibility, and Lighthouse pass
```

### Release Gate

Before continuing, verify:

- [ ] Build succeeds
- [ ] Lint passes
- [ ] No console errors
- [ ] Responsive behavior verified
- [ ] Accessibility maintained
- [ ] Feature ready for production

---

## Milestone 6 — Deployment

### Goal

Deploy the verified application to production on Vercel and confirm the live release before considering it complete.

### Tasks

| Task | Objective | Requirements |
|---|---|---|
| Repository preparation | Present a clean, deployable repository. | No stray build artifacts, secrets, or unused files. `.gitignore` covers dependencies, build output, environment files, and editor cruft. |
| Git commits | Produce a clean, meaningful history. | Conventional Commit messages, one per logical milestone, in a sensible order. |
| Environment variables | Configure any required runtime configuration safely. | No secrets are committed. This build has no secret keys; document that explicitly rather than leaving it ambiguous. |
| Vercel deployment | Ship to production. | Connect the GitHub repository, confirm the framework preset and build settings, and deploy the production branch. |
| Production verification | Prove the deployed app works, not just the local build. | Walk the full journey on the production URL. |
| Post-deployment testing | Confirm behavior specific to the hosted environment. | Re-check the API routes and the confirmation flow on the live URL, including the serverless order-retrieval limitation from Milestone 2. |
| Rollback awareness | Know how to recover from a bad release. | Confirm the previous deployment can be promoted or the release reverted through the platform, and note the procedure. |

### Acceptance Criteria

- The application is live on a production URL and builds cleanly on the platform.
- The full journey works on the deployed app, verified by direct walkthrough.
- No secrets are present in the repository or build.
- The rollback procedure is understood and recorded.

### Testing

- Complete the full journey on the production URL, including checkout and confirmation.
- Exercise the API routes on the live deployment and confirm behavior matches expectations, including the documented order-retrieval limitation.
- Confirm no console errors on the production site.

### Recommended Git Commit

```
chore(release): prepare repository and deploy to production on Vercel
```

### Release Gate

Before continuing, verify:

- [ ] Build succeeds
- [ ] Lint passes
- [ ] No console errors
- [ ] Responsive behavior verified
- [ ] Accessibility maintained
- [ ] Feature ready for production

---

## Milestone 7 — Repository and Documentation

### Goal

Prepare the repository as a professional, portfolio-quality project that communicates both what was built and why.

### Tasks

| Section | Objective |
|---|---|
| README | A clear, professional entry point for anyone visiting the repository. |
| Project overview | What Ìyálákàrà Express is, who it serves, and the brand intent, drawn from `PRD.md` §1 to §3. |
| Feature list | The core features from `PRD.md` §6 and `PROJECT_CONTEXT.md` §7, stated plainly. |
| Technology stack | The fixed stack from `PROJECT_CONTEXT.md` §6, with a one-line rationale per major choice. |
| Installation guide | Prerequisites, install, run, build, and preview steps. |
| Architecture overview | A short summary of the approved architecture and a link to `ARCHITECTURE.md`, including the Day 3 API decision change. |
| Deployment instructions | How the project is deployed to Vercel and how to redeploy. |
| Screenshot placeholders | Labeled placeholders for home, menu, product detail, cart, checkout, and confirmation. |
| Future roadmap | Honest next steps: real backend and persistence, real payment, order history, and the other `PRD.md` §7 deferrals. |
| Contribution guidance | How to run, branch, commit (Conventional Commits), and the quality gates expected before a change lands. |

### Acceptance Criteria

- The README is accurate, current, and free of placeholder text except the labeled screenshot slots.
- It documents the Day 3 API decision change and the serverless order-retrieval limitation.
- Setup instructions work from a clean clone.
- The roadmap honestly reflects what is intentionally out of scope, not aspirational claims.

### Testing

- Follow the README from a clean clone and confirm every step works as written.
- Confirm all internal document links resolve.

### Recommended Git Commit

```
docs(readme): add project overview, setup, architecture, and roadmap
```

### Release Gate

Before continuing, verify:

- [ ] Build succeeds
- [ ] Lint passes
- [ ] No console errors
- [ ] Responsive behavior verified
- [ ] Accessibility maintained
- [ ] Feature ready for production

---

## Milestone 8 — Portfolio Assets

### Goal

Prepare supporting assets that showcase the project and, above all, communicate the engineering decisions behind it rather than merely listing features.

### Tasks

| Asset | Objective | Emphasis |
|---|---|---|
| GitHub repository polish | Make the repository presentable at a glance. | Clear description, topics, pinned status, clean history, and a strong README as the landing page. |
| LinkedIn post | Reach a professional audience. | Lead with the engineering story: disciplined AI-assisted development, the decision to keep scope tight, and how the architecture left a clean seam for the Day 3 API. |
| Facebook post | Reach a general audience. | Warm, brand-forward framing of the product, with a link to the live demo. |
| X thread | Tell the build story in sequence. | One decision per post: mock-data architecture, the no-variants call, the simulated checkout, and the Day 3 API trade-off. |
| Demo video checklist | Plan a short walkthrough. | Journey order, key interactions to show, responsive views, and the honesty note that checkout is simulated. |
| Architecture diagram | Show the system at a glance. | Routes, the cart store, the mock data module, the service seam, and the new API layer. Reuse the `ARCHITECTURE.md` §2 sitemap as a base. |
| Claude Code prompt examples | Demonstrate the AI-assisted method. | A few representative prompts that show grounding in the source docs, the plan-review-implement discipline, and how a decision change was surfaced rather than made silently. |
| Project screenshots | Provide visual proof. | Home, menu, product detail, cart, checkout, and confirmation, at both mobile and desktop widths. |

### Acceptance Criteria

- Each written asset leads with an engineering decision or trade-off, not a feature list.
- Screenshots and the diagram are current and match the deployed app.
- Every public link points to the live production URL or the repository.
- Nothing overclaims: the simulated checkout and out-of-scope items are represented honestly.

### Testing

- Review each asset for accuracy against the deployed app.
- Confirm every link resolves to the intended destination.

### Recommended Git Commit

```
docs(portfolio): add architecture diagram, screenshots, and showcase assets
```

### Release Gate

Before continuing, verify:

- [ ] Build succeeds
- [ ] Lint passes
- [ ] No console errors
- [ ] Responsive behavior verified
- [ ] Accessibility maintained
- [ ] Feature ready for production

---

# Production Readiness Scorecard

Assess at Day 3 start, then update as milestones complete. Status vocabulary: Not started, In progress, At risk, Ready.

| Area | Status | Evaluation guidance |
|---|---|---|
| Core Features | Ready after Milestone 1 | The full `PRD.md` §6 journey works end to end on a clean production build. Blocked until the confirmation prerender fix lands. |
| Backend API | Not started | The three route handlers return correct, validated, well-shaped responses over mock data, with the decision change recorded. |
| Performance | In progress | Applied changes are backed by measurements; Lighthouse Performance meets its target with no design regression. |
| Accessibility | In progress | Automated checks clean and a manual keyboard and screen-reader pass complete; gold-is-never-text upheld. |
| Responsive Design | In progress | Usable and correct from 360px to 1280px across the journey. |
| Testing | Not started | The Milestone 5 QA pass is executed and recorded, including cross-browser and edge cases. |
| Deployment | Not started | Live on a production URL and verified by direct walkthrough on the deployed app. |
| Documentation | Not started | README is accurate from a clean clone and records the API decision change and known limitation. |
| Git History | At risk | Day 2 work is staged but uncommitted. Ready once history is clean, meaningful, and pushed. |
| Portfolio Ready | Not started | Assets exist, are current, and lead with engineering decisions rather than feature lists. |

---

# End-of-Day Release Checklist

- [ ] Application complete: the full journey works on a clean production build.
- [ ] Backend API complete: menu and orders route handlers behave correctly, with the decision change recorded.
- [ ] Order flow verified: checkout, confirmation, timeline, and countdown work and stay honestly simulated.
- [ ] Performance improvements applied: every change measured, no regression.
- [ ] Accessibility reviewed: automated and manual passes complete, no critical issues.
- [ ] Responsive behavior verified: 360px through 1280px across the journey.
- [ ] Production build successful: clean local build and preview.
- [ ] Application deployed: live on a production URL.
- [ ] Production environment verified: full journey walked on the deployed app.
- [ ] Repository cleaned up: no secrets, artifacts, or unused files.
- [ ] Documentation completed: README accurate from a clean clone.
- [ ] Portfolio assets prepared: screenshots, diagram, and posts current and decision-led.
- [ ] Git history organized: meaningful Conventional Commits, pushed to the remote.
- [ ] Ready for public sharing: links resolve, claims are honest, the project is presentable.
</content>
</invoke>
