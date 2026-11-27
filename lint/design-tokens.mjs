// Local oxlint JS plugin: guardrails oxlint-tailwindcss cannot express.
// See DESIGN.md → "Enforcement".
const COLOR_LITERAL = /#[0-9a-f]{3,8}\b|\b(?:rgba?|hsla?|oklch|oklab|lab|lch|color)\(/i

export default {
  meta: { name: "design-tokens" },
  rules: {
    "no-style-color-literals": {
      meta: {
        type: "problem",
        docs: {
          description:
            "Disallow color literals in JSX `style` props; use a Design Token (CSS variable or semantic utility) instead.",
        },
      },
      create(context) {
        return {
          JSXAttribute(node) {
            if (node.name.name !== "style") return
            const visit = (n) => {
              if (!n || typeof n !== "object") return
              const isColorString =
                (n.type === "Literal" &&
                  typeof n.value === "string" &&
                  COLOR_LITERAL.test(n.value)) ||
                (n.type === "TemplateElement" && COLOR_LITERAL.test(n.value.raw))
              if (isColorString) {
                context.report({
                  node: n,
                  message:
                    "Color literal in `style`. Use a Design Token instead, e.g. a semantic utility (`bg-primary`) or `var(--primary)`.",
                })
              }
              for (const key in n) {
                if (key === "parent") continue
                const value = n[key]
                if (Array.isArray(value)) value.forEach(visit)
                else if (value && typeof value.type === "string") visit(value)
              }
            }
            visit(node.value)
          },
        }
      },
    },
  },
}
