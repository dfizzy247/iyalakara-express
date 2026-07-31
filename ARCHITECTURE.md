# ARCHITECTURE.md

## Ìyálákàrà Express — Product & Technical Architecture

**Source of truth:** `CLAUDE.md` (engineering constraints), `PRD.md` (product requirements)
**Status:** Approved

This document translates the PRD's user journey and requirements into a concrete information architecture and technical structure. It is intentionally simple, matching the bootcamp's no-backend, mock-data constraints, while leaving clear extension points for future work (real checkout, persistence, admin) without requiring a rewrite.

---

## 1. Information Architecture

Each page below corresponds to a step in the PRD user journey (Section 5) and implements the functional requirements (Section 8).

### 1.1 Home (`/`)

| | |
|---|---|
| **Purpose** | Establish brand trust and premium positioning; entry point into the menu. |
| **Primary user** | All personas, especially "Nostalgic Tunde," who needs an immediate sense of authenticity and quality before browsing. |
| **Primary actions** | View hero/brand story; navigate into a category or the full menu; view featured combos. |
| **Main components** | `Header` (nav + cart icon), `Hero`, `CategoryGrid` (entry tiles for the 8 categories), `FeaturedCombos`, `Footer`. |

### 1.2 Menu Overview (`/menu`)

| | |
|---|---|
| **Purpose** | Give a single browsable view of all categories, for users who want to scan everything before drilling in. |
| **Primary user** | "Family Organizer Ngozi," who is likely to order across multiple categories in one session. |
| **Primary actions** | Jump to a category; add a product directly to cart from a summary card. |
| **Main components** | `Header`, `CategorySection` (repeated per category), `ProductCard`, `Footer`. |

### 1.3 Category Page (`/menu/[category]`)

| | |
|---|---|
| **Purpose** | List all products within one category (e.g., Akara, Pap, Beverages). |
| **Primary user** | "Busy Bisi," who typically knows what she wants and goes straight to a category. |
| **Primary actions** | Scan products; add a product to cart; open a product's detail view. |
| **Main components** | `Header`, `CategoryHeading`, `ProductGrid`, `ProductCard`, `Footer`. |

### 1.4 Product Detail (`/menu/[category]/[product]`)

| | |
|---|---|
| **Purpose** | Give full detail on one product (image, description, price, variant, quantity) to support an informed add-to-cart decision. |
| **Primary user** | "Nostalgic Tunde," who may need the description to understand an unfamiliar item (e.g., zobo, kuli-kuli). |
| **Primary actions** | Select variant (if applicable); choose quantity; add to cart. |
| **Main components** | `Header`, `ProductImage`, `ProductInfo`, `VariantSelector`, `QuantityStepper`, `AddToCartButton`, `Footer`. |

### 1.5 Cart (`/cart`)

| | |
|---|---|
| **Purpose** | Let the user review and adjust everything they intend to order before committing. |
| **Primary user** | All personas; "Family Organizer Ngozi" in particular, reviewing a multi-item order. |
| **Primary actions** | Update quantity; remove item; view subtotal; proceed to checkout. |
| **Main components** | `Header`, `CartList`, `CartItem`, `CartSummary`, `ProceedToCheckoutButton`, `EmptyCartState`. |

### 1.6 Checkout (`/checkout`)

| | |
|---|---|
| **Purpose** | Collect delivery details and confirm the order before it is (simulated) submitted. |
| **Primary user** | "Busy Bisi," who wants this step to be fast and low-friction. |
| **Primary actions** | Enter name, address, phone; review order summary; submit order. |
| **Main components** | `Header`, `CheckoutForm` (React Hook Form + Zod), `OrderSummary`, `SubmitOrderButton`. |

### 1.7 Order Confirmation (`/checkout/confirmation`)

| | |
|---|---|
| **Purpose** | Confirm the (simulated) order clearly and honestly, closing the journey with trust reinforced. |
| **Primary user** | All personas. |
| **Primary actions** | Review confirmed order details; return to home/menu. |
| **Main components** | `Header`, `ConfirmationSummary`, `BackToMenuButton`, `Footer`. |

**Decision note:** Category and product detail are separate route levels (`/menu/[category]/[product]`) rather than modals over the grid. This keeps each product independently linkable and matches standard e-commerce navigation patterns, at negligible added complexity.

---

## 2. Sitemap

```mermaid
flowchart TD
    A[Home /] --> B[Menu Overview /menu]
    A --> C["Category Page /menu/[category]"]
    B --> C
    C --> D["Product Detail /menu/[category]/[product]"]
    C -- "add to cart (quick add)" --> E[Cart /cart]
    D -- "add to cart" --> E
    E --> F[Checkout /checkout]
    F --> G[Order Confirmation /checkout/confirmation]
    G --> A
    G --> B
```

**Navigation rules:**
- The `Header` (cart icon with item count) is present on every page and is always a one-click path to `/cart`.
- A user can reach checkout only through the cart, never directly, so the order summary is always reviewed first.
- The cart page blocks progression to checkout when empty (`EmptyCartState`), satisfying FR-4/FR-5 by construction rather than validation after the fact.

---

## 3. Technical Architecture

### 3.1 Folder Structure

```
/
├── app/                        # Next.js App Router routes (pages, layouts)
│   ├── layout.tsx              # Root layout: Header, Footer, global providers
│   ├── page.tsx                # Home
│   ├── menu/
│   │   ├── page.tsx             # Menu overview
│   │   └── [category]/
│   │       ├── page.tsx         # Category page
│   │       └── [product]/
│   │           └── page.tsx     # Product detail
│   ├── cart/
│   │   └── page.tsx
│   └── checkout/
│       ├── page.tsx
│       └── confirmation/
│           └── page.tsx
│
├── components/
│   ├── layout/                 # Header, Footer, MobileNav
│   ├── product/                # ProductCard, ProductGrid, VariantSelector, QuantityStepper
│   ├── cart/                   # CartList, CartItem, CartSummary
│   ├── checkout/                # CheckoutForm, OrderSummary
│   └── ui/                     # shadcn/ui primitives (button, input, etc.)
│
├── lib/
│   ├── data/                   # menu.ts — typed mock catalog (categories, products, combos)
│   ├── validation/             # checkout schema (Zod)
│   ├── services/                # order.ts — simulated order-submission function
│   └── utils/                  # formatCurrency, cn/class-merge, slug helpers
│
├── store/
│   └── cart-store.ts           # Zustand store: cart state and actions
│
├── types/
│   ├── product.ts               # Product, Category, Variant types
│   ├── cart.ts                  # CartItem, CartState types
│   └── order.ts                 # CheckoutDetails, OrderConfirmation types
│
├── public/
│   └── images/
│       ├── akara/
│       ├── bread/
│       ├── pap/
│       ├── kuli-kuli/
│       ├── beverages/
│       │   ├── hot-drinks/
│       │   └── trad-drinks/
│       ├── roasted-corn/
│       ├── market-items/
│       └── combos/
│
├── CLAUDE.md
├── PRD.md
└── ARCHITECTURE.md
```

**Decision note:** The existing top-level image folders (`Akara/`, `Beverages/`, etc.) will be relocated under `public/images/<category>/` using URL-safe slugs. This is required for Next.js's built-in image optimization (`next/image`) and keeps `lib/data/menu.ts` able to reference assets by a predictable, typed path.

### 3.2 Routing Structure

Standard Next.js App Router file-based routing, all statically knowable at build time since the catalog is mock data (no dynamic lookups against a live backend):

| Route | Segment type |
|---|---|
| `/` | Static |
| `/menu` | Static |
| `/menu/[category]` | Dynamic, generated from `lib/data/menu.ts` category slugs |
| `/menu/[category]/[product]` | Dynamic, generated from category + product slugs |
| `/cart` | Static (client-rendered from store) |
| `/checkout` | Static (client-rendered form) |
| `/checkout/confirmation` | Static (client-rendered from last submitted order) |

Because the data set is fixed and small, `[category]` and `[product]` routes can be statically generated at build time, which keeps the browsing experience fast and matches the NFR performance target.

### 3.3 Component Hierarchy

```
RootLayout
 ├─ Header (cart badge reads from CartStore)
 ├─ <page content>
 │   Home            → Hero, CategoryGrid, FeaturedCombos
 │   Menu Overview    → CategorySection[] → ProductCard[]
 │   Category Page    → ProductGrid → ProductCard[]
 │   Product Detail   → ProductImage, ProductInfo, VariantSelector, QuantityStepper, AddToCartButton
 │   Cart             → CartList → CartItem[], CartSummary
 │   Checkout         → CheckoutForm, OrderSummary
 │   Confirmation     → ConfirmationSummary
 └─ Footer
```

`ProductCard` and `AddToCartButton` are shared across Home, Menu Overview, Category, and Product Detail, per the PRD's and `CLAUDE.md`'s "reuse before creating new" principle.

### 3.4 State Ownership

| State | Owner | Scope | Rationale |
|---|---|---|---|
| Catalog data (categories, products, combos) | `lib/data/menu.ts` (static module) | Read-only, app-wide | No backend; data is fixed at build time, so it does not need a store. |
| Cart contents (items, quantities, variants) | Zustand `cart-store.ts` | Client-side, session-scoped | Needs to be read/written from multiple, non-nested routes (product detail, header badge, cart, checkout). A store avoids prop-drilling across route boundaries. |
| Checkout form input | React Hook Form, local to `/checkout` | Component-local | Form state is only needed within the checkout page and should not leak into global state or persist beyond submission. |
| Last submitted order (for confirmation) | Passed via the mock order-service result, held in a small client-local state (or transient store slice) scoped to the checkout → confirmation transition | Session-scoped | Confirmation only needs the most recent order, not order history (out of scope per PRD). |
| Ephemeral UI state (mobile nav open, etc.) | Local component `useState` | Component-local | No reason to lift; keeps components self-contained per the single-responsibility principle. |

**Decision note:** Only cart state is global. Everything else is either static data or local component state. This is the minimum state footprint that satisfies the PRD's functional requirements, avoiding premature global-state usage.

### 3.5 Data Flow

1. **Browsing (Home → Menu → Category → Product):** Pages are React Server Components that import directly from `lib/data/menu.ts`. No client JavaScript or network request is needed to render the catalog, which keeps these routes fast and simple.
2. **Add to cart:** The `AddToCartButton` is a Client Component "island" inside an otherwise server-rendered product page. On click, it calls the Zustand store's `addItem` action.
3. **Cart page:** A Client Component that reads directly from `cart-store.ts` and re-renders on any change (quantity update, removal).
4. **Checkout:** `/checkout` is a Client Component. It reads the current cart from the store for the order summary, and owns its own React Hook Form instance validated against a Zod schema in `lib/validation/`.
5. **Order submission (simulated):** On submit, the checkout form calls `lib/services/order.ts`, a mock async function that resolves after a short simulated delay and returns a confirmation object (order ID, submitted items, delivery details, timestamp). The cart store is then cleared.
6. **Confirmation:** `/checkout/confirmation` renders the returned confirmation object.

This flow keeps interactive/client logic isolated to the few components that genuinely need it (cart badge, add-to-cart, cart page, checkout), while the majority of the app (browsing) stays server-rendered, static, and fast.

### 3.6 API Route Structure

No API routes are required for this build. Per `CLAUDE.md` and the PRD's out-of-scope list, there is no database and no real order processing, so `app/api/` is intentionally not used in v1.

`lib/services/order.ts` exists specifically to isolate the "submit order" behavior behind a single function boundary. This is the seam where a future `app/api/orders/route.ts` (and a real backend) could be introduced without changing any page or component code, only the implementation of that one service function.

**Decision note:** Introducing an API route now, only to call it from the same app with mock data behind it, would add indirection without benefit. Isolating the boundary in `lib/services/` achieves the same future-proofing more simply.

**Day 3 amendment (2026-07-31).** This decision was revised during the Day 3 production milestone. A minimal, database-free API layer was introduced using Next.js Route Handlers (`GET /api/menu`, `POST /api/orders`, `GET /api/orders/:id`) to demonstrate a clean API contract for portfolio purposes. The handlers reuse the existing catalog module, cart utilities, and `submitOrder` service, so no database, auth, or new dependency was added and the no-backend-infrastructure constraint still holds. `POST /api/orders` recomputes pricing server-side and never trusts client-sent totals. `GET /api/orders/:id` reads from an in-memory store and is therefore not durable on a serverless deployment. Full trade-off: `DAY3_PRODUCTION_PLAYBOOK.md` Milestone 2.

### 3.7 Location Summary

| Concern | Location |
|---|---|
| Product/image assets | `public/images/<category>/` |
| Menu/catalog mock data | `lib/data/menu.ts` |
| Validation schemas | `lib/validation/` |
| Utility functions | `lib/utils/` |
| Cart store | `store/cart-store.ts` |
| Shared types | `types/` |
| Reusable UI components | `components/` (grouped by domain: layout, product, cart, checkout, ui) |

---

## Engineering Decisions

The following architectural decisions are approved and should remain stable during development:

1. **App Router, file-based routing**, with category and product as nested dynamic segments: `/menu/[category]/[product]`.
2. **Server Components by default; Client Components only where interactivity is required** (add-to-cart control, cart page, checkout form, header cart badge). Browsing pages stay server-rendered against static mock data.
3. **Single global store (Zustand) scoped to cart state only.** No other cross-page global state is introduced.
4. **Catalog data lives in one typed module** (`lib/data/menu.ts`), sourced from the current category set (Akara, Bread, Pap, Kuli-Kuli, Beverages, Roasted Corn, Market Items & Grocery, Breakfast Combos).
5. **No API routes in this build.** Order submission is isolated behind `lib/services/order.ts` as a simulated async function, providing a clean seam for a future real backend without a v1 rewrite. _(Amended Day 3, 2026-07-31: a minimal database-free API layer was added over this seam. See §3.6 Day 3 amendment.)_
6. **Product assets are relocated to `public/images/<category>/`** to enable `next/image` optimization, replacing the current top-level asset folders.
7. **Checkout state is local to the checkout page**; it is not persisted or added to global state, consistent with the PRD's decision that there is no order history or account system.
8. **Component reuse across routes** (`ProductCard`, `AddToCartButton`, `Header`, `Footer`) is required before introducing new, route-specific variants.
