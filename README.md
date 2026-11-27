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

## Feedback and issues

Report issues in the [GitHub repository](https://github.com/mjamore/humanitysbiggestproblems.com/issues).
