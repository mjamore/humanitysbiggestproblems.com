"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useSyncExternalStore } from "react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { useTokenOverrides } from "@/lib/design-system/hooks"
import { countOverrides, overrideStore } from "@/lib/design-system/overrides"

import { TokenPatchDialog } from "./token-patch-dialog"

const noop = () => () => {}
const isFramed = () => window.self !== window.top

/**
 * Reminds the user, on every page, that Token Overrides are active in this browser.
 * Hidden on the Design System Page (its Token Panel shows the same controls) and inside
 * the home preview iframe.
 */
export function TokenOverridesBanner() {
  const overrides = useTokenOverrides()
  const pathname = usePathname()
  const framed = useSyncExternalStore(noop, isFramed, () => true)
  const count = countOverrides(overrides)

  if (count === 0 || framed || pathname.startsWith("/design-system")) return null

  return (
    <aside
      aria-label="Token Overrides"
      className="fixed inset-x-4 bottom-4 z-50 mx-auto flex w-fit flex-wrap items-center gap-2 rounded-full border bg-popover p-2 pl-4 text-sm text-popover-foreground shadow-lg"
    >
      <span>Token Overrides active</span>
      <Badge variant="secondary">{count}</Badge>
      <Button
        size="sm"
        variant="ghost"
        render={<Link href="/design-system" />}
        nativeButton={false}
      >
        Edit
      </Button>
      <TokenPatchDialog trigger={<Button size="sm" variant="outline" />}>Export</TokenPatchDialog>
      <Button size="sm" variant="destructive" onClick={() => overrideStore.reset()}>
        Reset
      </Button>
    </aside>
  )
}
