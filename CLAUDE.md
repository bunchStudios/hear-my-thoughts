@AGENTS.md

## Project rules
- Colours only in `app/styles/theme.css`; use semantic Tailwind tokens (`bg-accent`, `text-muted-foreground`), never raw palette classes.
- shadcn/ui components from `components/ui` for interactive elements; `cn()` for conditional classes.
- Logic in `hooks/` and `lib/`; shared state in Zustand stores (`stores/use<Feature>Store.ts`).
- Icons: lucide-react. Illustrations: `components/art/`.
- Never invent claims (reviews, stats, delivery promises). Placeholders use `[...]`.
- Read `DESIGN.md` before UI changes.
