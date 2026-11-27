# DESIGN.md

The rules of this project's design system, and where its source of truth lives. This file only **points** at the code. Token values, component lists and variants are never copied here; read them from the files below or browse them on `/design-system` (`npm run dev`).

The system comes from [web-starter](https://github.com/mjamore/web-starter). Terms in **bold** are defined in `CONTEXT.md` → "Design system".

## Rules

1. **Use, extend, create, in that order.**
   1. A **Pattern** already does it? Use it.
   2. A **Primitive** does it? Use it.
   3. Almost? Add a **variant** to the Primitive or Pattern (`cva`), not a call-site `className`.
   4. Nothing fits and it will recur? Create a **Pattern** from Primitives.
   5. Truly new UI element? Add a Primitive with `npx shadcn@latest add <name>` before writing one yourself.
2. **Every visual value is a Design Token.** Use semantic utilities: colors like `bg-primary` and `text-muted-foreground`, the spacing scale (`p-4`, `gap-6`, `h-275`), the radius scale (`rounded-lg`), the shadow scale (`shadow-md`) and the font utilities (`font-heading`, `font-mono`). Never use literals, arbitrary values or Tailwind's raw palette.
3. **Pages only arrange.** A **Page** (`app/**`) composes Patterns and Primitives with layout utilities. Text goes through the Typography Primitives, width through `Container`, vertical rhythm through `Section`.
4. **Primitives stay close to shadcn/ui.** Change them only through Design Tokens or new variants, so upstream fixes stay easy to pull (`npx shadcn@latest add <name> --diff`). The exception is `components/ui/typography.tsx`, which is ours (see its header comment).
5. **Only native tokens.** Tokens are the ones shadcn/ui and Tailwind already define; don't invent token vocabularies. See `docs/adr/0017-only-native-shadcn-and-tailwind-tokens.md`.
6. **Field colors are chart tokens.** Mathematics is `--chart-1`, Natural science `--chart-2`, Computer science `--chart-3`. Patterns read them only through `components/patterns/field-tone.ts`.
7. **Motion uses native utilities and respects reduced motion.** Use `tw-animate-css` (`animate-in`, `fade-in`, `delay-*`) and Tailwind (`animate-ping`) behind `motion-safe:`, or SVG `<animate>` hidden with `motion-reduce:hidden`. No custom `@keyframes` or classes in `globals.css`.
8. **Dark is the default theme.** Every color token has a light and a dark value, and both must pass WCAG AA (enforced by tests). Check both modes (press `d`) before handing back UI work.

## Where things live

| What                                  | Source of truth                                                                                                                |
| ------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| Brand (palette, type, Field colors)   | `docs/brand-spec.md`, translated into the token values below                                                                   |
| Design Token values                   | `app/globals.css`: values in `:root` (light and mode-independent) and `.dark`; names mapped for Tailwind in `@theme inline`    |
| Font families                         | `app/layout.tsx` (`next/font`), bound to `--font-sans` / `--font-mono` / `--font-serif`; `--font-heading` in `app/globals.css` |
| Which tokens exist, Editable vs Fixed | `lib/design-system/token-manifest.ts` (the **Token Manifest**)                                                                 |
| Primitives                            | `components/ui/` (shadcn/ui, Base UI, Style: Luma). Typography: `components/ui/typography.tsx`                                 |
| Patterns                              | `components/patterns/`; Field color map in `components/patterns/field-tone.ts`                                                 |
| Feature Components                    | `components/auth/` (Supabase auth forms and buttons)                                                                           |
| Icons that lucide-react lacks         | `components/icons/`                                                                                                            |
| Token values for non-CSS renderers    | `lib/brand-colors.ts` (reads `globals.css`; used by `app/opengraph-image.tsx`)                                                 |
| Design System Page                    | `app/design-system/page.tsx` → `components/design-system/` (Token Panel, Showcase)                                             |
| Showcase entries                      | `components/design-system/showcase/`                                                                                           |
| Token Override / Token Patch logic    | `lib/design-system/`                                                                                                           |
| Lint guardrails                       | `.oxlintrc.json`, `lint/design-tokens.mjs`                                                                                     |

## How to…

### Add a variant

Add it to the component's `cva` variants (e.g. `buttonVariants` in `components/ui/button.tsx`), using tokens only, then add it to that component's Showcase demo.

### Add a Pattern

Create `components/patterns/<name>.tsx`, composed of Primitives and tokens, with a one-line doc comment saying what it is for. Add a Showcase entry in `components/design-system/showcase/patterns.tsx`; `npm run validate` fails until you do. Non-component helpers (like `field-tone.ts`) are `.ts` files and need no entry.

### Add a Primitive

`npx shadcn@latest add <name>`, then add a Showcase entry to the matching `components/design-system/showcase/primitives-*.tsx` file. Leave the generated code as shadcn wrote it.

### Add a Feature Component

Put components with data, auth or other behavior in `components/<feature>/`. Build them from Primitives and Patterns. The token lint rules apply; they need no Showcase entry.

### Use a token outside CSS

Renderers that can't read CSS variables (`next/og` images) get hex values from `lib/brand-colors.ts`, which reads `app/globals.css` at build time. Never copy a token value into code.

### Apply a Token Patch

Follow the patch's own steps. Values change in place in `app/globals.css` (`:root` / `.dark`), and fonts in `app/layout.tsx`. Update `docs/brand-spec.md` to match, then run `npm run validate`.

### Apply a Brand Spec

The brand lives in `docs/brand-spec.md`; edit it there, don't overwrite this file. Translate each change into Design Token values: edit `app/globals.css` directly, or use the Token Panel and export a Token Patch. Map each brand rule to an existing token. Where a rule needs something the tokens can't express, raise it with the user rather than inventing one-off styles.

### Make a Fixed Token editable (or add a token)

1. Declare its value in `app/globals.css` `:root` (and `.dark` if it differs per mode).
2. Map it in `@theme inline` (`--name: var(--name);`) so utilities read the live variable.
3. Move it from `FIXED_TOKENS` to `EDITABLE_TOKENS` in the Token Manifest.
4. A brand-new token (not native to shadcn/Tailwind) also needs an ADR, per ADR-0017.

### Change the Style

Not supported by the Design System Page. Primitives' shapes come from the shadcn Style (Luma) and are code, not tokens. Changing Style means regenerating Primitives with the shadcn CLI, which overwrites them. Discuss it with the user first.

## Enforcement

`npm run validate` runs all of these:

- **Lint** (`npm run lint`) in Pages and everything under `components/` except Primitives (Patterns, Feature Components, icons, the Design System Page) and `lib/`:
  - no arbitrary values
  - no default-palette colors
  - no hard-coded colors
  - no color literals in `style`
  - a warning when classes copy an existing component
- **Lint**, Pages only: no raw text size, weight, letter spacing or line height (use Typography), and no `max-w-*` / `container` (use `Container`).
- **Tests**:
  - The Token Manifest matches `app/globals.css`.
  - Every Tailwind theme variable is classified as Editable or Fixed.
  - Every token pair in `CONTRAST_PAIRS` meets WCAG AA in both light and dark mode.
  - Every file in `components/ui` and `components/patterns` has a Showcase entry.
  - The Token Patch and Token Override logic is covered.
