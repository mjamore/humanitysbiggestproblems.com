import { ACTION_PRIMITIVES } from "./primitives-actions"
import { DISPLAY_PRIMITIVES, NAVIGATION_PRIMITIVES } from "./primitives-display"
import { FORM_PRIMITIVES } from "./primitives-forms"
import { OVERLAY_PRIMITIVES } from "./primitives-overlays"
import { PATTERNS } from "./patterns"
import type { ShowcaseEntry } from "./showcase"

/** Primitives grouped for the Showcase. Add an entry here when you add a component. */
export const PRIMITIVE_GROUPS: ReadonlyArray<{ title: string; entries: readonly ShowcaseEntry[] }> =
  [
    { title: "Actions", entries: ACTION_PRIMITIVES },
    { title: "Forms", entries: FORM_PRIMITIVES },
    { title: "Overlays", entries: OVERLAY_PRIMITIVES },
    { title: "Navigation", entries: NAVIGATION_PRIMITIVES },
    { title: "Data display", entries: DISPLAY_PRIMITIVES },
  ]

export const PATTERN_ENTRIES: readonly ShowcaseEntry[] = PATTERNS
