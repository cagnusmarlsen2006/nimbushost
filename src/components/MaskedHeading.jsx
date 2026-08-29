import { useEffect, useId, useRef, useState } from "react"
import { motion, useInView, useReducedMotion, useScroll, useTransform } from "framer-motion"

const REVEAL_CLIP = {
  fade: null,
  wipe: "polygon(0 0, 0% 0, 0% 100%, 0 100%)",
  "wipe-full": "polygon(0 0, 100% 0, 100% 100%, 0 100%)",
}

/**
 * Large heading text that acts as a window onto a background image or video —
 * the media is only visible inside the glyph shapes.
 *
 * Images use `background-clip: text` (cheap, universally supported).
 * Video needs actual masking since CSS can't background-clip a <video>, so it
 * renders an SVG <mask> containing matching <text> and applies it to the
 * video element, kept in sync with the container size via ResizeObserver.
 */
export default function MaskedHeading({
  text = "",
  src,
  mediaType = "image",
  poster,
  fillScale = 1.15,
  parallax = 0,
  reveal = "fade",
  trigger = "view",
  className = "",
  as: Tag = "h2",
}) {
  const containerRef = useRef(null)
  const rawMaskId = useId()
  const maskId = `mh-mask-${rawMaskId.replace(/[^a-zA-Z0-9]/g, "")}`
  const [size, setSize] = useState({ w: 0, h: 0 })
  const reducedMotion = useReducedMotion()

  const inView = useInView(containerRef, {
    once: trigger === "view",
    margin: "-10% 0px -10% 0px",
  })
  const revealed = trigger === "view" ? inView : true

  useEffect(() => {
    const el = containerRef.current
    if (!el || typeof ResizeObserver === "undefined") return
    const ro = new ResizeObserver((entries) => {
      const { width, height } = entries[0].contentRect
      setSize({ w: width, h: height })
    })
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  })
  const parallaxY = useTransform(
    scrollYProgress,
    [0, 1],
    reducedMotion || !parallax ? [0, 0] : [-parallax, parallax]
  )

  if (!text) return null

  const clipPath = REVEAL_CLIP[reveal]
  const revealStyle = clipPath
    ? {
        clipPath: revealed ? REVEAL_CLIP["wipe-full"] : clipPath,
        transition: "clip-path 1s cubic-bezier(0.16,1,0.3,1)",
      }
    : {
        opacity: revealed ? 1 : 0,
        transition: "opacity 0.9s ease-out",
      }

  if (mediaType === "video") {
    return (
      <Tag
        ref={containerRef}
        className={`relative isolate overflow-hidden ${className}`}
      >
        <span className="sr-only">{text}</span>
        {/* Reserves layout size at the real font metrics; invisible. */}
        <span aria-hidden className="invisible">
          {text}
        </span>

        {size.w > 0 && (
          <svg width="0" height="0" className="absolute" aria-hidden>
            <defs>
              <mask id={maskId} maskUnits="userSpaceOnUse" x="0" y="0" width={size.w} height={size.h}>
                <rect width={size.w} height={size.h} fill="black" />
                <text
                  x="50%"
                  y="50%"
                  textAnchor="middle"
                  dominantBaseline="central"
                  fill="white"
                  style={{ font: "inherit", fontWeight: "inherit" }}
                  className="font-display"
                >
                  {text}
                </text>
              </mask>
            </defs>
          </svg>
        )}

        <motion.video
          src={src}
          poster={poster}
          muted
          autoPlay
          loop
          playsInline
          aria-hidden
          style={{
            maskImage: `url(#${maskId})`,
            WebkitMaskImage: `url(#${maskId})`,
            scale: fillScale,
            y: parallaxY,
            ...revealStyle,
          }}
          className="pointer-events-none absolute inset-0 h-full w-full object-cover"
        />
      </Tag>
    )
  }

  return (
    <Tag ref={containerRef} className={`relative ${className}`} style={revealStyle}>
      <span className="sr-only">{text}</span>
      <span
        aria-hidden
        style={{
          backgroundImage: `url(${src})`,
          backgroundSize: `${fillScale * 100}%`,
          backgroundPosition: "center",
          WebkitBackgroundClip: "text",
          backgroundClip: "text",
          color: "transparent",
        }}
      >
        {text}
      </span>
    </Tag>
  )
}
