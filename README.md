# Humanity's Biggest Problems

An open platform for working on unanswered questions in mathematics, natural science and computer science.

## Clone and run locally

1. Start Docker Desktop and the local Supabase project:

   ```bash
   npx --yes supabase@2.122.1 start -x realtime,storage-api,imgproxy,postgres-meta,studio,edge-runtime,logflare,vector,supavisor > /dev/null
   ```

2. Install dependencies and start Next.js:

   ```bash
   npm ci
   npm run dev
   ```

   Open [humanitysbiggestproblems.localhost](https://humanitysbiggestproblems.localhost/).
   Portless requires Node.js 24 or later and may request sudo to set up HTTPS.
   Local authentication uses the
   dedicated Supabase instance on port 55321 and its public anon key. Use a
   synthetic account for local sign-in.

Hosted builds use `NEXT_PUBLIC_SUPABASE_URL` and
`NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` from the deployment's public build
configuration.

<!-- Relaunch: if the hosted Supabase project needs a database password, create a
fresh credential in Supabase and store it in the Vault for the workload that
needs it. The old laptop copy of NEXT_PUBLIC_SUPABASE_PW was removed when the
project was inactive. Database passwords belong on the server. -->

## Design system

The UI is built on a token-based design system from [web-starter](https://github.com/mjamore/web-starter): Next.js, shadcn/ui (Base UI) and Tailwind CSS v4. Every color, font, size, spacing unit, radius and shadow is a Design Token in `app/globals.css`, and Pages are assembled from reusable Patterns (`components/patterns`) and Primitives (`components/ui`).

- `/design-system` (dev only) shows every component and lets you edit tokens live, then export a Token Patch for an agent to apply.
- [`DESIGN.md`](./DESIGN.md) has the rules, [`docs/brand-spec.md`](./docs/brand-spec.md) the brand, and [`AGENTS.md`](./AGENTS.md) the instructions for coding agents.

Before committing, run:

```bash
npm run validate   # typecheck + format check + lint + tests + production build
```

## Feedback and issues

Report issues in the [GitHub repository](https://github.com/mjamore/humanitysbiggestproblems.com/issues).
