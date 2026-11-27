"use client"

import { useState } from "react"

import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { cn } from "@/lib/utils"

const WIDTHS = {
  mobile: "max-w-sm",
  tablet: "max-w-3xl",
  desktop: "max-w-none",
} as const

type Width = keyof typeof WIDTHS

/** The home Page in an iframe. It picks up Token Overrides live via localStorage. */
export function HomePreview() {
  const [width, setWidth] = useState<Width>("desktop")
  return (
    <div className="flex flex-col gap-4">
      <ToggleGroup
        variant="outline"
        size="sm"
        value={[width]}
        onValueChange={(value: string[]) => {
          if (value[0] && value[0] in WIDTHS) setWidth(value[0] as Width)
        }}
      >
        <ToggleGroupItem value="mobile">Mobile</ToggleGroupItem>
        <ToggleGroupItem value="tablet">Tablet</ToggleGroupItem>
        <ToggleGroupItem value="desktop">Desktop</ToggleGroupItem>
      </ToggleGroup>
      <div
        className={cn("mx-auto w-full overflow-hidden rounded-xl border shadow-sm", WIDTHS[width])}
      >
        {/* oxlint-disable-next-line react/iframe-missing-sandbox -- previews our own page; it needs scripts and same-origin localStorage for Token Overrides. */}
        <iframe src="/" title="Home page preview" className="h-screen w-full bg-background" />
      </div>
    </div>
  )
}
