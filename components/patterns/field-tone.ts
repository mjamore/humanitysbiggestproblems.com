import type { FieldId } from "@/lib/launch-candidates"

/**
 * Each Field's color is a chart Design Token: Mathematics `--chart-1`, Natural science
 * `--chart-2`, Computer science `--chart-3`. Patterns read the Field color only from here.
 * Class names are written out in full so Tailwind can see them.
 */
export const FIELD_TONE: Record<
  FieldId,
  { color: string; text: string; bg: string; hoverBorder: string }
> = {
  math: {
    color: "var(--chart-1)",
    text: "text-chart-1",
    bg: "bg-chart-1",
    hoverBorder: "hover:border-chart-1/45",
  },
  science: {
    color: "var(--chart-2)",
    text: "text-chart-2",
    bg: "bg-chart-2",
    hoverBorder: "hover:border-chart-2/45",
  },
  cs: {
    color: "var(--chart-3)",
    text: "text-chart-3",
    bg: "bg-chart-3",
    hoverBorder: "hover:border-chart-3/45",
  },
}
