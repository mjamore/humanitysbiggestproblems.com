import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { Suspense } from "react"

import { DesignSystemShell } from "@/components/design-system/design-system-shell"
import { designSystemEnabled } from "@/lib/design-system/enabled"

export const metadata: Metadata = {
  title: "Design System",
  robots: { index: false },
}

/** Dev-only by default; set NEXT_PUBLIC_DESIGN_SYSTEM=true to ship it. */
export default function DesignSystemPage() {
  if (!designSystemEnabled) notFound()
  // Cache Components: some Showcase demos (Calendar) read the current time, so they
  // render per request instead of at prerender.
  return (
    <Suspense>
      <DesignSystemShell />
    </Suspense>
  )
}
