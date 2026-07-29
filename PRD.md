# Product Requirements Document (PRD)

## Ìyálákàrà Express

**Status:** Draft for approval
**Source of truth:** `CLAUDE.md`
**Author:** Product and Engineering (AI-assisted, three-day bootcamp)

---

## 1. Project Overview

Ìyálákàrà Express is a premium web application for ordering traditional Nigerian breakfast items online. "Ìyálákàrà" refers to the woman who sells akara (bean cakes), a familiar and trusted figure in Nigerian communities. The product translates that warmth and trust into a modern, mobile-first ordering experience.

The catalog, based on the current product assets, spans:

| Category | Example items |
|---|---|
| Akara | Classic, spicy, pepper-mix, family pack |
| Bread | Agege bread, milky bread, wheat bread, mini rolls |
| Pap (Akamu) | White, yellow, brown |
| Kuli-Kuli | Classic, spicy, premium pack |
| Beverages | Hot drinks (tea, coffee), traditional drinks (zobo, kunu, fresh orange juice), cold drinks, bottled water |
| Roasted Corn | Roasted corn |
| Market Items & Grocery | Fresh tomatoes, onion, pepper, general grocery |
| Breakfast Combos | Classic combo, premium combo |

This is a **front-end, mock-data-driven ordering experience**, not a full e-commerce or restaurant management platform. Per `CLAUDE.md`, it explicitly excludes authentication, accounts, a database, and admin tooling. Its purpose is to demonstrate a production-quality, professionally engineered UI and ordering flow built with AI-assisted development.

---

## 2. Business Goals

| Goal | Why it matters |
|---|---|
| Showcase a premium, trustworthy brand experience for a traditionally informal food category | Nigerian breakfast food is usually sold informally (roadside, market). Elevating the presentation differentiates the brand and signals quality and reliability. |
| Deliver a frictionless, mobile-first ordering flow | Most target customers will browse and order from a phone, often on the go or during a short breakfast window. |
| Demonstrate professional AI-assisted engineering practices | This project is a bootcamp deliverable. The build process itself (architecture, review discipline, documentation) is part of the value being demonstrated, alongside the product. |
| Keep scope lightweight and shippable within a three-day build | Avoiding backend complexity (auth, database, admin) keeps the team focused on UI/UX quality and sound front-end architecture rather than infrastructure. |

---

## 3. Target Audience

- Urban and diaspora Nigerians who want authentic breakfast food without the friction of informal, cash-only vendors.
- Busy professionals and students who want a fast, reliable breakfast order before work or school.
- Customers who value convenience and presentation and are willing to pay a premium for consistency and quality.
- Nostalgic customers, including diaspora users, drawn to a nostalgic, culturally authentic product presented in a modern, credible interface.

---

## 4. User Personas

### Persona 1: "Busy Bisi" — The Weekday Professional
- Age 28–40, lives in a Nigerian city, works a 9-to-5 job.
- Wants breakfast ordered and paid for in under two minutes, on her phone, during her commute.
- Cares about speed, clear pricing, and reliable delivery timing.
- Pain point: informal vendors have no online presence, inconsistent quality, and cash-only payment.

### Persona 2: "Nostalgic Tunde" — The Diaspora Customer
- Age 30–55, lives abroad or in a different region, discovering the brand through social media or referral.
- Wants an experience that feels authentic and trustworthy, not a generic food app.
- Cares about product presentation, cultural authenticity, and clarity on what each item is (helpful for those less familiar with items like kuli-kuli or zobo).

### Persona 3: "Family Organizer Ngozi"
- Age 35–50, ordering breakfast for a household or small gathering.
- Cares about combo/family-pack options, being able to review the full order before committing, and a clear total price.
- Pain point: needs to order multiple item types (akara, bread, pap, drinks) in one session without a clunky flow.

---

## 5. User Journey

1. **Landing** — User arrives at the homepage, sees the hero imagery and brand story, and immediately understands what the product is and why it's premium.
2. **Browse** — User navigates the menu, organized by category (Akara, Bread, Pap, Kuli-Kuli, Beverages, Roasted Corn, Market Items, Combos). Each item shows an image, name, short description, and price.
3. **Select** — User taps an item to view detail (larger image, description, price, quantity selector, variant if applicable, e.g., spice level or pack size) and adds it to their cart.
4. **Review cart** — User opens the cart, sees line items, quantities, and a running total, and can adjust or remove items.
5. **Checkout (mock)** — User enters delivery details (name, address, phone) and reviews an order summary. Since there is no backend, this step simulates order submission and shows a confirmation state.
6. **Confirmation** — User sees an order confirmation screen summarizing what was "ordered," reinforcing trust and setting expectations.

This journey is intentionally linear and short. It must work end-to-end on a mobile viewport without requiring account creation.

---

## 6. Core Features

| Feature | Description |
|---|---|
| Homepage / brand landing | Hero section using the approved brand imagery, value proposition, and entry point into the menu. |
| Category-based menu | Browse products grouped by the categories in the current asset library. |
| Product detail view | Image, name, description, price, quantity, and (where relevant) variant selection. |
| Cart | Add, update quantity, remove items; persists across the session client-side (Zustand). |
| Checkout flow (mock) | Collects delivery details and displays an order summary; no real payment processing. |
| Order confirmation | Confirms the (simulated) order with a summary screen. |
| Combo/bundle presentation | Classic and premium breakfast combos presented as a distinct, higher-visibility offering. |
| Responsive, accessible UI | Mobile-first layout, keyboard and screen-reader accessible, consistent with the approved design system. |

**Decision note:** Combos are treated as first-class catalog items (not a separate cart mechanism) to keep cart logic simple and avoid bundling/pricing-rule complexity that isn't justified at this stage.

---

## 7. Out-of-Scope Features

Per `CLAUDE.md`, the following are explicitly excluded from this build:

- User authentication or accounts
- Saved order history or user profiles
- Admin dashboard or vendor-facing tooling
- Real payment processing or payment gateway integration
- A database or persistent backend (mock data only)
- CMS-driven content management
- Inventory management or real-time stock tracking
- Multi-vendor or marketplace functionality
- Order tracking / live delivery status
- Notifications (email, SMS, push)

**Decision note:** Checkout is simulated rather than integrated with a real payment provider. This keeps the project within its three-day, backend-free scope while still letting the full user journey be demonstrated end-to-end.

---

## 8. Functional Requirements

| ID | Requirement |
|---|---|
| FR-1 | The system shall display all product categories present in the mock data set. |
| FR-2 | The system shall display each product with image, name, price, and short description. |
| FR-3 | The user shall be able to add a product to the cart with a specified quantity. |
| FR-4 | The user shall be able to view, update, and remove items in the cart. |
| FR-5 | The system shall calculate and display a running subtotal/total as the cart changes. |
| FR-6 | The user shall be able to proceed to a checkout screen and enter delivery details. |
| FR-7 | The system shall validate checkout form input (required fields, phone/address format) before allowing submission. |
| FR-8 | The system shall display an order confirmation screen summarizing the submitted (simulated) order. |
| FR-9 | The system shall present breakfast combos as a distinct, browsable section. |
| FR-10 | The system shall retain cart state during the browsing session (client-side state, no login required). |

---

## 9. Non-Functional Requirements

| Category | Requirement |
|---|---|
| Performance | Pages should achieve fast initial load (optimized images, minimal JS shipped per route) given the image-heavy catalog. |
| Accessibility | All interactive elements must be keyboard-operable and screen-reader friendly; color contrast must meet WCAG AA. |
| Responsiveness | The UI must be fully usable from small mobile viewports (360px) up through desktop. |
| Maintainability | Code must follow the reusable-component and separation-of-concerns principles defined in `CLAUDE.md`. |
| Consistency | UI must adhere to the approved design system (premium, warm, Nigerian-heritage visual identity). |
| Reliability | The mock-data-driven flow must behave deterministically (no broken states from missing backend). |
| Security | Standard front-end security hygiene (input sanitization on forms, no exposed secrets, safe handling of any client-side storage) even though there is no backend or auth. |

---

## 10. Technical Constraints

Defined by `CLAUDE.md` and treated as fixed for this project:

- **Framework:** Next.js (App Router), React, TypeScript.
- **Styling/UI:** Tailwind CSS, shadcn/ui.
- **State management:** Zustand (client-side only; no server state layer).
- **Forms/validation:** React Hook Form with Zod schemas.
- **Motion:** Framer Motion, used to reinforce the premium feel without harming performance.
- **Data layer:** Lightweight mock data (static/local), no database or CMS.
- **No backend services:** No authentication, no persistent storage, no admin surface.

**Decision note:** Using Zod-validated React Hook Form for the checkout flow gives production-grade input validation without needing a backend, satisfying FR-7 within the mock-data constraint.

---

## 11. Risks and Assumptions

### Assumptions
- The current image assets (organized by category folder) represent the actual product catalog and are usable as-is or after light optimization.
- "Checkout" is understood by stakeholders to be a simulated, non-transactional flow, not a real payment feature.
- A single delivery/service area is assumed; no multi-region or multi-currency logic is required.
- English is the only required language for this version.

### Risks
| Risk | Mitigation |
|---|---|
| Users may expect a real payment step and be confused by a simulated checkout | Confirmation screen must clearly and honestly communicate order status without implying a real transaction occurred; copy should avoid implying real payment was processed. |
| Image-heavy catalog could hurt performance on slower mobile connections | Use Next.js image optimization, lazy loading, and appropriately sized/compressed assets. |
| Scope creep toward backend features (accounts, real payments) during development | `CLAUDE.md` constraints and this PRD's Out-of-Scope section serve as the standing reference to push back on scope additions. |
| Mock data drifting out of sync with the actual asset folders as the catalog evolves | Keep product data centralized in one typed mock data module reflecting the current categories. |

---

## 12. Success Criteria

- A user can complete the full journey (browse → select → cart → checkout → confirmation) on a mobile device without errors.
- All core features (Section 6) are implemented and demonstrable.
- The UI reflects the approved design system: premium, warm, Nigerian-heritage, uncluttered.
- The application passes basic accessibility checks (keyboard navigation, screen reader labeling, AA contrast).
- The codebase follows the architecture and coding-style principles in `CLAUDE.md` (reusable components, separated business logic, no unnecessary dependencies).
- The build is completed and demonstrable within the three-day bootcamp timeline without introducing any out-of-scope functionality.

---

## Engineering Decisions

The following product decisions are approved and should remain stable during development. Changes to these require explicit re-approval rather than being altered silently during implementation:

1. **No backend, no auth, no database.** The application is a front-end experience over static/mock data for the duration of this project.
2. **Checkout is simulated.** There is no real payment gateway; checkout ends in a confirmation screen, not a transaction.
3. **Combos are catalog items, not a bundling engine.** Classic and premium combos are modeled as regular products to avoid pricing-rule complexity.
4. **Cart state is client-side only (Zustand), scoped to the browsing session.** No persistence across devices or sessions is required.
5. **Catalog categories are fixed to the current asset set:** Akara, Bread, Pap, Kuli-Kuli, Beverages, Roasted Corn, Market Items & Grocery, and Breakfast Combos.
6. **Mobile-first is the primary design target**; desktop is a progressive enhancement, not the primary design surface.
7. **Tech stack is fixed** per `CLAUDE.md`: Next.js App Router, React, TypeScript, Tailwind CSS, shadcn/ui, Zustand, React Hook Form, Zod, Framer Motion. No additional major dependencies without justification.
