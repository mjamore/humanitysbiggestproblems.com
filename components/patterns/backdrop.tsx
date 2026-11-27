/**
 * Decorative page background: faint graph paper and a low glow in the brand and Field
 * colors, fading out toward the edges. Place it first inside a `relative` wrapper.
 */
function Backdrop() {
  return (
    <div
      data-slot="backdrop"
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-275 overflow-hidden"
    >
      <svg className="absolute inset-0 size-full mask-radial-from-20% mask-radial-to-75% mask-radial-at-top text-foreground/5">
        <defs>
          <pattern id="backdrop-grid" width="56" height="56" patternUnits="userSpaceOnUse">
            <path d="M56 0H0V56" fill="none" stroke="currentColor" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#backdrop-grid)" />
      </svg>
      <div className="absolute -top-70 left-1/2 h-190 w-300 -translate-x-1/2 opacity-60">
        <div className="absolute inset-0 rounded-full bg-radial from-primary/15 to-transparent to-70%" />
        <div className="absolute top-1/4 right-0 size-150 rounded-full bg-radial from-chart-2/12 to-transparent to-70%" />
        <div className="absolute top-1/3 left-0 size-150 rounded-full bg-radial from-chart-3/12 to-transparent to-70%" />
      </div>
    </div>
  )
}

export { Backdrop }
