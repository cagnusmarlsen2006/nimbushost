import { useState } from "react"
import { motion, useMotionValue, useSpring } from "framer-motion"
import StarBorder from "./StarBorder"

const base =
  "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-bold uppercase tracking-wide transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60 focus-visible:ring-offset-2 focus-visible:ring-offset-background"

const variants = {
  primary: "bg-primary text-white hover:bg-primary-strong shadow-[0_0_0_1px_rgba(124,58,237,0.4),0_8px_24px_-8px_rgba(124,58,237,0.55)]",
  glass: "glass text-text hover:border-text/30",
  ghost: "text-text/80 hover:text-text",
}

export default function Button({
  as = "a",
  href,
  onClick,
  variant = "primary",
  magnetic = variant === "primary",
  className = "",
  children,
  ...props
}) {
  const Comp = motion[as] ?? motion.button
  const isFullWidth = className.includes("w-full")
  const [clicked, setClicked] = useState(false)

  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const x = useSpring(mx, { stiffness: 300, damping: 20, mass: 0.4 })
  const y = useSpring(my, { stiffness: 300, damping: 20, mass: 0.4 })

  function handleMouseMove(e) {
    if (!magnetic) return
    const rect = e.currentTarget.getBoundingClientRect()
    mx.set((e.clientX - rect.left - rect.width / 2) * 0.35)
    my.set((e.clientY - rect.top - rect.height / 2) * 0.35)
  }

  function handleMouseLeave() {
    mx.set(0)
    my.set(0)
  }

  function handleClick(e) {
    setClicked(true)
    window.setTimeout(() => setClicked(false), 900)
    onClick?.(e)
  }

  const button = (
    <Comp
      href={href}
      onClick={handleClick}
      whileHover={{ y: -2, scale: 1.015 }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: "spring", stiffness: 400, damping: 22 }}
      className={`${base} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </Comp>
  )

  return (
    <motion.div
      className={isFullWidth ? "block w-full" : "inline-block"}
      style={magnetic ? { x, y } : undefined}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {clicked ? (
        <StarBorder as="div" color="violet" speed="1.4s" className={isFullWidth ? "block w-full" : "inline-block"}>
          {button}
        </StarBorder>
      ) : (
        button
      )}
    </motion.div>
  )
}
