import { useEffect, useRef } from "react"
import { useInView, useReducedMotion } from "framer-motion"

/**
 * Canvas particle field sampled from rendered glyph shapes. Particles start
 * scattered and gather into the text on trigger ("hover" or "view"), then
 * idle-drift in place and get repelled by the pointer.
 */
export default function ParticleText({
  text = "",
  particleSize = 2,
  density = 4,
  color = "#ffffff",
  highlightColor = "#8b5cf6",
  scatter = 180,
  gatherDuration = 1600,
  stagger = 420,
  pointerRepel = 40,
  repelRadius = 120,
  idleDrift = 0.7,
  trigger = "hover",
  fontSize = "clamp(3rem, 12vw, 8rem)",
  fontWeight = 800,
  fontFamily = "inherit",
  glow = false,
  className = "",
}) {
  const wrapRef = useRef(null)
  const canvasRef = useRef(null)
  const particlesRef = useRef([])
  const pointerRef = useRef({ x: -9999, y: -9999 })
  const rafRef = useRef(null)
  const gatheredRef = useRef(false)
  const gatherStartRef = useRef(0)
  const reduced = useReducedMotion()
  const inView = useInView(wrapRef, { once: false, margin: "-10% 0px -10% 0px" })

  useEffect(() => {
    const wrap = wrapRef.current
    const canvas = canvasRef.current
    if (!wrap || !canvas || !text) return

    const ctx = canvas.getContext("2d")
    let width = 0
    let height = 0
    let dpr = Math.min(window.devicePixelRatio || 1, 2)

    function buildParticles() {
      const rect = wrap.getBoundingClientRect()
      width = Math.max(rect.width, 1)
      height = Math.max(rect.height, 1)
      canvas.width = width * dpr
      canvas.height = height * dpr
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`

      const sample = document.createElement("canvas")
      sample.width = width
      sample.height = height
      const sctx = sample.getContext("2d")
      const resolvedSize = getComputedStyle(wrap).fontSize || "64px"
      sctx.fillStyle = "#fff"
      sctx.textAlign = "center"
      sctx.textBaseline = "middle"
      sctx.font = `${fontWeight} ${resolvedSize} ${fontFamily === "inherit" ? getComputedStyle(wrap).fontFamily : fontFamily}`
      sctx.fillText(text, width / 2, height / 2)

      const img = sctx.getImageData(0, 0, width, height).data
      const step = Math.max(1, density)
      const particles = []
      for (let y = 0; y < height; y += step) {
        for (let x = 0; x < width; x += step) {
          const alpha = img[(y * width + x) * 4 + 3]
          if (alpha > 120) {
            const angle = Math.random() * Math.PI * 2
            const dist = scatter * (0.5 + Math.random() * 0.5)
            particles.push({
              tx: x,
              ty: y,
              x: x + Math.cos(angle) * dist,
              y: y + Math.sin(angle) * dist,
              vx: 0,
              vy: 0,
              delay: Math.random() * stagger,
              driftSeed: Math.random() * Math.PI * 2,
              highlight: Math.random() < 0.18,
            })
          }
        }
      }
      particlesRef.current = particles
    }

    buildParticles()

    let ro
    if (typeof ResizeObserver !== "undefined") {
      ro = new ResizeObserver(() => buildParticles())
      ro.observe(wrap)
    }

    function onPointerMove(e) {
      const rect = wrap.getBoundingClientRect()
      pointerRef.current = { x: e.clientX - rect.left, y: e.clientY - rect.top }
    }
    function onPointerLeave() {
      pointerRef.current = { x: -9999, y: -9999 }
    }
    function onEnter() {
      if (!gatheredRef.current) {
        gatheredRef.current = true
        gatherStartRef.current = performance.now()
      }
    }
    function onLeave() {
      if (trigger === "hover") {
        gatheredRef.current = false
        gatherStartRef.current = performance.now()
      }
    }

    wrap.addEventListener("pointermove", onPointerMove)
    wrap.addEventListener("pointerleave", onPointerLeave)
    if (trigger === "hover") {
      wrap.addEventListener("pointerenter", onEnter)
      wrap.addEventListener("pointerleave", onLeave)
    }

    let start = performance.now()
    function frame(now) {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.clearRect(0, 0, width, height)

      const gathered = trigger === "hover" ? gatheredRef.current : true
      const elapsed = now - (gatherStartRef.current || start)
      const t = now * 0.001

      for (const p of particlesRef.current) {
        const localT = Math.max(0, elapsed - p.delay)
        const progress = reduced ? 1 : Math.min(1, localT / gatherDuration)
        const eased = 1 - Math.pow(1 - progress, 3)

        const baseX = gathered ? p.x + (p.tx - p.x) * eased : p.tx + (p.x - p.tx) * eased
        const baseY = gathered ? p.y + (p.ty - p.y) * eased : p.ty + (p.y - p.ty) * eased

        const driftX = gathered && progress >= 1 ? Math.sin(t + p.driftSeed) * idleDrift : 0
        const driftY = gathered && progress >= 1 ? Math.cos(t * 1.3 + p.driftSeed) * idleDrift : 0

        let px = baseX + driftX
        let py = baseY + driftY

        const dx = px - pointerRef.current.x
        const dy = py - pointerRef.current.y
        const distSq = dx * dx + dy * dy
        if (distSq < repelRadius * repelRadius) {
          const dist = Math.sqrt(distSq) || 1
          const force = (1 - dist / repelRadius) * pointerRepel
          px += (dx / dist) * force
          py += (dy / dist) * force
        }

        ctx.fillStyle = p.highlight ? highlightColor : color
        if (glow) {
          ctx.shadowColor = p.highlight ? highlightColor : color
          ctx.shadowBlur = particleSize * 3
        } else {
          ctx.shadowBlur = 0
        }
        ctx.beginPath()
        ctx.arc(px, py, particleSize, 0, Math.PI * 2)
        ctx.fill()
      }

      rafRef.current = requestAnimationFrame(frame)
    }

    if (trigger === "view") {
      gatheredRef.current = inView
      gatherStartRef.current = performance.now()
    }

    rafRef.current = requestAnimationFrame(frame)

    return () => {
      cancelAnimationFrame(rafRef.current)
      wrap.removeEventListener("pointermove", onPointerMove)
      wrap.removeEventListener("pointerleave", onPointerLeave)
      if (trigger === "hover") {
        wrap.removeEventListener("pointerenter", onEnter)
        wrap.removeEventListener("pointerleave", onLeave)
      }
      if (ro) ro.disconnect()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [text, density, scatter, stagger, gatherDuration, pointerRepel, repelRadius, idleDrift, trigger, color, highlightColor, glow, particleSize, fontWeight, fontFamily, inView, reduced])

  if (!text) return null

  return (
    <span
      ref={wrapRef}
      className={`relative inline-block ${className}`}
      style={{ fontSize, fontWeight, fontFamily, lineHeight: 1 }}
    >
      <span className="sr-only">{text}</span>
      <span aria-hidden className="invisible block whitespace-nowrap">
        {text}
      </span>
      <canvas ref={canvasRef} aria-hidden className="absolute inset-0 h-full w-full" />
    </span>
  )
}
