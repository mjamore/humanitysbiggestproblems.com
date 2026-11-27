// Launch Flagship candidates approved for seed drafting on 2026-09-15.
// Source: docs/research/launch-flagship-candidates.md. These are candidates,
// not published Problems; each must still pass its Seed Source Audit.

export type FieldId = "math" | "science" | "cs"

/** Field display names, in display order. Colors come from Design Tokens (components/patterns/field-tone.ts). */
export const fields: Record<FieldId, { name: string }> = {
  math: { name: "Mathematics" },
  science: { name: "Natural science" },
  cs: { name: "Computer science" },
}

export const fieldOrder: FieldId[] = ["math", "science", "cs"]

export type Candidate = {
  id: string
  field: FieldId
  name: string
  question: string
  /** Short notation shown in the card, rendered as HTML-free text. */
  notation: string
  /** Short label used in the hero graph. */
  short: string
}

export const candidates: Candidate[] = [
  {
    id: "rh",
    field: "math",
    name: "Riemann Hypothesis",
    question: "Do all nontrivial zeros of the zeta function lie on the line Re(s) = 1/2?",
    notation: "ζ(s) = 0 ⇒ Re(s) = ½",
    short: "Riemann",
  },
  {
    id: "hodge",
    field: "math",
    name: "Hodge Conjecture",
    question:
      "On a projective algebraic variety, is every Hodge class a rational combination of algebraic cycles?",
    notation: "Hᵏ·ᵏ(X) ∩ H²ᵏ(X, ℚ)",
    short: "Hodge",
  },
  {
    id: "bsd",
    field: "math",
    name: "Birch and Swinnerton-Dyer Conjecture",
    question:
      "Does the rank of an elliptic curve equal the order of vanishing of its L-function at s = 1?",
    notation: "rank E(ℚ) = ordₛ₌₁ L(E, s)",
    short: "BSD",
  },
  {
    id: "ym",
    field: "math",
    name: "Yang-Mills existence and mass gap",
    question:
      "Does quantum Yang-Mills theory exist on ℝ⁴ for every compact simple gauge group, with a positive mass gap?",
    notation: "Δ > 0",
    short: "Yang-Mills",
  },
  {
    id: "ordering",
    field: "science",
    name: "Neutrino mass ordering",
    question: "Is the third neutrino mass state the heaviest of the three, or the lightest?",
    notation: "m₃ > m₂ or m₃ < m₁",
    short: "Mass ordering",
  },
  {
    id: "cp",
    field: "science",
    name: "Leptonic CP violation",
    question: "Do neutrinos and antineutrinos oscillate differently?",
    notation: "δCP ∉ {0, π}",
    short: "δCP",
  },
  {
    id: "mass",
    field: "science",
    name: "Absolute neutrino mass scale",
    question:
      "How heavy is the lightest neutrino? Experiments have bounded it but not measured it.",
    notation: "m_lightest = ?",
    short: "ν mass",
  },
  {
    id: "hubble",
    field: "science",
    name: "The Hubble tension",
    question: "Why do early-universe and local measurements of the expansion rate disagree?",
    notation: "H₀ ≈ 67 vs 73 km/s/Mpc",
    short: "H₀ tension",
  },
  {
    id: "sc",
    field: "science",
    name: "Room-temperature superconductivity",
    question: "Is there a material that superconducts at room temperature and normal air pressure?",
    notation: "T꜀ ≥ 293 K at 1 atm",
    short: "Room-temp SC",
  },
  {
    id: "pnp",
    field: "cs",
    name: "P versus NP",
    question: "If a solution is quick to check, is it also quick to find?",
    notation: "P ≟ NP",
    short: "P vs NP",
  },
  {
    id: "ugc",
    field: "cs",
    name: "Unique Games Conjecture",
    question:
      "Is it NP-hard to tell nearly satisfiable unique games from nearly unsatisfiable ones?",
    notation: "1 − ε vs ε",
    short: "Unique Games",
  },
  {
    id: "owf",
    field: "cs",
    name: "Classical one-way functions",
    question: "Do functions exist that are easy to compute but hard to invert on average?",
    notation: "f easy, f⁻¹ hard",
    short: "One-way fns",
  },
  {
    id: "gi",
    field: "cs",
    name: "Graph isomorphism in polynomial time",
    question:
      "Can an algorithm decide in polynomial time whether two graphs are the same up to relabeling?",
    notation: "GI ∈ P ?",
    short: "GI ∈ P",
  },
]
