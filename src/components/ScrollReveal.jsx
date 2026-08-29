import { Fragment, useMemo, useRef } from "react"
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion"

function Word({ children, progress, start, end, enableBlur, blurStrength, baseOpacity }) {
  const opacity = useTransform(progress, [start, end], [baseOpacity, 1])
  const y = useTransform(progress, [start, end], [6, 0])
  const blur = useTransform(progress, [start, end], [blurStrength, 0])
  const filter = useTransform(blur, (v) => (enableBlur ? `blur(${v}px)` : "none"))

  return (
    <motion.span style={{ opacity, filter, y }} className="inline-block will-change-[filter,opacity,transform]">
      {children}
    </motion.span>
  )
}

function extractText(node) {
  if (node == null || typeof node === "boolean") return ""
  if (typeof node === "string" || typeof node === "number") return String(node)
  if (Array.isArray(node)) return node.map(extractText).join("")
  if (node.props && node.props.children != null) return extractText(node.props.children)
  return ""
}

/**
 * Word-by-word reveal driven by *actual scroll position* (not a one-shot
 * trigger) — words sharpen/settle as the block moves up the viewport, so
 * scrubbing back up re-blurs them. The whole block also eases in from
 * `baseRotation` degrees and `baseOpacity` as it enters.
 */
export default function ScrollReveal({
  text,
  children,
  className = "",
  baseOpacity = 0.12,
  enableBlur = true,
  baseRotation = 0,
  blurStrength = 5,
}) {
  const ref = useRef(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.92", "start 0.45"],
  })

  const content = useMemo(() => (children != null ? extractText(children) : text || ""), [children, text])

  const rotate = useTransform(scrollYProgress, [0, 1], [baseRotation, 0])

  if (!content) return null
  if (reduced) return <p className={className}>{content}</p>

  const words = content.split(" ")
  const total = words.length

  return (
    <motion.p ref={ref} style={baseRotation ? { rotate } : undefined} className={className}>
      <span className="sr-only">{content}</span>
      <span aria-hidden>
        {words.map((word, i) => {
          const start = (i / total) * 0.7
          const end = Math.min(start + 0.3, 1)
          return (
            <Fragment key={`${word}-${i}`}>
              <Word
                progress={scrollYProgress}
                start={start}
                end={end}
                enableBlur={enableBlur}
                blurStrength={blurStrength}
                baseOpacity={baseOpacity}
              >
                {word}
              </Word>
              {i < total - 1 ? " " : null}
            </Fragment>
          )
        })}
      </span>
    </motion.p>
  )
}
