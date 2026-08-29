import { useEffect, useState } from "react"
import { motion, useMotionValue, useSpring } from "framer-motion"

function checkEnabled() {
  if (typeof window === "undefined") return false
  const fine = window.matchMedia("(pointer: fine)").matches
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
  return fine && !reduced
}

export default function CustomCursor() {
  const [enabled] = useState(checkEnabled)
  const [hovering, setHovering] = useState(false)
  const dotX = useMotionValue(-100)
  const dotY = useMotionValue(-100)
  const ringX = useSpring(dotX, { stiffness: 280, damping: 26, mass: 0.5 })
  const ringY = useSpring(dotY, { stiffness: 280, damping: 26, mass: 0.5 })

  useEffect(() => {
    if (!enabled) return

    document.documentElement.classList.add("custom-cursor")

    function move(e) {
      dotX.set(e.clientX)
      dotY.set(e.clientY)
    }
    function over(e) {
      if (e.target.closest('a, button, [data-cursor-hover], input, textarea')) setHovering(true)
    }
    function out(e) {
      if (e.target.closest('a, button, [data-cursor-hover], input, textarea')) setHovering(false)
    }

    window.addEventListener("mousemove", move)
    document.addEventListener("mouseover", over)
    document.addEventListener("mouseout", out)

    return () => {
      document.documentElement.classList.remove("custom-cursor")
      window.removeEventListener("mousemove", move)
      document.removeEventListener("mouseover", over)
      document.removeEventListener("mouseout", out)
    }
  }, [enabled, dotX, dotY])

  if (!enabled) return null

  return (
    <>
      <motion.div
        style={{ left: dotX, top: dotY }}
        animate={{ scale: hovering ? 0 : 1 }}
        transition={{ duration: 0.15 }}
        className="pointer-events-none fixed z-[100] h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary"
      />
      <motion.div
        style={{ left: ringX, top: ringY }}
        animate={{
          scale: hovering ? 2.2 : 1,
          opacity: hovering ? 1 : 0.7,
          backgroundColor: hovering ? "rgba(124,58,237,0.14)" : "rgba(124,58,237,0)",
        }}
        transition={{ type: "spring", stiffness: 300, damping: 22 }}
        className="pointer-events-none fixed z-[100] h-9 w-9 -translate-x-1/2 -translate-y-1/2 rounded-full border border-primary"
      />
    </>
  )
}
