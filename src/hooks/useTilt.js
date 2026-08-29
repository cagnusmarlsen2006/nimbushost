import { useMotionValue, useSpring, useTransform } from "framer-motion"

export function useTilt(strength = 10) {
  const px = useMotionValue(0.5)
  const py = useMotionValue(0.5)
  const springConfig = { stiffness: 220, damping: 20, mass: 0.6 }
  const rotateX = useSpring(useTransform(py, [0, 1], [strength, -strength]), springConfig)
  const rotateY = useSpring(useTransform(px, [0, 1], [-strength, strength]), springConfig)
  const scale = useSpring(1, springConfig)

  function onMouseMove(e) {
    const rect = e.currentTarget.getBoundingClientRect()
    px.set((e.clientX - rect.left) / rect.width)
    py.set((e.clientY - rect.top) / rect.height)
  }

  function onMouseEnter() {
    scale.set(1.02)
  }

  function onMouseLeave() {
    px.set(0.5)
    py.set(0.5)
    scale.set(1)
  }

  return {
    style: { rotateX, rotateY, scale, transformPerspective: 800 },
    onMouseMove,
    onMouseEnter,
    onMouseLeave,
  }
}
