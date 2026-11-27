/**
 * Token Overrides: temporary, browser-local replacement values for Editable Tokens.
 * They are applied across the whole app (including the home preview iframe) and never
 * change the codebase on their own. Only a Token Patch does that.
 */
import packageJson from "@/package.json"

import { EDITABLE_TOKENS, EDITABLE_TOKEN_BY_NAME } from "./token-manifest"

export type ColorMode = "light" | "dark"

export interface TokenOverrides {
  /** Mode-independent tokens (typography, spacing, radius, shadow). */
  global: Record<string, string>
  /** Color tokens in light mode. */
  light: Record<string, string>
  /** Color tokens in dark mode. */
  dark: Record<string, string>
}

/** Code values of every Editable Token, as declared in app/globals.css and next/font. */
export interface TokenBaseline {
  global: Record<string, string>
  light: Record<string, string>
  dark: Record<string, string>
}

export const EMPTY_OVERRIDES: TokenOverrides = Object.freeze({
  global: {},
  light: {},
  dark: {},
})

export function overrideBucket(name: string, mode: ColorMode): keyof TokenOverrides {
  return EDITABLE_TOKEN_BY_NAME.get(name)?.scope === "mode" ? mode : "global"
}

export function countOverrides(overrides: TokenOverrides): number {
  return (
    Object.keys(overrides.global).length +
    Object.keys(overrides.light).length +
    Object.keys(overrides.dark).length
  )
}

/** The value a token has in a mode once overrides are applied. */
export function resolveToken(
  name: string,
  mode: ColorMode,
  overrides: TokenOverrides,
  baseline: TokenBaseline,
): string {
  const bucket = overrideBucket(name, mode)
  return overrides[bucket][name] ?? baseline[bucket][name] ?? ""
}

const normalize = (value: string) => value.replace(/\s+/g, " ").trim()

/** Returns a copy with `name` set, or removed when it matches the code value. */
export function setOverride(
  overrides: TokenOverrides,
  baseline: TokenBaseline,
  name: string,
  mode: ColorMode,
  value: string | null,
): TokenOverrides {
  const bucket = overrideBucket(name, mode)
  const next = { ...overrides[bucket] }
  const codeValue = baseline[bucket][name]
  if (value === null || (codeValue !== undefined && normalize(codeValue) === normalize(value))) {
    delete next[name]
  } else {
    next[name] = value
  }
  return { ...overrides, [bucket]: next }
}

const declarations = (values: Record<string, string>) =>
  Object.entries(values)
    .map(([name, value]) => `  ${name}: ${value};`)
    .join("\n")

/**
 * CSS that applies the overrides to the whole document, while keeping the Token Panel
 * (`[data-token-panel]`) on the code values so it stays usable whatever is edited.
 */
export function buildOverrideCss(overrides: TokenOverrides, baseline: TokenBaseline): string {
  const panelLight = { ...baseline.global, ...baseline.light }
  const panelDark = { ...baseline.global, ...baseline.dark }
  return [
    `:root:root {\n${declarations(overrides.global)}\n}`,
    `:root:root:not(.dark) {\n${declarations(overrides.light)}\n}`,
    `:root:root.dark {\n${declarations(overrides.dark)}\n}`,
    `:root:not(.dark) [data-token-panel] {\n${declarations(panelLight)}\n}`,
    `:root.dark [data-token-panel] {\n${declarations(panelDark)}\n}`,
  ].join("\n")
}

// --- Persistence (localStorage, shared across tabs and the home preview iframe) ---

/** Keyed by package name so Projects served on the same localhost port don't collide. */
export const STORAGE_KEY = `${packageJson.name}:token-overrides`
const CHANGE_EVENT = "token-overrides-change"

const editableNames = new Set(EDITABLE_TOKENS.map((token) => token.name))

function sanitize(value: unknown): Record<string, string> {
  if (!value || typeof value !== "object") return {}
  return Object.fromEntries(
    Object.entries(value).filter(
      (entry): entry is [string, string] =>
        editableNames.has(entry[0]) && typeof entry[1] === "string",
    ),
  )
}

export function parseStoredOverrides(raw: string | null): TokenOverrides {
  if (!raw) return EMPTY_OVERRIDES
  try {
    const parsed: unknown = JSON.parse(raw)
    if (!parsed || typeof parsed !== "object") return EMPTY_OVERRIDES
    const record = parsed as Record<string, unknown>
    return {
      global: sanitize(record.global),
      light: sanitize(record.light),
      dark: sanitize(record.dark),
    }
  } catch {
    return EMPTY_OVERRIDES
  }
}

let cachedRaw: string | null = null
let cachedValue: TokenOverrides = EMPTY_OVERRIDES

function readRaw(): string | null {
  try {
    return window.localStorage.getItem(STORAGE_KEY)
  } catch {
    return null
  }
}

export const overrideStore = {
  getSnapshot: (): TokenOverrides => {
    const raw = readRaw()
    if (raw !== cachedRaw) {
      cachedRaw = raw
      cachedValue = parseStoredOverrides(raw)
    }
    return cachedValue
  },
  getServerSnapshot: (): TokenOverrides => {
    return EMPTY_OVERRIDES
  },
  subscribe: (onChange: () => void): (() => void) => {
    const onStorage = (event: StorageEvent) => {
      if (event.key === STORAGE_KEY || event.key === null) onChange()
    }
    window.addEventListener("storage", onStorage)
    window.addEventListener(CHANGE_EVENT, onChange)
    return () => {
      window.removeEventListener("storage", onStorage)
      window.removeEventListener(CHANGE_EVENT, onChange)
    }
  },
  set: (overrides: TokenOverrides): void => {
    try {
      if (countOverrides(overrides) === 0) window.localStorage.removeItem(STORAGE_KEY)
      else window.localStorage.setItem(STORAGE_KEY, JSON.stringify(overrides))
    } catch {
      // Storage unavailable (private mode, blocked): overrides simply don't persist.
    }
    window.dispatchEvent(new Event(CHANGE_EVENT))
  },
  reset: (): void => {
    overrideStore.set(EMPTY_OVERRIDES)
  },
}
