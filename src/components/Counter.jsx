import { useEffect, useRef } from "react"
import { useInView, useMotionValue, useSpring } from "framer-motion"

export default function Counter({
  to,
  decimals = 0,
  prefix = "",
  suffix = "",
  className = "",
}) {
  const wrapRef = useRef(null)
  const nodeRef = useRef(null)
  const inView = useInView(wrapRef, { once: true, margin: "-40px" })
  const motionVal = useMotionValue(0)
  const springVal = useSpring(motionVal, { stiffness: 60, damping: 20, mass: 1 })

  useEffect(() => {
    if (inView) motionVal.set(to)
  }, [inView, to, motionVal])

  useEffect(() => {
    const unsub = springVal.on("change", (v) => {
      if (nodeRef.current) {
        nodeRef.current.textContent = `${prefix}${v.toFixed(decimals)}${suffix}`
      }
    })
    return unsub
  }, [springVal, prefix, suffix, decimals])

  return (
    <span ref={wrapRef} className={className}>
      <span ref={nodeRef}>
        {prefix}
        {(0).toFixed(decimals)}
        {suffix}
      </span>
    </span>
  )
}
