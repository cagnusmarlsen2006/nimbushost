import { useEffect, useState } from "react"
import { AnimatePresence, motion, useReducedMotion } from "framer-motion"

const EASE = [0.16, 1, 0.3, 1]

/**
 * Slot-machine style loop: whole lines slide vertically through a mask.
 * Unlike RotatingText this animates the line as one unit (no per-char stagger),
 * which reads better for short status/telemetry strings.
 */
export default function TextLoop({
  items = [],
  interval = 3200,
  className = "",
}) {
  const [index, setIndex] = useState(0)
  const reduced = useReducedMotion()

  useEffect(() => {
    if (reduced || items.length <= 1) return
    const id = window.setInterval(
      () => setIndex((i) => (i + 1) % items.length),
      interval
    )
    return () => window.clearInterval(id)
  }, [items.length, interval, reduced])

  if (!items.length) return null
  if (reduced) return <span className={className}>{items[0]}</span>

  const longest = items.reduce((a, b) => (a.length >= b.length ? a : b))

  return (
    <span className={`relative inline-block overflow-hidden align-bottom ${className}`}>
      <span aria-hidden className="invisible whitespace-nowrap">
        {longest}
      </span>

      <AnimatePresence initial={false} mode="popLayout">
        <motion.span
          key={index}
          className="absolute left-0 top-0 whitespace-nowrap"
          initial={{ y: "110%", opacity: 0 }}
          animate={{ y: "0%", opacity: 1 }}
          exit={{ y: "-110%", opacity: 0 }}
          transition={{ duration: 0.5, ease: EASE }}
        >
          {items[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  )
}
