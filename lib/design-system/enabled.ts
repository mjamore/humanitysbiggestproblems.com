/**
 * The Design System Page and Token Overrides are development tools: on in `next dev`,
 * off in production builds unless NEXT_PUBLIC_DESIGN_SYSTEM=true.
 */
export const designSystemEnabled =
  process.env.NODE_ENV !== "production" || process.env.NEXT_PUBLIC_DESIGN_SYSTEM === "true"
