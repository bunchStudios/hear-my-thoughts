# DESIGN.md — Hear My Thoughts

Direction: **Desk buddy** (approved 2026-12-20). Minimal, clean store in the spirit of DailyObjects, Gen Z through one accent colour and a small horse mascot.

## Principles
1. **Products carry the colour.** Chrome is off-white + ink; product covers and inside pages are the only large colour areas.
2. **Inside pages first.** Every product image set starts with inside-page renders, then covers (positioning: see the layout before you buy).
3. **Mascot is rationed.** Horse appears in: wordmark, empty states, order status, 404, emails, packaging, footer, one hero cameo, shipping band. Never in product grids or checkout forms.
4. **Facts as UI.** Page counts, size, binding and GSM are set in mono so they read as specs.

## Tokens (source of truth: `app/styles/theme.css`)
| Token | Value | Use |
|---|---|---|
| background | #F6F4EF | page (off-white paper) |
| foreground | #141414 | text, primary buttons (ink) |
| surface | #FFFFFF | cards, drawers |
| surface-sunk | #EEEBE3 | image wells, product stage |
| muted-foreground | #5C5850 | secondary text |
| accent | #FF5A36 (tomato) | mascot, tags, progress, focus ring. **Never body text; never white text on it** — use ink (6.2:1) |
| accent-soft | #FFE3DA | info callouts, shipping band |
| border | #DFDAD0 | hairlines |

Accent pick: tomato over sunflower (side-by-side 2026-12-20). Tomato reads stronger on off-white; contrast handled by ink text on tomato and ink primary buttons.

## Type
- **Headings:** Bricolage Grotesque 700, tight tracking (-0.03em), balanced wrap.
- **UI/body:** Geist 400/500.
- **Specs, eyebrows, labels:** Geist Mono, uppercase eyebrows at 0.72rem / 0.08em.
- Fonts are self-hosted in `app/fonts/` (next/font/local).

## Shape & depth
- Radius 14px base; buttons are pills; chips are pills.
- Shadows only on physical objects (books, spreads), never on cards.

## Motion
- Hover: cover → inside-spread crossfade on product cards (300ms ease-out).
- Drawer: shadcn Sheet defaults. Free-shipping bar: scaleX transform.
- `prefers-reduced-motion` collapses all transitions.

## Components
`components/art/` — Mascot (poses: idle, sleep, parcel, cheer), CoverArt, InsideSpread. **All three are placeholders**: covers and spreads get replaced by renders from print files; mascot by an illustrator's final drawing.

## Open
- Final mascot drawing.
- Real per-product GSM, pen-test photos, delivery windows, price list.
