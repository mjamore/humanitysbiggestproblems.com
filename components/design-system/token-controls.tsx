"use client"

import { useState } from "react"

import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "@/components/ui/combobox"
import { Input } from "@/components/ui/input"
import { Slider } from "@/components/ui/slider"
import { Textarea } from "@/components/ui/textarea"
import {
  formatOklch,
  hexToOklch,
  oklchToHex,
  parseColor,
  type Oklch,
} from "@/lib/design-system/color"
import { GOOGLE_FONTS, fontStack, loadGoogleFont, primaryFamily } from "@/lib/design-system/fonts"
import type { EditableToken, NumericRange } from "@/lib/design-system/token-manifest"

export interface ControlProps {
  token: EditableToken
  value: string
  onChange: (value: string) => void
}

/** Evaluates the simple values tokens use: `0.625rem`, `1.5`, `calc(1.25 / 0.875)`. */
export function numericValue(value: string): number | null {
  const division = /^calc\(\s*([\d.]+)\s*\/\s*([\d.]+)\s*\)$/.exec(value.trim())
  if (division) return Number(division[1]) / Number(division[2])
  const number = Number.parseFloat(value)
  return Number.isFinite(number) ? number : null
}

const decimals = (step: number) => (String(step).split(".")[1] ?? "").length

/** A text box that keeps local edits until they are committed (Enter or blur). */
function RawInput({
  value,
  onCommit,
  label,
}: {
  value: string
  onCommit: (v: string) => void
  label: string
}) {
  const [draft, setDraft] = useState<string | null>(null)
  const commit = () => {
    if (draft !== null && draft.trim() !== "") onCommit(draft.trim())
    setDraft(null)
  }
  return (
    <Input
      aria-label={label}
      className="h-8 font-mono text-xs"
      value={draft ?? value}
      onChange={(event) => setDraft(event.target.value)}
      onBlur={commit}
      onKeyDown={(event) => {
        if (event.key === "Enter") commit()
        if (event.key === "Escape") setDraft(null)
      }}
    />
  )
}

function RangeSlider({
  label,
  value,
  range,
  onChange,
}: {
  label: string
  value: number
  range: Pick<NumericRange, "min" | "max" | "step">
  onChange: (value: number) => void
}) {
  return (
    <Slider
      aria-label={label}
      min={range.min}
      max={range.max}
      step={range.step}
      value={Math.min(range.max, Math.max(range.min, value))}
      onValueChange={(next) => onChange(Array.isArray(next) ? next[0] : next)}
    />
  )
}

/** Lengths (rem, em) and unitless numbers: a slider plus a raw value box. */
export function NumericControl({ token, value, onChange }: ControlProps) {
  const range = token.range ?? { min: 0, max: 10, step: 0.1, unit: "" }
  const number = numericValue(value) ?? range.min
  return (
    <div className="flex items-center gap-3">
      <RangeSlider
        label={token.label}
        value={number}
        range={range}
        onChange={(next) => onChange(`${next.toFixed(decimals(range.step))}${range.unit}`)}
      />
      <div className="w-28 shrink-0">
        <RawInput label={`${token.label} value`} value={value} onCommit={onChange} />
      </div>
    </div>
  )
}

const CHANNELS: ReadonlyArray<{
  key: keyof Oklch
  label: string
  min: number
  max: number
  step: number
}> = [
  { key: "l", label: "Lightness", min: 0, max: 1, step: 0.005 },
  { key: "c", label: "Chroma", min: 0, max: 0.4, step: 0.002 },
  { key: "h", label: "Hue", min: 0, max: 360, step: 1 },
  { key: "alpha", label: "Alpha", min: 0, max: 1, step: 0.01 },
]

/** OKLCH sliders plus hex and raw inputs. Unparseable values fall back to the raw input. */
export function ColorControl({ token, value, onChange }: ControlProps) {
  const color = parseColor(value)
  return (
    <div className="flex flex-col gap-3">
      {color &&
        CHANNELS.map((channel) => (
          <div key={channel.key} className="flex items-center gap-3">
            <span className="w-20 shrink-0 text-xs text-muted-foreground">{channel.label}</span>
            <RangeSlider
              label={`${token.label} ${channel.label}`}
              value={color[channel.key]}
              range={channel}
              onChange={(next) => onChange(formatOklch({ ...color, [channel.key]: next }))}
            />
            <span className="w-12 shrink-0 text-right font-mono text-xs tabular-nums">
              {color[channel.key].toFixed(channel.step < 1 ? 3 : 0)}
            </span>
          </div>
        ))}
      <div className="grid grid-cols-2 gap-2">
        {color && (
          <RawInput
            label={`${token.label} hex`}
            value={oklchToHex(color)}
            onCommit={(hex) => {
              const parsed = hexToOklch(hex)
              if (parsed) onChange(formatOklch({ ...parsed, alpha: color.alpha }))
            }}
          />
        )}
        <RawInput label={`${token.label} value`} value={value} onCommit={onChange} />
      </div>
    </div>
  )
}

const SAME_AS_BODY = "Same as body font"

/** Google Fonts picker. Fonts preview at runtime; the Token Patch wires them into next/font. */
export function FontControl({ token, value, onChange }: ControlProps) {
  const isHeading = token.name === "--font-heading"
  const current = value.trim() === "var(--font-sans)" ? SAME_AS_BODY : primaryFamily(value)
  const families = [
    ...(isHeading ? [SAME_AS_BODY] : []),
    ...GOOGLE_FONTS.filter((font) =>
      token.name === "--font-mono" ? font.category === "monospace" : font.category !== "monospace",
    ).map((font) => font.family),
  ]

  const choose = (family: string | null) => {
    if (!family) return
    if (family === SAME_AS_BODY) return onChange("var(--font-sans)")
    loadGoogleFont(family)
    onChange(fontStack(family, token.name))
  }

  return (
    <div className="flex flex-col gap-2">
      <Combobox
        items={families}
        value={families.includes(current) ? current : null}
        onValueChange={choose}
      >
        <ComboboxInput
          placeholder={current || "Choose a font"}
          aria-label={`${token.label} font`}
        />
        <ComboboxContent>
          <ComboboxEmpty>No fonts found. Type any Google Font below.</ComboboxEmpty>
          <ComboboxList>
            {(family: string) => (
              <ComboboxItem key={family} value={family}>
                {family}
              </ComboboxItem>
            )}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
      <RawInput label={`${token.label} Google Font family`} value={current} onCommit={choose} />
    </div>
  )
}

/** Raw box-shadow value with a live preview of the edited value. */
export function ShadowControl({ token, value, onChange }: ControlProps) {
  const [draft, setDraft] = useState<string | null>(null)
  return (
    <div className="flex items-center gap-3">
      <Textarea
        aria-label={`${token.label} value`}
        className="min-h-16 font-mono text-xs"
        value={draft ?? value}
        onChange={(event) => setDraft(event.target.value)}
        onBlur={() => {
          if (draft !== null && draft.trim() !== "") onChange(draft.trim())
          setDraft(null)
        }}
      />
      <div
        aria-hidden
        className="size-16 shrink-0 rounded-lg bg-card"
        style={{ boxShadow: draft ?? value }}
      />
    </div>
  )
}
