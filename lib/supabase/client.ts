import { supabaseConfig } from "./config";
import { createBrowserClient } from "@supabase/ssr";

export function createClient() {
  return createBrowserClient(
    supabaseConfig.url!,
    supabaseConfig.publishableKey!,
  );
}
