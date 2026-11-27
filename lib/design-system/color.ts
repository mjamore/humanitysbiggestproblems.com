/**
 * Color helpers for the Token Panel: parse and format the OKLCH values shadcn/ui uses,
 * convert to and from hex for the hex input, and compute WCAG contrast ratios.
 */

export interface Oklch {
  /** Lightness, 0–1 */
  l: number
  /** Chroma, 0–~0.4 */
  c: number
  /** Hue in degrees, 0–360 */
  h: number
  /** Alpha, 0–1 */
  alpha: number
}

const OKLCH_PATTERN =
  /^oklch\(\s*([\d.]+)(%?)\s+([\d.]+)(%?)\s+([\d.]+)(?:deg)?\s*(?:\/\s*([\d.]+)(%?))?\s*\)$/i
const HEX_PATTERN = /^#?([\da-f]{3}|[\da-f]{6}|[\da-f]{8})$/i

export function parseColor(value: string): Oklch | null {
  const trimmed = value.trim()
  const oklch = OKLCH_PATTERN.exec(trimmed)
  if (oklch) {
    const [, l, lPercent, c, cPercent, h, a, aPercent] = oklch
    return {
      l: Number(l) / (lPercent ? 100 : 1),
      c: cPercent ? (Number(c) / 100) * 0.4 : Number(c),
      h: Number(h),
      alpha: a === undefined ? 1 : Number(a) / (aPercent ? 100 : 1),
    }
  }
  if (HEX_PATTERN.test(trimmed)) return hexToOklch(trimmed)
  return null
}

const round = (value: number, digits: number) => {
  const factor = 10 ** digits
  return Math.round(value * factor) / factor
}

export function formatOklch({ l, c, h, alpha }: Oklch): string {
  const base = `${round(l, 3)} ${round(c, 3)} ${round(h, 3)}`
  if (alpha >= 1) return `oklch(${base})`
  return `oklch(${base} / ${round(alpha * 100, 1)}%)`
}

// --- OKLCH <-> sRGB (https://bottosson.github.io/posts/oklab/) ---

type Rgb = [number, number, number]

function oklchToLinearSrgb({ l, c, h }: Oklch): Rgb {
  const hueRadians = (h * Math.PI) / 180
  const a = c * Math.cos(hueRadians)
  const b = c * Math.sin(hueRadians)

  const lPrime = (l + 0.3963377774 * a + 0.2158037573 * b) ** 3
  const mPrime = (l - 0.1055613458 * a - 0.0638541728 * b) ** 3
  const sPrime = (l - 0.0894841775 * a - 1.291485548 * b) ** 3

  return [
    4.0767416621 * lPrime - 3.3077115913 * mPrime + 0.2309699292 * sPrime,
    -1.2684380046 * lPrime + 2.6097574011 * mPrime - 0.3413193965 * sPrime,
    -0.0041960863 * lPrime - 0.7034186147 * mPrime + 1.707614701 * sPrime,
  ]
}

function linearSrgbToOklch([r, g, b]: Rgb, alpha: number): Oklch {
  const lCone = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b)
  const mCone = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b)
  const sCone = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b)

  const l = 0.2104542553 * lCone + 0.793617785 * mCone - 0.0040720468 * sCone
  const a = 1.9779984951 * lCone - 2.428592205 * mCone + 0.4505937099 * sCone
  const bAxis = 0.0259040371 * lCone + 0.7827717662 * mCone - 0.808675766 * sCone

  const c = Math.sqrt(a * a + bAxis * bAxis)
  let h = (Math.atan2(bAxis, a) * 180) / Math.PI
  if (h < 0) h += 360
  // Achromatic colors have no meaningful hue.
  return { l, c: c < 0.0001 ? 0 : c, h: c < 0.0001 ? 0 : h, alpha }
}

const toGamma = (channel: number) => {
  const clamped = Math.min(1, Math.max(0, channel))
  return clamped <= 0.0031308 ? 12.92 * clamped : 1.055 * clamped ** (1 / 2.4) - 0.055
}

const toLinear = (channel: number) =>
  channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4

export function oklchToHex(color: Oklch): string {
  const hex = oklchToLinearSrgb(color)
    .map((channel) =>
      Math.round(toGamma(channel) * 255)
        .toString(16)
        .padStart(2, "0"),
    )
    .join("")
  return `#${hex}`
}

export function hexToOklch(hex: string): Oklch | null {
  const match = HEX_PATTERN.exec(hex.trim())
  if (!match) return null
  let digits = match[1]
  if (digits.length === 3)
    digits = digits
      .split("")
      .map((d) => d + d)
      .join("")
  const channels = [0, 2, 4].map((i) => toLinear(Number.parseInt(digits.slice(i, i + 2), 16) / 255))
  const alpha = digits.length === 8 ? Number.parseInt(digits.slice(6, 8), 16) / 255 : 1
  return linearSrgbToOklch(channels as Rgb, alpha)
}

// --- WCAG 2 contrast ---

function relativeLuminance(color: Oklch): number {
  const [r, g, b] = oklchToLinearSrgb(color).map((channel) => Math.min(1, Math.max(0, channel)))
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

/** WCAG 2 contrast ratio (1–21). Alpha is ignored. */
export function contrastRatio(foreground: Oklch, background: Oklch): number {
  const a = relativeLuminance(foreground)
  const b = relativeLuminance(background)
  const [lighter, darker] = a > b ? [a, b] : [b, a]
  return (lighter + 0.05) / (darker + 0.05)
}

/** WCAG AA minimum for normal-size text. */
export const MIN_TEXT_CONTRAST = 4.5
