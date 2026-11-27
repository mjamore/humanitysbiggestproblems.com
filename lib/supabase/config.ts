// The local Supabase CLI ships a public anon key for its development stack.
const localSupabase = {
  url: "http://127.0.0.1:55321",
  publishableKey:
    "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZS1kZW1vIiwicm9sZSI6ImFub24iLCJleHAiOjE5ODM4MTI5OTZ9.CRXP1A7WOeoJeXxjNni43kdQwgnWNReilDMblYTn_I0",
}

export const supabaseConfig =
  process.env.NODE_ENV === "development"
    ? localSupabase
    : {
        url: process.env.NEXT_PUBLIC_SUPABASE_URL,
        publishableKey: process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY,
      }

/** False until the hosted Supabase project's public URL and key are configured. */
export const hasEnvVars = Boolean(supabaseConfig.url && supabaseConfig.publishableKey)
