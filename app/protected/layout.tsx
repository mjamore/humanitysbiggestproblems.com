import { Suspense } from "react"

import { AuthButton } from "@/components/auth/auth-button"
import { EnvVarWarning } from "@/components/auth/env-var-warning"
import { Section } from "@/components/patterns/section"
import { SiteHeader } from "@/components/patterns/site-header"
import { hasEnvVars } from "@/lib/supabase/config"

export default function ProtectedLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SiteHeader
        brand="Humanity's Biggest Problems"
        action={
          hasEnvVars ? (
            <Suspense>
              <AuthButton />
            </Suspense>
          ) : (
            <EnvVarWarning />
          )
        }
      />
      <main>
        <Section>{children}</Section>
      </main>
    </>
  )
}
