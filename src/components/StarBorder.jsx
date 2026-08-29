const COLOR_MAP = {
  cyan: "56, 189, 248",
  violet: "139, 92, 246",
  pink: "236, 72, 153",
  lime: "163, 230, 53",
}

/**
 * Animated comet-style border: a bright streak orbits the element's edge
 * via a spinning conic-gradient mask, layered under the element's own
 * background so only the border ring is visible.
 */
export default function StarBorder({
  as: Tag = "div",
  color = "violet",
  speed = "5s",
  className = "",
  children,
  ...props
}) {
  const rgb = COLOR_MAP[color] || COLOR_MAP.violet

  return (
    <Tag
      className={`group relative isolate overflow-hidden rounded-full p-[1.5px] ${className}`}
      {...props}
    >
      <span
        aria-hidden
        className="absolute inset-[-40%] -z-10 opacity-70"
        style={{
          background: `conic-gradient(from 0deg, transparent 0%, rgba(${rgb}, 0.9) 8%, transparent 22%)`,
          animation: `star-border-spin ${speed} linear infinite`,
        }}
      />
      <span
        aria-hidden
        className="absolute inset-[-40%] -z-10 opacity-70"
        style={{
          background: `conic-gradient(from 180deg, transparent 0%, rgba(${rgb}, 0.6) 8%, transparent 22%)`,
          animation: `star-border-spin ${speed} linear infinite reverse`,
        }}
      />
      <span className="relative flex items-center justify-center gap-2 rounded-full bg-background">
        {children}
      </span>
    </Tag>
  )
}
