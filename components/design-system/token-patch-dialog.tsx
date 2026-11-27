"use client"

import { CheckIcon, CopyIcon, DownloadIcon } from "lucide-react"
import { useState, type ReactElement, type ReactNode } from "react"

import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { ScrollArea } from "@/components/ui/scroll-area"
import { useTokenBaseline, useTokenOverrides } from "@/lib/design-system/hooks"
import { buildTokenPatch } from "@/lib/design-system/token-patch"

/** Exports the current Token Overrides as a Token Patch (copy or download). */
export function TokenPatchDialog({
  trigger,
  children,
}: {
  trigger: ReactElement
  children: ReactNode
}) {
  const overrides = useTokenOverrides()
  const baseline = useTokenBaseline()
  const [patch, setPatch] = useState("")
  const [copied, setCopied] = useState(false)

  const onOpenChange = (open: boolean) => {
    if (open && baseline) setPatch(buildTokenPatch(overrides, baseline))
    setCopied(false)
  }

  const copy = async () => {
    await navigator.clipboard.writeText(patch)
    setCopied(true)
  }

  const download = () => {
    const url = URL.createObjectURL(new Blob([patch], { type: "text/markdown" }))
    const link = document.createElement("a")
    link.href = url
    link.download = "token-patch.md"
    link.click()
    URL.revokeObjectURL(url)
  }

  return (
    <Dialog onOpenChange={onOpenChange}>
      <DialogTrigger render={trigger}>{children}</DialogTrigger>
      <DialogContent className="sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>Token Patch</DialogTitle>
          <DialogDescription>
            Give this to an agent working in the codebase. It applies your Token Overrides to
            app/globals.css (and app/layout.tsx for fonts), then runs npm run validate.
          </DialogDescription>
        </DialogHeader>
        <ScrollArea className="h-96 rounded-lg border bg-muted">
          <pre className="p-4 font-mono text-xs whitespace-pre-wrap">{patch}</pre>
        </ScrollArea>
        <DialogFooter>
          <Button variant="outline" onClick={download}>
            <DownloadIcon data-icon="inline-start" />
            Download .md
          </Button>
          <Button onClick={() => void copy()}>
            {copied ? (
              <CheckIcon data-icon="inline-start" />
            ) : (
              <CopyIcon data-icon="inline-start" />
            )}
            {copied ? "Copied" : "Copy"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
