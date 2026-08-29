import { useEffect, useRef } from "react"

const HEX_SIZE = 30
const GLOW_RADIUS = 190
const BASE_COLOR = "91, 33, 182"
const GLOW_COLOR = "167, 139, 250"

function buildHexGrid(width, height) {
  const hexWidth = Math.sqrt(3) * HEX_SIZE
  const hexHeight = HEX_SIZE * 2
  const vStep = hexHeight * 0.75
  const cells = []
  let row = 0
  for (let y = -hexHeight; y < height + hexHeight; y += vStep) {
    const offsetX = row % 2 === 0 ? 0 : hexWidth / 2
    for (let x = -hexWidth; x < width + hexWidth; x += hexWidth) {
      cells.push({ cx: x + offsetX, cy: y, alpha: 0 })
    }
    row += 1
  }
  return cells
}

function hexPath(ctx, cx, cy, size) {
  ctx.beginPath()
  for (let i = 0; i < 6; i++) {
    const angle = (Math.PI / 180) * (60 * i - 30)
    const px = cx + size * Math.cos(angle)
    const py = cy + size * Math.sin(angle)
    if (i === 0) ctx.moveTo(px, py)
    else ctx.lineTo(px, py)
  }
  ctx.closePath()
}

/**
 * Confined to its own container (via ResizeObserver + pointer coords
 * relative to that container) rather than the whole viewport, so it can be
 * scoped to a single section like the hero instead of scrolling the entire
 * page.
 */
export default function HexGridBackground({ className = "" }) {
  const wrapRef = useRef(null)
  const canvasRef = useRef(null)

  useEffect(() => {
    const wrap = wrapRef.current
    const canvas = canvasRef.current
    if (!wrap || !canvas) return
    const ctx = canvas.getContext("2d")
    const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches

    let width = 0
    let height = 0
    let dpr = Math.min(window.devicePixelRatio || 1, 2)
    let cells = []
    let pointer = { x: -9999, y: -9999, active: false }
    let rafId = null
    let running = false

    function resize() {
      const rect = wrap.getBoundingClientRect()
      width = rect.width
      height = rect.height
      canvas.width = width * dpr
      canvas.height = height * dpr
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      cells = buildHexGrid(width, height)
      wake()
    }

    function draw() {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.clearRect(0, 0, width, height)

      let anyVisible = false
      for (const cell of cells) {
        const dx = cell.cx - pointer.x
        const dy = cell.cy - pointer.y
        const dist = Math.sqrt(dx * dx + dy * dy)
        const target = pointer.active && dist < GLOW_RADIUS ? 1 - dist / GLOW_RADIUS : 0

        cell.alpha += (target - cell.alpha) * (target > cell.alpha ? 0.35 : 0.06)
        if (cell.alpha < 0.002) cell.alpha = 0
        else anyVisible = true

        const baseAlpha = 0.03
        const glowAlpha = cell.alpha * 0.5
        const color = glowAlpha > 0.01 ? GLOW_COLOR : BASE_COLOR
        const alpha = Math.max(baseAlpha, glowAlpha)

        hexPath(ctx, cell.cx, cell.cy, HEX_SIZE)
        ctx.strokeStyle = `rgba(${color}, ${alpha})`
        ctx.lineWidth = 1 + glowAlpha
        if (glowAlpha > 0.05) {
          ctx.shadowColor = `rgba(${GLOW_COLOR}, ${glowAlpha})`
          ctx.shadowBlur = 8 * glowAlpha
        } else {
          ctx.shadowBlur = 0
        }
        ctx.stroke()
      }
      ctx.shadowBlur = 0

      if (anyVisible && running) {
        rafId = requestAnimationFrame(draw)
      } else {
        running = false
      }
    }

    function wake() {
      if (!running) {
        running = true
        rafId = requestAnimationFrame(draw)
      }
    }

    function onPointerMove(e) {
      const rect = wrap.getBoundingClientRect()
      pointer = { x: e.clientX - rect.left, y: e.clientY - rect.top, active: true }
      wake()
    }
    function onPointerLeave() {
      pointer.active = false
      wake()
    }

    resize()
    draw()

    let ro
    if (typeof ResizeObserver !== "undefined") {
      ro = new ResizeObserver(resize)
      ro.observe(wrap)
    } else {
      window.addEventListener("resize", resize)
    }

    // Listen on the parent (which also contains the foreground content as a
    // sibling of this canvas wrap) rather than the wrap itself, so hovering
    // over text/cards sitting visually on top still updates the pointer —
    // events on a sibling never bubble to this element otherwise.
    const listenTarget = wrap.parentElement || wrap
    if (!reduced) {
      listenTarget.addEventListener("pointermove", onPointerMove)
      listenTarget.addEventListener("pointerleave", onPointerLeave)
    }

    return () => {
      cancelAnimationFrame(rafId)
      if (ro) ro.disconnect()
      else window.removeEventListener("resize", resize)
      listenTarget.removeEventListener("pointermove", onPointerMove)
      listenTarget.removeEventListener("pointerleave", onPointerLeave)
    }
  }, [])

  return (
    <div ref={wrapRef} className={`pointer-events-auto ${className}`}>
      <canvas ref={canvasRef} aria-hidden className="pointer-events-none block h-full w-full" />
    </div>
  )
}
