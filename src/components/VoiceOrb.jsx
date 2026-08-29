import { useEffect, useRef } from "react"

/**
 * An organic gradient blob that deforms with voice loudness. The outline is a
 * polar curve pushed around by a few sine harmonics, so it wobbles constantly;
 * `getLevel` (0–1) then swells the whole shape and sharpens the wobble, which
 * reads as the orb repelling outward when you speak.
 */
export default function VoiceOrb({
  getLevel,
  size = 180,
  speaking = false,
  className = "",
}) {
  const canvasRef = useRef(null)
  const getLevelRef = useRef(getLevel)
  const speakingRef = useRef(speaking)

  useEffect(() => {
    getLevelRef.current = getLevel
    speakingRef.current = speaking
  }, [getLevel, speaking])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")
    const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
    const dpr = Math.min(window.devicePixelRatio || 1, 2)

    canvas.width = size * dpr
    canvas.height = size * dpr
    canvas.style.width = `${size}px`
    canvas.style.height = `${size}px`

    let rafId = null
    let smooth = 0
    let clock = 0
    let lastT = 0
    const SEGMENTS = 140

    function draw(t) {
      const raw = Math.min(1, Math.max(0, getLevelRef.current?.() || 0))
      smooth += (raw - smooth) * 0.16

      const dt = lastT ? Math.min(64, t - lastT) : 16
      lastT = t
      clock += dt * 0.001 * (0.6 + smooth * 1.6)

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.clearRect(0, 0, size, size)

      const cx = size / 2
      const cy = size / 2
      // Leaves room for the glow and the loudest swell without clipping.
      const baseR = size * 0.3 * (1 + smooth * 0.3)
      const wob = 0.05 + smooth * 0.06

      ctx.beginPath()
      for (let i = 0; i <= SEGMENTS; i++) {
        const a = (i / SEGMENTS) * Math.PI * 2
        const deform =
          1 +
          wob * Math.sin(3 * a + clock * 0.9) +
          wob * 0.8 * Math.sin(5 * a - clock * 0.7) +
          wob * 0.6 * Math.sin(7 * a + clock * 1.3)
        const r = baseR * deform
        const x = cx + Math.cos(a) * r
        const y = cy + Math.sin(a) * r
        if (i === 0) ctx.moveTo(x, y)
        else ctx.lineTo(x, y)
      }
      ctx.closePath()

      const grad = ctx.createLinearGradient(cx - baseR, cy - baseR, cx + baseR, cy + baseR)
      if (speakingRef.current) {
        grad.addColorStop(0, "#8b5cf6")
        grad.addColorStop(0.5, "#ec4899")
        grad.addColorStop(1, "#f472b6")
      } else {
        grad.addColorStop(0, "#2563eb")
        grad.addColorStop(0.5, "#8b5cf6")
        grad.addColorStop(1, "#ec4899")
      }

      ctx.fillStyle = grad
      ctx.shadowColor = speakingRef.current ? "#ec4899" : "#8b5cf6"
      ctx.shadowBlur = 28 + smooth * 45
      ctx.fill()
      ctx.shadowBlur = 0

      rafId = requestAnimationFrame(draw)
    }

    if (reduced) draw(0)
    else rafId = requestAnimationFrame(draw)

    return () => cancelAnimationFrame(rafId)
  }, [size])

  return <canvas ref={canvasRef} aria-hidden className={`block ${className}`} />
}
