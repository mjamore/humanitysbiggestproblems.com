import { H4, Muted } from "@/components/ui/typography"
import { type Candidate, type FieldId, fieldOrder, fields } from "@/lib/launch-candidates"
import { cn } from "@/lib/utils"

import { Eyebrow } from "./eyebrow"
import { FIELD_TONE } from "./field-tone"

/** One candidate Problem: name, plain-language question and its notation, in its Field's color. */
function CandidateCard({ candidate }: { candidate: Candidate }) {
  const tone = FIELD_TONE[candidate.field]
  return (
    <li
      className={cn(
        "flex flex-col items-start gap-2 rounded-xl border bg-card p-5 transition-colors hover:bg-accent",
        tone.hoverBorder,
      )}
    >
      <H4>{candidate.name}</H4>
      <Muted>{candidate.question}</Muted>
      <p
        className={cn(
          "mt-2 rounded-md border bg-background/60 px-2 py-1 font-mono text-xs",
          tone.text,
        )}
      >
        {candidate.notation}
      </p>
    </li>
  )
}

/** Candidate Problems in one column per Field, each headed by the Field name and count. */
function CandidateBoard({
  candidates,
  order = fieldOrder,
}: {
  candidates: readonly Candidate[]
  order?: readonly FieldId[]
}) {
  return (
    <div data-slot="candidate-board" className="grid gap-10 lg:grid-cols-3 lg:gap-6">
      {order.map((fieldId) => {
        const items = candidates.filter((c) => c.field === fieldId)
        return (
          <div key={fieldId} className="flex flex-col gap-4">
            <Eyebrow tone="muted" className="border-b pb-4">
              <span
                aria-hidden="true"
                className={cn("size-2 rounded-full", FIELD_TONE[fieldId].bg)}
              />
              <h3>{fields[fieldId].name}</h3>
              <span className="ml-auto opacity-60">{items.length}</span>
            </Eyebrow>
            <ul className="flex flex-col gap-3">
              {items.map((c) => (
                <CandidateCard key={c.id} candidate={c} />
              ))}
            </ul>
          </div>
        )
      })}
    </div>
  )
}

export { CandidateBoard, CandidateCard }
