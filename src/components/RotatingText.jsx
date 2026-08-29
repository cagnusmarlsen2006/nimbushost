import { useEffect, useState } from "react"
import { AnimatePresence, motion, useReducedMotion } from "framer-motion"

const EASE = [0.16, 1, 0.3, 1]
const NBSP = " "

/**
 * Cycles through `words`, animating each character in/out of a mask.
 * Reserves the width of the longest word so surrounding layout never shifts.
 */
export default function RotatingText({
  words = [],
  interval = 2400,
  className = "",
}) {
  const [index, setIndex] = useState(0)
  const reduced = useReducedMotion()

  useEffect(() => {
    if (reduced || words.length <= 1) return
    const id = window.setInterval(
      () => setIndex((i) => (i + 1) % words.length),
      interval
    )
    return () => window.clearInterval(id)
  }, [words.length, interval, reduced])

  if (!words.length) return null
  if (reduced) return <span className={className}>{words[0]}</span>

  const longest = words.reduce((a, b) => (a.length >= b.length ? a : b))
  const current = words[index]

  return (
    <span className={`relative inline-block overflow-hidden align-bottom ${className}`}>
      {/* invisible sizer keeps the box a stable width */}
      <span aria-hidden className="invisible whitespace-nowrap">
        {longest}
      </span>

      <span className="sr-only">{current}</span>

      <AnimatePresence initial={false}>
        <motion.span
          key={index}
          aria-hidden
          className="absolute left-0 top-0 flex whitespace-nowrap"
        >
          {current.split("").map((char, i) => (
            <motion.span
              key={`${index}-${i}`}
              className="inline-block"
              initial={{ y: "110%", opacity: 0 }}
              animate={{ y: "0%", opacity: 1 }}
              exit={{ y: "-110%", opacity: 0 }}
              transition={{ duration: 0.45, delay: i * 0.022, ease: EASE }}
            >
              {char === " " ? NBSP : char}
            </motion.span>
          ))}
        </motion.span>
      </AnimatePresence>
    </span>
  )
}
