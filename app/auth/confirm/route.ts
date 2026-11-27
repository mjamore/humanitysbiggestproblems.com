import type { EmailOtpType } from "@supabase/supabase-js"
import { redirect } from "next/navigation"
import type { NextRequest } from "next/server"

import { createClient } from "@/lib/supabase/server"

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const tokenHash = searchParams.get("token_hash")
  const type: EmailOtpType | null = searchParams.get("type")
  const next = searchParams.get("next") ?? "/"

  if (tokenHash && type) {
    const supabase = await createClient()
    const { error } = await supabase.auth.verifyOtp({ type, token_hash: tokenHash })
    if (!error) {
      // Send the user to the requested page, or the home page.
      redirect(next)
    } else {
      redirect(`/auth/error?error=${encodeURIComponent(error.message)}`)
    }
  }

  redirect(`/auth/error?error=${encodeURIComponent("No token hash or type")}`)
}
