import { useEffect, useRef } from "react"

const COLORS = ["139, 92, 246", "236, 72, 153", "167, 139, 250"]

/**
 * Canvas particle sphere: a filled disc of drifting/orbiting particles.
 * Idle, they gently swirl inside the disc (like a Siri-style blob at rest).
 * Once `active`, particles repel from the pointer with an elastic return —
 * reacting like a fluid orb being pushed around.
 */
export default function SiriOrb({ active = false, size = 56, className = "" }) {
  const canvasRef = useRef(null)
  const activeRef = useRef(active)
  activeRef.current = active

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches

    canvas.width = size * dpr
    canvas.height = size * dpr
    canvas.style.width = `${size}px`
    canvas.style.height = `${size}px`

    const cx = size / 2
    const cy = size / 2
    const R = size / 2 - 2

    const COUNT = 70
    const particles = Array.from({ length: COUNT }, () => {
      const r = Math.sqrt(Math.random()) * R
      const a = Math.random() * Math.PI * 2
      return {
        homeX: cx + r * Math.cos(a),
        homeY: cy + r * Math.sin(a),
        x: cx + r * Math.cos(a),
        y: cy + r * Math.sin(a),
        vx: 0,
        vy: 0,
        angle: a,
        radius: r,
        speed: 0.15 + Math.random() * 0.3,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        size: 1 + Math.random() * 1.6,
      }
    })

    let pointer = { x: -999, y: -999, inside: false }
    function onMove(e) {
      const rect = canvas.getBoundingClientRect()
      pointer = { x: e.clientX - rect.left, y: e.clientY - rect.top, inside: true }
    }
    function onLeave() {
      pointer.inside = false
    }
    canvas.addEventListener("pointermove", onMove)
    canvas.addEventListener("pointerleave", onLeave)

    let rafId
    let t = 0
    function frame() {
      t += 0.016
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.clearRect(0, 0, size, size)

      for (const p of particles) {
        if (!reduced) {
          p.angle += p.speed * 0.012
          p.homeX = cx + p.radius * Math.cos(p.angle)
          p.homeY = cy + p.radius * Math.sin(p.angle)
        }

        let targetX = p.homeX
        let targetY = p.homeY

        if (activeRef.current && pointer.inside) {
          const dx = p.x - pointer.x
          const dy = p.y - pointer.y
          const dist = Math.sqrt(dx * dx + dy * dy) || 1
          const repelRadius = size * 0.55
          if (dist < repelRadius) {
            const force = (1 - dist / repelRadius) * 14
            targetX = p.homeX + (dx / dist) * force
            targetY = p.homeY + (dy / dist) * force
          }
        }

        p.vx += (targetX - p.x) * 0.12
        p.vy += (targetY - p.y) * 0.12
        p.vx *= 0.72
        p.vy *= 0.72
        p.x += p.vx
        p.y += p.vy

        ctx.beginPath()
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(${p.color}, 0.9)`
        ctx.fill()
      }

      rafId = requestAnimationFrame(frame)
    }
    rafId = requestAnimationFrame(frame)

    return () => {
      cancelAnimationFrame(rafId)
      canvas.removeEventListener("pointermove", onMove)
      canvas.removeEventListener("pointerleave", onLeave)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [size])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className={`pointer-events-auto block rounded-full ${className}`}
    />
  )
}
