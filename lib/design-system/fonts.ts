/**
 * Font helpers for the Token Panel. Fonts in code are loaded with next/font (build time);
 * the Token Panel previews other Google Fonts by loading them at runtime, and the
 * Token Patch tells the agent how to switch the next/font import.
 */

export type FontCategory = "sans-serif" | "serif" | "monospace" | "display"

/** A curated starting list; any Google Fonts family name can also be typed in. */
export const GOOGLE_FONTS: ReadonlyArray<{ family: string; category: FontCategory }> = [
  { family: "Inter", category: "sans-serif" },
  { family: "Geist", category: "sans-serif" },
  { family: "Roboto", category: "sans-serif" },
  { family: "Open Sans", category: "sans-serif" },
  { family: "Lato", category: "sans-serif" },
  { family: "Montserrat", category: "sans-serif" },
  { family: "Poppins", category: "sans-serif" },
  { family: "Nunito Sans", category: "sans-serif" },
  { family: "Source Sans 3", category: "sans-serif" },
  { family: "Work Sans", category: "sans-serif" },
  { family: "DM Sans", category: "sans-serif" },
  { family: "Manrope", category: "sans-serif" },
  { family: "Plus Jakarta Sans", category: "sans-serif" },
  { family: "IBM Plex Sans", category: "sans-serif" },
  { family: "Outfit", category: "sans-serif" },
  { family: "Figtree", category: "sans-serif" },
  { family: "Space Grotesk", category: "sans-serif" },
  { family: "Sora", category: "sans-serif" },
  { family: "Lexend", category: "sans-serif" },
  { family: "Rubik", category: "sans-serif" },
  { family: "Public Sans", category: "sans-serif" },
  { family: "Onest", category: "sans-serif" },
  { family: "Merriweather", category: "serif" },
  { family: "Playfair Display", category: "serif" },
  { family: "Lora", category: "serif" },
  { family: "Libre Baskerville", category: "serif" },
  { family: "EB Garamond", category: "serif" },
  { family: "Fraunces", category: "serif" },
  { family: "Source Serif 4", category: "serif" },
  { family: "Crimson Pro", category: "serif" },
  { family: "Instrument Serif", category: "serif" },
  { family: "DM Serif Display", category: "display" },
  { family: "Bricolage Grotesque", category: "display" },
  { family: "Syne", category: "display" },
  { family: "Geist Mono", category: "monospace" },
  { family: "JetBrains Mono", category: "monospace" },
  { family: "Fira Code", category: "monospace" },
  { family: "IBM Plex Mono", category: "monospace" },
  { family: "Source Code Pro", category: "monospace" },
  { family: "Roboto Mono", category: "monospace" },
  { family: "Space Mono", category: "monospace" },
]

const FALLBACK_STACK: Record<FontCategory, string> = {
  "sans-serif": "ui-sans-serif, system-ui, sans-serif",
  serif: "ui-serif, Georgia, serif",
  monospace: "ui-monospace, SFMono-Regular, Menlo, monospace",
  display: "ui-sans-serif, system-ui, sans-serif",
}

export function fontCategory(family: string, tokenName: string): FontCategory {
  const known = GOOGLE_FONTS.find((font) => font.family.toLowerCase() === family.toLowerCase())
  if (known) return known.category
  return tokenName === "--font-mono" ? "monospace" : "sans-serif"
}

/** CSS value for a font token override, e.g. `"Roboto", ui-sans-serif, system-ui, sans-serif`. */
export function fontStack(family: string, tokenName: string): string {
  return `"${family}", ${FALLBACK_STACK[fontCategory(family, tokenName)]}`
}

/** The first family in a font stack, without quotes or next/font's "Fallback" suffix. */
export function primaryFamily(stack: string): string {
  const first = stack.split(",")[0]?.trim() ?? ""
  return first.replace(/^["']|["']$/g, "")
}

/** The next/font/google export name for a family, e.g. "Playfair Display" → "Playfair_Display". */
export function nextFontImportName(family: string): string {
  return family.trim().replace(/\s+/g, "_")
}

/** Load a Google Font at runtime for previewing (no-op if already requested). */
export function loadGoogleFont(family: string): void {
  if (typeof document === "undefined" || !family) return
  const id = `google-font-${family.toLowerCase().replace(/\s+/g, "-")}`
  if (document.getElementById(id)) return
  const query = encodeURIComponent(family).replace(/%20/g, "+")
  const link = document.createElement("link")
  link.id = id
  link.rel = "stylesheet"
  // Variable fonts load every weight; static fonts reject the range, so retry without it.
  link.href = `https://fonts.googleapis.com/css2?family=${query}:wght@100..900&display=swap`
  link.addEventListener(
    "error",
    () => {
      link.href = `https://fonts.googleapis.com/css2?family=${query}:wght@400;500;600;700&display=swap`
    },
    { once: true },
  )
  document.head.append(link)
}
