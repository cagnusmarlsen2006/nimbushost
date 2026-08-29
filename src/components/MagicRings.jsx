import { useEffect, useRef } from "react"

/**
 * Canvas approximation of a concentric-ring "magic rings" effect: rings
 * expand outward from center, alternating between two colors, fading in
 * and out as they travel. Sized to fill its parent container.
 */
export default function MagicRings({
  color = "#8b5cf6",
  colorTwo = "#ec4899",
  ringCount = 4,
  speed = 1,
  lineThickness = 2,
  baseRadius = 0.3,
  radiusStep = 0.14,
  opacity = 1,
  rotation = 0,
  /**
   * Optional () => number in 0–1. When supplied the rings become audio
   * reactive: they push outward, thicken and brighten with loudness, so the
   * ripple is driven by the actual voice rather than a fixed loop.
   */
  getLevel,
  className = "",
}) {
  const canvasRef = useRef(null)
  const getLevelRef = useRef(getLevel)

  // Kept in a ref so changing the callback never restarts the draw loop.
  useEffect(() => {
    getLevelRef.current = getLevel
  }, [getLevel])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")
    const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches

    let width = 0
    let height = 0
    let dpr = Math.min(window.devicePixelRatio || 1, 2)
    let rafId = null

    function resize() {
      const rect = canvas.parentElement.getBoundingClientRect()
      width = rect.width
      height = rect.height
      canvas.width = width * dpr
      canvas.height = height * dpr
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
    }

    // Smoothed separately from the analyser so sudden peaks ease in visually.
    let smoothLevel = 0
    let clock = 0
    let lastT = 0

    function draw(t) {
      const reactive = typeof getLevelRef.current === "function"
      const level = reactive ? Math.min(1, Math.max(0, getLevelRef.current() || 0)) : 0
      smoothLevel += (level - smoothLevel) * 0.18

      // Louder voice = faster travel, so the ripple visibly races on peaks.
      const dt = lastT ? Math.min(64, t - lastT) : 16
      lastT = t
      clock += dt * 0.001 * speed * (reactive ? 0.55 + smoothLevel * 1.9 : 1)
      const time = clock % 1000

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.clearRect(0, 0, width, height)

      const cx = width / 2
      const cy = height / 2
      const maxRadius = Math.min(width, height) / 2

      for (let i = 0; i < ringCount; i++) {
        const cycle = (time * 0.35 + i / ringCount) % 1
        // Loudness pushes each ring further out — the "repel" part.
        const push = reactive ? 1 + smoothLevel * 0.45 : 1
        const radius =
          (baseRadius + cycle * (1 - baseRadius) + i * radiusStep * 0.1) * maxRadius * push
        if (radius > maxRadius) continue

        const fade = Math.sin(cycle * Math.PI)
        let alpha = Math.max(0, fade) * opacity
        if (reactive) alpha *= 0.18 + smoothLevel * 0.95
        if (alpha < 0.01) continue

        ctx.beginPath()
        ctx.arc(cx, cy, radius, rotation, rotation + Math.PI * 2)
        ctx.strokeStyle = i % 2 === 0 ? color : colorTwo
        ctx.globalAlpha = alpha
        ctx.lineWidth = lineThickness * (reactive ? 1 + smoothLevel * 1.1 : 1)
        ctx.shadowColor = i % 2 === 0 ? color : colorTwo
        ctx.shadowBlur = 6 * alpha
        ctx.stroke()
      }
      ctx.globalAlpha = 1
      ctx.shadowBlur = 0

      rafId = requestAnimationFrame(draw)
    }

    resize()
    let ro
    if (typeof ResizeObserver !== "undefined") {
      ro = new ResizeObserver(resize)
      ro.observe(canvas.parentElement)
    }

    if (!reduced) {
      rafId = requestAnimationFrame(draw)
    } else {
      draw(0)
    }

    return () => {
      cancelAnimationFrame(rafId)
      if (ro) ro.disconnect()
    }
  }, [color, colorTwo, ringCount, speed, lineThickness, baseRadius, radiusStep, opacity, rotation])

  return <canvas ref={canvasRef} aria-hidden className={`pointer-events-none block ${className}`} />
}
