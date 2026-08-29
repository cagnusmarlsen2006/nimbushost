import { useCallback, useRef } from "react"

export function useSpotlight() {
  const glowRef = useRef(null)

  const onMouseMove = useCallback((e) => {
    const glow = glowRef.current
    if (!glow) return
    const rect = e.currentTarget.getBoundingClientRect()
    glow.style.setProperty("--x", `${e.clientX - rect.left}px`)
    glow.style.setProperty("--y", `${e.clientY - rect.top}px`)
  }, [])

  return { glowRef, onMouseMove }
}
