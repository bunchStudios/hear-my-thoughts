# Hear My Thoughts — store front end

Next.js 16 (App Router, Cache Components) · React 19 · Tailwind v4 · shadcn/ui (Base UI) · Zustand.

```bash
npm install
npm run dev     # http://localhost:3000 → redirects to /in, /us or /eu
npm run build
npm run lint
```

## Structure
- `app/[locale]/` — storefront routes per market (`in` INR, `us` USD, `eu` EUR). `proxy.ts` picks the locale from the saved cookie, then country.
- `app/styles/theme.css` — the only place colour values live. See `DESIGN.md`.
- `lib/catalog.ts` — **sample** catalogue and prices (to be replaced by the backend/admin).
- `stores/` — Zustand (cart persisted to localStorage; product view state).
- `components/art/` — placeholder covers, inside-page renders and mascot.
- `legacy-writing-page/` — the previous hearmythoughts.in writing page, kept for reference.

## Not built yet
Checkout + Razorpay, accounts (email OTP), order tracking, admin/inventory, search, help and legal pages.
