import { redirect } from "next/navigation"
import { Suspense } from "react"

import { H2 } from "@/components/ui/typography"
import { createClient } from "@/lib/supabase/server"

async function Welcome() {
  const supabase = await createClient()
  const { data, error } = await supabase.auth.getClaims()

  if (error || !data?.claims) {
    redirect("/auth/login")
  }

  return <H2>Welcome to Humanity&apos;s Biggest Problems</H2>
}

export default function ProtectedPage() {
  return (
    <Suspense>
      <Welcome />
    </Suspense>
  )
}
