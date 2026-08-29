import { useEffect, useRef } from "react"
import { useInView, useMotionValue, useReducedMotion, useSpring } from "framer-motion"

export default function CountUp({
  from = 0,
  to,
  separator = "",
  direction = "up",
  duration = 1,
  className = "",
}) {
  const wrapRef = useRef(null)
  const nodeRef = useRef(null)
  const inView = useInView(wrapRef, { once: true, margin: "-40px" })
  const reduced = useReducedMotion()
  const start = direction === "down" ? to : from
  const end = direction === "down" ? from : to

  const motionVal = useMotionValue(start)
  const springVal = useSpring(motionVal, {
    duration: reduced ? 0 : duration * 1000,
    bounce: 0,
  })

  const format = (n) => {
    const rounded = Math.round(n)
    return separator ? rounded.toLocaleString("en-US").replace(/,/g, separator) : String(rounded)
  }

  useEffect(() => {
    if (inView) motionVal.set(end)
  }, [inView, end, motionVal])

  useEffect(() => {
    const unsub = springVal.on("change", (v) => {
      if (nodeRef.current) nodeRef.current.textContent = format(v)
    })
    return unsub
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [springVal, separator])

  return (
    <span ref={wrapRef} className={className}>
      <span ref={nodeRef}>{format(start)}</span>
    </span>
  )
}
