import { useEffect, useRef } from "react"
import { motion } from "framer-motion"
import createGlobe from "cobe"

const LOCATIONS = {
  sanFrancisco: [37.7749, -122.4194],
  newYork: [40.7128, -74.006],
  london: [51.5074, -0.1278],
  singapore: [1.3521, 103.8198],
  sydney: [-33.8688, 151.2093],
  mumbai: [19.076, 72.8777],
  saoPaulo: [-23.5505, -46.6333],
}

const ROUTES = [
  { from: LOCATIONS.sanFrancisco, to: LOCATIONS.london },
  { from: LOCATIONS.newYork, to: LOCATIONS.mumbai },
  { from: LOCATIONS.london, to: LOCATIONS.singapore },
  { from: LOCATIONS.saoPaulo, to: LOCATIONS.newYork },
  { from: LOCATIONS.singapore, to: LOCATIONS.sydney },
]

const SIZE = 340
const ARC_COLOR = [0.93, 0.29, 0.6]
const CYCLE = 5200 // ms for one draw-and-fade pass
const CONCURRENT_ARCS = 3 // roughly how many routes are lit at any moment
const SPIN_PER_MS = 0.00024 // frame-rate independent rotation speed
const BASE_THETA = 0.28 // resting tilt
// Drag is a gentle nudge on top of the constant spin, not full manual control:
// low sensitivity, clamped travel, and it eases back to rest after release.
const DRAG_SENSITIVITY = 1 / 140
const MAX_DRAG_X = 2.6 // radians of yaw the user can push into
const MAX_DRAG_Y = 0.45 // radians of tilt
const DRAG_RETURN_MS = 3200 // how slowly the nudge decays once let go

const clamp = (v, limit) => Math.min(limit, Math.max(-limit, v))
const ROUTE_VECTORS = ROUTES

const smoothstep = (t) => t * t * (3 - 2 * t)

// Routes pulse in a staggered rota: each fades in fully formed, holds, then
// fades out, with lifetimes overlapping so CONCURRENT_ARCS of them are in the
// air at once. Arcs are never drawn partially — a part-drawn arc keeps cobe's
// full bulge height and reads as a fat crawling loop rather than a route.
// Faded-out routes are dropped so no static connections linger between pulses.
function arcsAtTime(now) {
  const span = CYCLE / ROUTE_VECTORS.length
  // Each route stays visible for several stagger slots, so they overlap.
  const localSpan = CONCURRENT_ARCS / ROUTE_VECTORS.length
  return ROUTE_VECTORS.flatMap((route, i) => {
    const phase = ((now + i * span) % CYCLE) / CYCLE
    if (phase > localSpan) return []
    const t = phase / localSpan
    const alpha = Math.min(
      smoothstep(Math.min(1, t / 0.3)),
      smoothstep(Math.min(1, (1 - t) / 0.35)),
    )
    return [
      {
        from: route.from,
        to: route.to,
        color: ARC_COLOR.map((c) => c * alpha),
      },
    ]
  })
}

export default function GlobeVisual() {
  const canvasRef = useRef(null)
  const pointerOrigin = useRef(null)
  const dragTarget = useRef({ x: 0, y: 0 })

  useEffect(() => {
    const canvas = canvasRef.current
    let phi = 0
    let frame

    const globe = createGlobe(canvas, {
      devicePixelRatio: 2,
      width: SIZE * 2,
      height: SIZE * 2,
      phi: 0,
      theta: BASE_THETA,
      dark: 1,
      diffuse: 1.2,
      mapSamples: 16000,
      mapBrightness: 6,
      baseColor: [0.35, 0.35, 0.4],
      markerColor: [0.93, 0.29, 0.6],
      glowColor: [0.45, 0.3, 0.9],
      markers: [],
      arcs: arcsAtTime(0),
      arcColor: ARC_COLOR,
      arcWidth: 1.4,
      arcHeight: 0.14,
    })

    // cobe v2 has no internal render loop — drive it here.
    const start = performance.now()
    let last = start
    let easedX = 0
    let easedY = 0

    const tick = (now) => {
      // Clamped delta time keeps the spin steady on any refresh rate and
      // stops it lurching after a background-tab pause.
      const dt = Math.min(64, now - last)
      last = now

      // The globe keeps turning under the drag rather than freezing while held.
      phi += SPIN_PER_MS * dt

      // Once released, the nudge decays so the globe settles back to its
      // natural axis instead of keeping the offset forever.
      if (pointerOrigin.current === null) {
        const decay = Math.exp(-dt / DRAG_RETURN_MS)
        dragTarget.current.x *= decay
        dragTarget.current.y *= decay
      }

      // Ease toward the drag target instead of snapping to it.
      const k = 1 - Math.exp(-dt / 70)
      easedX += (dragTarget.current.x - easedX) * k
      easedY += (dragTarget.current.y - easedY) * k

      globe.update({
        phi: phi + easedX,
        theta: BASE_THETA + easedY,
        arcs: arcsAtTime(now - start),
      })
      frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(frame)
      globe.destroy()
    }
  }, [])

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.9, delay: 0.4, ease: "easeOut" }}
      className="relative w-full max-w-md"
    >
      <motion.div
        animate={{ y: [0, -14, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="flex items-center justify-center"
      >
        <canvas
          ref={canvasRef}
          width={SIZE * 2}
          height={SIZE * 2}
          style={{
            width: SIZE,
            height: SIZE,
            maxWidth: "100%",
            aspectRatio: 1,
          }}
          className="cursor-grab touch-none"
          onPointerDown={(e) => {
            pointerOrigin.current = { x: e.clientX, y: e.clientY }
            e.currentTarget.setPointerCapture(e.pointerId)
            e.currentTarget.style.cursor = "grabbing"
          }}
          onPointerUp={(e) => {
            pointerOrigin.current = null
            e.currentTarget.releasePointerCapture(e.pointerId)
            e.currentTarget.style.cursor = "grab"
          }}
          onPointerCancel={(e) => {
            pointerOrigin.current = null
            e.currentTarget.style.cursor = "grab"
          }}
          onPointerMove={(e) => {
            if (pointerOrigin.current === null) return
            const dx = e.clientX - pointerOrigin.current.x
            const dy = e.clientY - pointerOrigin.current.y
            pointerOrigin.current = { x: e.clientX, y: e.clientY }
            dragTarget.current = {
              x: clamp(dragTarget.current.x + dx * DRAG_SENSITIVITY, MAX_DRAG_X),
              y: clamp(dragTarget.current.y + dy * DRAG_SENSITIVITY, MAX_DRAG_Y),
            }
          }}
        />
      </motion.div>
    </motion.div>
  )
}
