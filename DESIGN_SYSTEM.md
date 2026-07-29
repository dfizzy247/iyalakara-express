# DESIGN_SYSTEM.md

## Ìyálákàrà Express — Visual Language & Design System

**Source of truth:** `CLAUDE.md` (engineering constraints), `PRD.md` (product requirements), `ARCHITECTURE.md` (technical structure)
**Reference material:** Approved brand photography (`Oluremi-Tinubu-Iyalakara-Express-*.png`) and logo mark
**Status:** Draft for approval

This system defines the visual language for Ìyálákàrà Express. Color, type, and spacing choices below are sampled directly from the approved brand photography and logo (deep green apron and wordmark, gold accent badge and jewelry, warm cream signage). If an official brand style guide exists separately, it takes precedence per the `CLAUDE.md` decision hierarchy; this document should be reconciled against it before final implementation.

---

## 1. Brand Principles

Derived from the PRD's design principles and directly observable in the brand photography (a warm, dignified matriarch figure, "...Fueling the Nation with Love"):

| Principle | What it means in the UI |
|---|---|
| **Premium, not flashy** | Restraint over decoration. Generous whitespace, one confident accent color used sparingly, high-quality photography doing the work. |
| **Warmth** | Rounded (not sharp) corners, warm-tinted neutrals instead of cold grays, soft shadows, a tone of voice that feels personal, not corporate. |
| **Nigerian heritage** | Green and gold drawn from the brand mark itself; food photography treated as the hero, not a background element. |
| **Simplicity** | One primary accent color, one heading font, one body font. No competing visual systems. |
| **Mobile-first usability** | Every token (spacing, type scale, touch targets) is defined for the smallest viewport first, then scaled up. |

**Decision note:** The brand's own gold-badge "EXPRESS" mark and script wordmark are strong but decorative. This system treats them as **logo-only assets**, not as UI typography or a UI color source for text — the script face isn't legible at UI sizes, and using it for interface text would work against the simplicity and accessibility principles.

---

## 2. Color Palette

| Token name | Hex (approx.) | Sampled from |
|---|---|---|
| `iyalakara-green-900` | `#14312A` | Darkest apron shadow — hover/pressed states |
| `iyalakara-green-700` | `#1E4D3A` | Apron and wordmark — **primary brand color** |
| `iyalakara-green-500` | `#2E6B52` | Mid tone — secondary surfaces, tags |
| `iyalakara-green-100` | `#E3EEE7` | Tinted backgrounds, selected states |
| `heritage-gold-600` | `#B8912F` | Badge/jewelry, darker — text-safe accent |
| `heritage-gold-400` | `#D4AF5A` | Headwrap, badge fill — **primary accent** |
| `heritage-gold-100` | `#F3E6C4` | Subtle highlight backgrounds |
| `akara-brown-600` | `#8B5A2B` | Fried akara, frying pan — food-tone accent |
| `warm-ivory-50` | `#FAF6EC` | Signage background — **app base background** |
| `charcoal-900` | `#2B2620` | Warm-tinted near-black — primary text |
| `stone-500` | `#6B6459` | Warm mid-gray — secondary text |
| `stone-200` | `#E4DCC9` | Warm border/divider color |

**Decision note:** Grays are warm-tinted (leaning brown, not blue) throughout, so neutral UI surfaces (borders, secondary text, disabled states) never feel cold or clinical against the green/gold/ivory palette.

**Accessibility flag:** `heritage-gold-400` does **not** meet WCAG AA contrast for small text on `warm-ivory-50`. Use it for large text (24px+/bold 19px+), icons, backgrounds behind dark text, and decorative accents only. For gold used as text (links, small labels), use `heritage-gold-600`, which does meet AA.

---

## 3. Semantic Color Tokens

Mapped to shadcn/ui's semantic token convention so components (`components/ui/`) theme consistently without per-component overrides:

| Semantic token | Light value | Usage |
|---|---|---|
| `background` | `warm-ivory-50` | App/page background |
| `foreground` | `charcoal-900` | Default text |
| `primary` | `iyalakara-green-700` | Primary buttons, active nav, links |
| `primary-foreground` | `warm-ivory-50` | Text/icons on primary surfaces |
| `secondary` | `heritage-gold-400` | Secondary buttons, highlight badges (e.g., "Combo") |
| `secondary-foreground` | `charcoal-900` | Text on secondary/gold surfaces |
| `accent` | `heritage-gold-100` | Hover backgrounds, subtle emphasis |
| `accent-foreground` | `iyalakara-green-700` | Text/icons on accent surfaces |
| `muted` | `stone-200` | Disabled backgrounds, skeleton loaders |
| `muted-foreground` | `stone-500` | Secondary/help text, captions |
| `card` | `#FFFFFF` | Product cards, elevated surfaces above base background |
| `card-foreground` | `charcoal-900` | Text on cards |
| `border` | `stone-200` | Dividers, card/input outlines |
| `input` | `stone-200` | Form field borders |
| `ring` | `iyalakara-green-700` | Focus ring color (see Section 13) |
| `destructive` | `#B3261E` | Remove-from-cart, form errors |
| `destructive-foreground` | `#FFFFFF` | Text on destructive surfaces |

**Decision note:** `ring` (focus indicator) uses primary green rather than gold, since green reliably passes AA against both the ivory background and white cards, guaranteeing a visible focus state everywhere, per Section 13.

---

## 4. Typography

| Role | Typeface | Rationale |
|---|---|---|
| **Headings** (H1–H3, hero text) | A warm serif with character, e.g. **Fraunces** or **Lora** | Echoes the heritage/premium feel of the brand mark without sacrificing legibility; used sparingly, only at heading sizes. |
| **Body, UI, labels, buttons** | A clean humanist sans-serif, e.g. **Plus Jakarta Sans** or **Inter** | Maximizes legibility on mobile at small sizes; carries all functional text (prices, descriptions, forms). |

### Type scale (mobile-first, rem-based on 16px root)

| Token | Size | Line height | Usage |
|---|---|---|---|
| `text-xs` | 0.75rem (12px) | 1rem | Captions, fine print |
| `text-sm` | 0.875rem (14px) | 1.25rem | Secondary text, labels |
| `text-base` | 1rem (16px) | 1.5rem | Body copy (minimum for readable body text) |
| `text-lg` | 1.125rem (18px) | 1.75rem | Emphasized body, product descriptions |
| `text-xl` | 1.25rem (20px) | 1.75rem | Card titles |
| `text-2xl` | 1.5rem (24px) | 2rem | H3 / section headings |
| `text-3xl` | 1.875rem (30px) | 2.25rem | H2 |
| `text-4xl` | 2.25rem (36px) | 2.5rem | H1 (scales to `text-5xl`/48px at `md:` and above) |

**Decision note:** Body text never drops below 16px, and line heights stay generous (1.5x), which supports both readability on small screens and the accessibility guidance in Section 13.

---

## 5. Spacing System

4px base unit (Tailwind's default scale), used consistently for padding, margin, and gap:

| Token | Value | Typical usage |
|---|---|---|
| `space-1` | 4px | Icon-to-label gaps |
| `space-2` | 8px | Tight internal padding (chips, badges) |
| `space-3` | 12px | Form field padding |
| `space-4` | 16px | Default card padding, base gutter |
| `space-6` | 24px | Section internal spacing |
| `space-8` | 32px | Component-to-component spacing |
| `space-12` | 48px | Section-to-section spacing (mobile) |
| `space-16` | 64px | Section-to-section spacing (desktop) |

**Decision note:** A single 4px-based scale (rather than a custom scale) keeps spacing decisions fast and consistent, matching the "avoid unnecessary complexity" principle in `CLAUDE.md`.

---

## 6. Border Radius

| Token | Value | Usage |
|---|---|---|
| `radius-sm` | 6px | Inputs, small chips |
| `radius-md` | 10px | Buttons, tags |
| `radius-lg` | 16px | Cards, product images |
| `radius-xl` | 24px | Hero panels, modals/drawers |
| `radius-full` | 9999px | Pills, avatar/badge shapes, quantity stepper |

**Decision note:** Moderate rounding throughout (never fully square, never excessively rounded) supports the "warm but premium" balance — sharp corners read as institutional, overly-rounded corners read as playful/childish, neither of which matches the brand.

---

## 7. Shadows

Warm-tinted (brown-black, not pure black) shadows to stay consistent with the palette:

| Token | Value (approx.) | Usage |
|---|---|---|
| `shadow-sm` | `0 1px 2px rgba(43,38,32,0.06)` | Resting cards |
| `shadow-md` | `0 4px 12px rgba(43,38,32,0.10)` | Hovered/raised cards, dropdowns |
| `shadow-lg` | `0 12px 32px rgba(43,38,32,0.16)` | Modals, drawers (cart, mobile nav) |

**Decision note:** Low opacity throughout — elevation should read as a subtle lift, not a hard drop shadow, consistent with "premium" restraint.

---

## 8. Grid System

- **Container:** max-width `1280px`, centered, horizontal padding `space-4` (16px) on mobile, `space-8` (32px) at `lg:` and above.
- **Product grids:** 1 column on mobile (`< 640px`), 2 columns at `sm:`, 3 at `lg:`, 4 at `xl:`. Gap uses `space-4` on mobile, `space-6` at `lg:` and above.
- **Form layouts** (checkout): single column at all breakpoints — a two-column checkout form adds complexity without benefit on the primary (mobile) surface.

---

## 9. Responsive Breakpoints

Tailwind's default breakpoints, used mobile-first (base styles target the smallest viewport, larger breakpoints add/enhance):

| Breakpoint | Min width | Primary use |
|---|---|---|
| *(base)* | 0px | Phones — the primary design target per the PRD |
| `sm` | 640px | Large phones / small tablets — product grid goes to 2 columns |
| `md` | 768px | Tablets — nav may expand from hamburger to inline |
| `lg` | 1024px | Small desktops — product grid goes to 3 columns |
| `xl` | 1280px | Desktops — product grid goes to 4 columns, container reaches max-width |

---

## 10. Icon Guidance

- Use a single, consistent stroke-based icon set: **Lucide** (the default pairing with shadcn/ui, keeping dependencies minimal per `CLAUDE.md`).
- Consistent stroke weight (default 1.5–2px) across the app; never mix filled and outlined icon styles.
- Icons inherit `currentColor` by default (so they follow text color/state); use `heritage-gold-600` or `primary` only to indicate a specific state (e.g., cart item count badge).
- Icon sizes map to the type scale they sit beside (16px icon next to `text-sm`, 20px next to `text-base`, etc.) so icon and text always feel proportionate.
- Icons are always paired with a visible or `aria-label` text equivalent — never the sole means of conveying meaning (e.g., "remove item" has both an icon and an accessible label, not an icon alone).

---

## 11. Motion Principles

Framer Motion is in the approved stack (`CLAUDE.md`); motion is used to reinforce feedback and hierarchy, never as decoration:

- **Purposeful:** every animation confirms an action (added to cart, item removed, form submitted) or orients the user (page/section transition), nothing animates "for effect."
- **Subtle:** motion should be felt more than seen — small translations/opacity/scale changes, not large or bouncy movements.
- **Respect user preference:** all motion must honor `prefers-reduced-motion`, falling back to instant state changes.
- **Non-blocking:** animations never delay a user's ability to take the next action (e.g., "add to cart" feedback should not block a second click).

---

## 12. Animation Timing

| Token | Duration | Easing | Usage |
|---|---|---|---|
| `duration-fast` | 120ms | ease-out | Micro-interactions: button press, hover state |
| `duration-base` | 200ms | ease-out (enter) / ease-in (exit) | Card hover lift, dropdown/menu open |
| `duration-slow` | 350ms | ease-in-out | Drawer (cart) open/close, page-section transitions |
| `duration-feedback` | 250ms | ease-out, slight scale | "Added to cart" confirmation micro-animation |

**Decision note:** No animation exceeds ~350ms. Longer durations feel sluggish on mobile and work against the "fast, low-friction" ordering experience the PRD prioritizes.

---

## 13. Hover States

Hover is an enhancement, never the sole affordance (see Focus States below — every hover state has a keyboard/focus equivalent).

| Element | Hover behavior |
|---|---|
| Primary button | Background darkens to `iyalakara-green-900`; `shadow-sm` → `shadow-md` |
| Secondary/gold button | Background darkens to `heritage-gold-600` |
| Product card | `shadow-sm` → `shadow-md`, slight scale (1.01–1.02), image scale (1.03) inside its clipped container |
| Text link | Color shifts to `iyalakara-green-900`; underline appears if not already present |
| Icon button (cart, remove) | Circular `accent` background fades in behind the icon |

---

## 14. Focus States

Focus visibility is non-negotiable for the checkout/cart flow, which must be fully keyboard-operable per the PRD's non-functional requirements:

- Every interactive element (links, buttons, form fields, quantity steppers) shows a visible focus ring on keyboard focus: 2px `ring` (`iyalakara-green-700`) with a 2px offset from the element.
- Focus is never suppressed (`outline: none` without a replacement is disallowed).
- Focus order follows visual/DOM order (top-to-bottom, left-to-right); no positive `tabindex` values.
- On the cart and checkout pages specifically, focus moves logically through: item list → quantity controls → remove → summary → primary action, with no keyboard traps.

---

## 15. Accessibility Guidelines

- **Contrast:** All text/background pairs must meet WCAG AA — 4.5:1 for body text, 3:1 for large text (24px+) and UI component boundaries. See the gold-contrast flag in Section 2.
- **Color is never the only signal:** e.g., spice-level or "sold out" states must pair color with an icon and/or text label.
- **Touch targets:** minimum 44×44px on all interactive elements on mobile (buttons, quantity steppers, remove icons).
- **Forms:** labels are always visible (not placeholder-only), errors are announced via `aria-live="polite"` and associated with their field via `aria-describedby`, matching the React Hook Form + Zod validation approach in `ARCHITECTURE.md`.
- **Cart updates:** changes to cart count/total are announced via a polite live region so screen reader users get feedback without an explicit page reload.
- **Images:** all product photography uses descriptive alt text (e.g., "Plate of golden fried akara with pepper sauce"), not filenames or "image of...".
- **Motion:** all Framer Motion animations respect `prefers-reduced-motion: reduce`.
- **Landmarks:** semantic HTML (`header`, `nav`, `main`, `footer`) and heading order (no skipped levels) throughout, supporting screen-reader navigation.

---

## 16. Recommended Tailwind Theme Tokens

The following token names are recommended for the Tailwind theme configuration (documented here as a reference, not as implementation code — actual config authoring happens during implementation):

| Category | Token names |
|---|---|
| Colors | `iyalakara-green-{100,500,700,900}`, `heritage-gold-{100,400,600}`, `akara-brown-600`, `warm-ivory-50`, `charcoal-900`, `stone-{200,500}`, plus the semantic set in Section 3 (`background`, `foreground`, `primary`, `secondary`, `accent`, `muted`, `card`, `border`, `input`, `ring`, `destructive`) |
| Font families | `font-heading` (Fraunces/Lora), `font-body` (Plus Jakarta Sans/Inter) |
| Font sizes | `text-xs` through `text-4xl`/`text-5xl` per Section 4 |
| Spacing | Default Tailwind 4px scale (`space-1` through `space-16` as referenced in Section 5); no custom scale needed |
| Border radius | `radius-sm`, `radius-md`, `radius-lg`, `radius-xl`, `radius-full` per Section 6 |
| Box shadow | `shadow-sm`, `shadow-md`, `shadow-lg` per Section 7 |
| Screens (breakpoints) | Default Tailwind breakpoints (`sm`, `md`, `lg`, `xl`) per Section 9; no custom breakpoints needed |
| Transition duration | `duration-fast` (120ms), `duration-base` (200ms), `duration-slow` (350ms) per Section 12 |

**Decision note:** Wherever a Tailwind default (spacing scale, breakpoints) already satisfies the brand's needs, this system reuses it rather than defining a custom scale, keeping the theme configuration minimal and maintainable.

---

## Engineering Decisions

The following design decisions are approved and should remain stable during development:

1. **Primary brand color is `iyalakara-green-700`**, sampled from the apron/wordmark in the approved brand photography; gold is a secondary accent, not a competing primary.
2. **`heritage-gold-400` is restricted to large text, icons, and backgrounds** — never used as small body/label text — due to a confirmed AA contrast failure at that size against the ivory background.
3. **Two-font system**: a warm serif (Fraunces/Lora) for headings only, a humanist sans (Plus Jakarta Sans/Inter) for all body and UI text. The brand's script wordmark is logo-only and never used as a UI typeface.
4. **All neutrals are warm-tinted** (stone/charcoal, not blue-gray), so the interface stays visually consistent with the green/gold/ivory palette even in text and borders.
5. **Single 4px spacing scale and default Tailwind breakpoints** are reused as-is; no custom spacing or breakpoint scale is introduced.
6. **Moderate border radius throughout** (never square, never pill-heavy except for true pill elements like tags and the quantity stepper).
7. **Focus rings always use `iyalakara-green-700`**, independent of the surface's local accent color, guaranteeing a consistent, always-visible keyboard focus indicator.
8. **All motion is capped at 350ms, purposeful, and respects `prefers-reduced-motion`.** Motion is feedback, not decoration.
9. **Icon set is fixed to Lucide**, stroke-based, no mixing with filled icon styles.
