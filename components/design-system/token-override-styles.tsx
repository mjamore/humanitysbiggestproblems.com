"use client"

import { useEffect } from "react"

import { loadGoogleFont, primaryFamily } from "@/lib/design-system/fonts"
import { OVERRIDE_STYLE_ID, useTokenBaseline, useTokenOverrides } from "@/lib/design-system/hooks"
import { buildOverrideCss, countOverrides } from "@/lib/design-system/overrides"
import { EDITABLE_TOKEN_BY_NAME } from "@/lib/design-system/token-manifest"

/** Applies Token Overrides to the whole document. Rendered once, in the root layout. */
export function TokenOverrideStyles() {
  const overrides = useTokenOverrides()
  const baseline = useTokenBaseline()

  useEffect(() => {
    if (!baseline) return
    let style = document.getElementById(OVERRIDE_STYLE_ID)
    if (countOverrides(overrides) === 0) {
      style?.remove()
      return
    }
    if (!style) {
      style = document.createElement("style")
      style.id = OVERRIDE_STYLE_ID
      document.head.append(style)
    }
    style.textContent = buildOverrideCss(overrides, baseline)

    for (const [name, value] of Object.entries(overrides.global)) {
      if (EDITABLE_TOKEN_BY_NAME.get(name)?.control === "font" && !value.startsWith("var(")) {
        loadGoogleFont(primaryFamily(value))
      }
    }
  }, [overrides, baseline])

  return null
}
