import Link from "next/link"

import { Button } from "@/components/ui/button"
import { Muted } from "@/components/ui/typography"
import { createClient } from "@/lib/supabase/server"

import { LogoutButton } from "./logout-button"

export async function AuthButton() {
  const supabase = await createClient()
  // getClaims() is faster than getUser().
  const { data } = await supabase.auth.getClaims()
  const user = data?.claims

  return user ? (
    <div className="flex items-center gap-4">
      <Muted className="hidden sm:block">{user.email}</Muted>
      <LogoutButton />
    </div>
  ) : (
    <div className="flex gap-2">
      <Button size="sm" variant="outline" render={<Link href="/auth/login" />} nativeButton={false}>
        Sign in
      </Button>
      <Button size="sm" render={<Link href="/auth/sign-up" />} nativeButton={false}>
        Sign up
      </Button>
    </div>
  )
}
