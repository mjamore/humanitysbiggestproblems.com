"use client"

import { createContext, useContext, useMemo, useSyncExternalStore } from "react"

import type { TokenSource } from "./css-tokens"
import { overrideStore, type TokenBaseline, type TokenOverrides } from "./overrides"
import { EDITABLE_TOKENS } from "./token-manifest"

/** The `<style>` element Token Overrides are written to. */
export const OVERRIDE_STYLE_ID = "token-overrides"

export function useTokenOverrides(): TokenOverrides {
  return useSyncExternalStore(
    overrideStore.subscribe,
    overrideStore.getSnapshot,
    overrideStore.getServerSnapshot,
  )
}

const TokenSourceContext = createContext<TokenSource | null>(null)

/** Provides the app/globals.css token values (read on the server) to the client. */
export function TokenSourceProvider({
  source,
  children,
}: {
  source: TokenSource
  children: React.ReactNode
}) {
  return <TokenSourceContext value={source}>{children}</TokenSourceContext>
}

const NEXT_FONT_TOKENS = EDITABLE_TOKENS.filter((token) => token.source === "next/font")

/**
 * next/font declares its variables in a class on `<html>`. Read them from that rule rather
 * than computed style, which would include Token Overrides.
 */
function readNextFontValues(): Record<string, string> {
  const html = document.documentElement
  const values: Record<string, string> = {}
  for (const sheet of Array.from(document.styleSheets)) {
    let rules: CSSRuleList
    try {
      rules = sheet.cssRules
    } catch {
      continue // cross-origin stylesheet (e.g. Google Fonts)
    }
    for (const rule of Array.from(rules)) {
      if (!(rule instanceof CSSStyleRule)) continue
      const selector = rule.selectorText.trim()
      if (!/^\.[\w-]+$/.test(selector) || !html.classList.contains(selector.slice(1))) continue
      for (const token of NEXT_FONT_TOKENS) {
        const value = rule.style.getPropertyValue(token.name).trim()
        if (value) values[token.name] = value
      }
    }
  }
  return values
}

let cachedFonts: Record<string, string> | null = null
const fontStore = {
  subscribe: () => () => {},
  getSnapshot: () => {
    cachedFonts ??= readNextFontValues()
    return cachedFonts
  },
  getServerSnapshot: (): Record<string, string> | null => null,
}

/** Code values of every Editable Token, or null until available on the client. */
export function useTokenBaseline(): TokenBaseline | null {
  const source = useContext(TokenSourceContext)
  const fonts = useSyncExternalStore(
    fontStore.subscribe,
    fontStore.getSnapshot,
    fontStore.getServerSnapshot,
  )
  return useMemo(() => {
    if (!source || !fonts) return null
    const baseline: TokenBaseline = { global: {}, light: {}, dark: {} }
    for (const token of EDITABLE_TOKENS) {
      if (token.scope === "mode") {
        if (source.root[token.name]) baseline.light[token.name] = source.root[token.name]
        if (source.dark[token.name]) baseline.dark[token.name] = source.dark[token.name]
      } else {
        baseline.global[token.name] = source.root[token.name] ?? fonts[token.name] ?? ""
      }
    }
    return baseline
  }, [source, fonts])
}
