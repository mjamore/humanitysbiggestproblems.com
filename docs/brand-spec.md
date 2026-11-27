# Brand Spec

How Humanity's Biggest Problems looks, and which Design Token carries each rule. Values live in `app/globals.css` and `app/layout.tsx`; this file explains them. Change the brand here first, then in the tokens (`DESIGN.md` → "Apply a Brand Spec").

## Character

Night sky over graph paper: a near-black background, warm cream text, one amber accent, and three Field colors that read as points in a graph. Quiet and precise rather than loud. Decoration (the grid, the glow, the Problem Graph) stays faint and fades toward the edges.

## Theme

Dark is the default (`ThemeProvider defaultTheme="dark"` in `app/layout.tsx`). Light mode exists for people who choose it: warm paper and ink, with the accent and Field colors darkened to keep AA contrast.

## Color

| Role                   | Token                                | Dark                      | Light            |
| ---------------------- | ------------------------------------ | ------------------------- | ---------------- |
| Page                   | `--background`                       | near-black, slightly blue | warm paper       |
| Text                   | `--foreground`                       | warm cream                | ink              |
| Secondary text         | `--muted-foreground`                 | cool grey                 | slate            |
| Raised surfaces        | `--card`, `--popover`                | one step above the page   | near-white       |
| Accent and main action | `--primary`, `--ring`                | amber                     | deep amber       |
| Hover surfaces         | `--accent`, `--secondary`, `--muted` | dark slate                | light sand       |
| Hairlines              | `--border`, `--input`                | cream at 8% / 14%         | ink at 12% / 18% |

The amber accent marks emphasis: the italic half of the hero headline, Eyebrows, the status dot, the current stage in the Scope Chain and primary buttons. Use it sparingly; most of the page is cream on near-black.

## Field Colors

Each Field has one color, used for its dot, its graph nodes and edges, and the notation on its candidate cards. They are chart tokens, read through `components/patterns/field-tone.ts`:

| Field            | Token       | Hue        |
| ---------------- | ----------- | ---------- |
| Mathematics      | `--chart-1` | amber      |
| Natural science  | `--chart-2` | teal       |
| Computer science | `--chart-3` | periwinkle |

Mathematics shares the brand amber on purpose: the logo's top dot is both. `--chart-4` (coral) and `--chart-5` (lime) are spares for real charts.

## Type

| Use                                | Family           | Token                                             |
| ---------------------------------- | ---------------- | ------------------------------------------------- |
| Display headings (H1, H2)          | Instrument Serif | `--font-heading` → `--font-serif`, regular weight |
| Body, UI headings (H3, H4), labels | Geist            | `--font-sans`                                     |
| Eyebrows, notation, code, graph    | Geist Mono       | `--font-mono`                                     |

Instrument Serif has one weight; never set it bold. Italic is for emphasis inside a display heading. Eyebrows are mono, uppercase, `tracking-widest`, `text-xs`.

## Shape

`--radius` is `0.5rem`. With the Luma Style this gives pill buttons and badges and softly rounded cards.

## Logo

`components/patterns/brand-mark.tsx`: a faint triangle joining three dots in the Field Colors (Mathematics top, Natural science bottom right, Computer science bottom left). `app/icon.svg` is a static copy for the favicon; update it by hand if the palette changes.

## Motion

Entrances rise and fade in once, in sequence (the Hero). The Problem Graph breathes and sends short dashes along its edges. All motion stops for people who prefer reduced motion.

## Do and don't

- Do keep body copy in `--muted-foreground` and save `--foreground` for headings and key text.
- Do keep decorative layers faint (5% grid lines, 12–15% glows).
- Don't introduce new hues. A new need maps to an existing token or goes to the user.
- Don't use a Field Color for anything that isn't about that Field, except the amber accent noted above.
