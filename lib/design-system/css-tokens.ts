/**
 * Parses Design Token declarations out of app/globals.css source text. The browser's
 * stylesheet can't be used for this: the CSS build rewrites oklch() into hex/lab
 * fallbacks, while the Token Panel and Token Patch need the values exactly as written.
 */

export interface TokenSource {
  /** Declarations in the top-level `:root` block. */
  root: Record<string, string>
  /** Declarations in the top-level `.dark` block. */
  dark: Record<string, string>
  /** Names declared in the `@theme inline` block. */
  themeInline: string[]
}

function declarations(css: string, selector: string): Record<string, string> {
  const escaped = selector.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
  const block = new RegExp(`(?:^|\\n)${escaped}\\s*\\{([^}]*)\\}`).exec(css)
  if (!block) return {}
  return Object.fromEntries(
    [...block[1].matchAll(/(--[\w-]+)\s*:\s*([^;]+);/g)].map((match) => [
      match[1],
      match[2].trim(),
    ]),
  )
}

export function parseTokenSource(css: string): TokenSource {
  const withoutComments = css.replace(/\/\*[\s\S]*?\*\//g, "")
  return {
    root: declarations(withoutComments, ":root"),
    dark: declarations(withoutComments, ".dark"),
    themeInline: Object.keys(declarations(withoutComments, "@theme inline")),
  }
}
