<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# AGENTS.md

Humanity's Biggest Problems: a Next.js (App Router) site with Supabase auth, built on a **token-based design system** from [web-starter](https://github.com/mjamore/web-starter). shadcn/ui (Base UI) supplies the components and Tailwind CSS v4 the utilities. Every color, font, size, spacing unit, radius and shadow is a Design Token, and every piece of UI is built from a small set of reusable components. Your job is to keep it that way.

## Read first

- **`DESIGN.md`**: the design-system rules and where everything lives. **Read it before any UI work.**
- **`docs/brand-spec.md`**: the brand (palette, type, Field colors) and how it maps to tokens.
- **`CONTEXT.md`**: the vocabulary. The scientific domain comes first (Problem, Field, Steward, ...), then the design system (Design Token, Primitive, Pattern, Page, ...). Use these terms exactly.
- **`docs/adr/`**: decisions and why they were made. Surface conflicts; don't silently override them.

## The non-negotiables

1. **Use, extend, create, in that order.** Before writing UI, look for an existing Pattern (`components/patterns/`) or Primitive (`components/ui/`). If one almost fits, add a variant. Only create a new Pattern when nothing fits. Never hand-roll a button, card, dialog, input, badge, etc.
2. **Design Tokens only.** No hex/rgb/oklch literals, no arbitrary values (`p-[13px]`, `bg-[#123456]`), no Tailwind palette colors (`bg-blue-500`). Use semantic utilities (`bg-primary`, `text-muted-foreground`, `p-4`, `rounded-lg`, `shadow-md`). A Field's color comes only from `components/patterns/field-tone.ts`.
3. **Pages only arrange.** Files in `app/` compose Patterns and Primitives with layout utilities (grid, flex, gap). They use the Typography Primitives for text and the `Container` / `Section` Patterns for width and rhythm.
4. **Primitives change only through tokens or variants.** Never restyle a Primitive with one-off `className` overrides at the call site.
5. **Feature Components hold behavior, not styling.** Components with data or auth logic (`components/auth/`) compose Primitives and Patterns under the same token rules as Patterns.
6. **`npm run validate` must pass before you hand back any change.** It runs typecheck, format check, lint, tests and a production build. Don't report work as done while it fails; if you can't fix a failure, say so and include the output.

The lint rules and tests enforce most of this; `DESIGN.md` → "Enforcement" lists them. Don't disable a rule to get green: fix the code, or explain why an exception is needed.

## Commands

```sh
npm run dev          # https://humanitysbiggestproblems.localhost (portless); /design-system is the Design System Page
npx next dev         # plain http://localhost:3000, without portless
npm run validate     # REQUIRED before handing back: typecheck + format:check + lint + test + build
npm run format       # oxfmt (also sorts Tailwind classes)
npm run lint:fix     # oxlint autofixes
npm run test:watch   # vitest
```

Local auth needs the local Supabase stack running (see `README.md`). The home page, the auth pages and `/design-system` work without it.

Tooling is **oxlint + oxfmt + Vitest**: there is no ESLint or Prettier. Lint config: `.oxlintrc.json` (plus `lint/design-tokens.mjs`); format config: `.oxfmtrc.json`.

## Working with shadcn/ui

- Add a Primitive: `npx shadcn@latest add <name>`, then add a Showcase entry (see `DESIGN.md`). Look up APIs with the shadcn MCP server (`.mcp.json`) or the `shadcn` skill (`.claude/skills/shadcn`, `.agents/skills/shadcn`) instead of guessing.
- This project uses **Base UI**, not Radix: compose with the `render` prop (`<Button render={<Link href="/" />} nativeButton={false}>`), not `asChild`.
- The `shadcn` skill describes a "design system from a DESIGN.md" workflow that scaffolds a new app. **Don't follow it here**: this repo already has its design system, and its `DESIGN.md` is a rulebook, not a Brand Spec. Brand changes go through `docs/brand-spec.md` and the tokens (`DESIGN.md` → "Apply a Brand Spec").

## Token Patches

A user may paste a **Token Patch** exported from `/design-system`. Apply it exactly as its steps say (edit values in `app/globals.css`, fonts in `app/layout.tsx`), update `docs/brand-spec.md` if the brand changed, run `npm run validate`, then remind the user to press **Reset** in the Design System Page.

## Branches and deploys

Pre-launch work happens directly on `main` (ADR-0016); there are no long-lived branches. Every push to `main` deploys to production, so don't push without the user's go-ahead.

## Agent skills

### Issue tracker

GitHub Issues and pull requests are the public source of truth. Local `.scratch/` files are temporary planning notes only. See `docs/agents/issue-tracker.md`.

### Triage labels

Uses the default triage labels. See `docs/agents/triage-labels.md`.

### Domain docs

Uses a single-context layout. See `docs/agents/domain.md`.
