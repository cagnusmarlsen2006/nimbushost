import { motion, useReducedMotion } from "framer-motion"
import { BrainCircuit } from "lucide-react"

const S = 360
const C = S / 2
const RING = 130 // distance from centre to each satellite
const CORE = 46 // half-size of the core tile
const NODE = 21 // half-size of a satellite tile

// eight satellites, clockwise from the top
const ANGLES = Array.from({ length: 8 }, (_, i) => -90 + i * 45)

const nodes = ANGLES.map((deg) => {
  const rad = (deg * Math.PI) / 180
  return {
    deg,
    x: C + Math.cos(rad) * RING,
    y: C + Math.sin(rad) * RING,
    diagonal: Math.abs(Math.cos(rad)) > 0.1 && Math.abs(Math.sin(rad)) > 0.1,
  }
})

// A connector runs from the edge of the core to the edge of the satellite.
// Diagonals bow outward slightly so the layout reads as flow, not a starburst.
function connector(n) {
  const rad = (n.deg * Math.PI) / 180
  const cos = Math.cos(rad)
  const sin = Math.sin(rad)
  const from = { x: C + cos * (CORE + 6), y: C + sin * (CORE + 6) }
  const to = { x: n.x - cos * (NODE + 4), y: n.y - sin * (NODE + 4) }
  if (!n.diagonal) return `M ${from.x} ${from.y} L ${to.x} ${to.y}`
  const mx = (from.x + to.x) / 2
  const my = (from.y + to.y) / 2
  const bow = 16
  return `M ${from.x} ${from.y} Q ${mx - sin * bow} ${my + cos * bow} ${to.x} ${to.y}`
}

const DRAW = 0.75
const lineDelay = (i) => 0.35 + i * 0.07
const nodeDelay = (i) => lineDelay(i) + DRAW * 0.7
const pulseDelay = (i) => nodeDelay(i) + 0.2 + i * 0.12

export default function CenterFlow({ className = "" }) {
  const reduced = useReducedMotion()

  return (
    <svg viewBox={`0 0 ${S} ${S}`} className={`h-full w-full overflow-visible ${className}`}>
      <defs>
        <radialGradient id="flowCoreGlow">
          <stop offset="0%" stopColor="var(--color-primary)" stopOpacity="0.4" />
          <stop offset="55%" stopColor="var(--color-primary)" stopOpacity="0.11" />
          <stop offset="100%" stopColor="var(--color-primary)" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="flowCoreFill">
          <stop offset="0%" stopColor="color-mix(in srgb, var(--color-primary) 22%, transparent)" />
          <stop offset="100%" stopColor="color-mix(in srgb, var(--color-primary) 6%, transparent)" />
        </radialGradient>
      </defs>

      {/* ambient bloom behind the core */}
      <motion.circle
        cx={C}
        cy={C}
        r={140}
        fill="url(#flowCoreGlow)"
        initial={reduced ? false : { opacity: 0, scale: 0.6 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.1, ease: "easeOut" }}
        style={{ transformBox: "fill-box", transformOrigin: "center" }}
      />

      {/* connectors */}
      {nodes.map((n, i) => {
        const d = connector(n)
        return (
          <g key={`line-${n.deg}`}>
            <motion.path
              d={d}
              fill="none"
              stroke="color-mix(in srgb, var(--color-primary) 30%, transparent)"
              strokeWidth="1.25"
              strokeLinecap="round"
              initial={reduced ? false : { pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: DRAW, delay: lineDelay(i), ease: "easeOut" }}
            />
            {/* light travelling outward along the connector */}
            {!reduced && (
              <motion.path
                d={d}
                pathLength="1"
                fill="none"
                stroke="var(--color-primary-strong)"
                strokeWidth="2"
                strokeLinecap="round"
                strokeDasharray="0.22 1"
                initial={{ strokeDashoffset: 1.22, opacity: 0 }}
                animate={{ strokeDashoffset: [1.22, -0.22], opacity: [0, 1, 1, 0] }}
                transition={{
                  duration: 2.4,
                  delay: pulseDelay(i),
                  repeat: Infinity,
                  repeatDelay: 1.1,
                  ease: "easeInOut",
                  opacity: {
                    duration: 2.4,
                    times: [0, 0.15, 0.8, 1],
                    delay: pulseDelay(i),
                    repeat: Infinity,
                    repeatDelay: 1.1,
                  },
                }}
                style={{
                  filter:
                    "drop-shadow(0 0 6px color-mix(in srgb, var(--color-primary) 85%, transparent))",
                }}
              />
            )}
          </g>
        )
      })}

      {/* satellites */}
      {nodes.map((n, i) => (
        <motion.g
          key={`node-${n.deg}`}
          initial={reduced ? false : { opacity: 0, scale: 0.4 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: nodeDelay(i), ease: [0.16, 1, 0.3, 1] }}
          style={{ transformBox: "fill-box", transformOrigin: "center" }}
        >
          <rect
            x={n.x - NODE}
            y={n.y - NODE}
            width={NODE * 2}
            height={NODE * 2}
            rx="11"
            fill="color-mix(in srgb, var(--color-primary) 7%, transparent)"
            stroke="color-mix(in srgb, var(--color-primary) 28%, transparent)"
            strokeWidth="1"
          />
          <motion.circle
            cx={n.x}
            cy={n.y}
            r="4"
            fill="var(--color-primary)"
            animate={reduced ? undefined : { opacity: [0.45, 1, 0.45] }}
            transition={{
              duration: 2.4,
              delay: pulseDelay(i) + 0.7,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            style={{
              filter:
                "drop-shadow(0 0 6px color-mix(in srgb, var(--color-primary) 75%, transparent))",
            }}
          />
        </motion.g>
      ))}

      {/* rings breathing out of the core */}
      {!reduced &&
        [0, 1, 2].map((i) => (
          <motion.circle
            key={`ring-${i}`}
            cx={C}
            cy={C}
            r={CORE + 8}
            fill="none"
            stroke="color-mix(in srgb, var(--color-primary) 55%, transparent)"
            strokeWidth="1.25"
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: [0.85, 2.3], opacity: [0.5, 0] }}
            transition={{ duration: 3.6, delay: 1.1 + i * 1.2, repeat: Infinity, ease: "easeOut" }}
            style={{ transformBox: "fill-box", transformOrigin: "center" }}
          />
        ))}

      {/* core */}
      <motion.g
        initial={reduced ? false : { opacity: 0, scale: 0.55 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        style={{ transformBox: "fill-box", transformOrigin: "center" }}
      >
        <rect
          x={C - CORE}
          y={C - CORE}
          width={CORE * 2}
          height={CORE * 2}
          rx="26"
          fill="url(#flowCoreFill)"
          stroke="var(--color-primary)"
          strokeWidth="1.5"
          style={{
            filter:
              "drop-shadow(0 0 22px color-mix(in srgb, var(--color-primary) 55%, transparent))",
          }}
        />
        <BrainCircuit
          x={C - 21}
          y={C - 21}
          width={42}
          height={42}
          color="var(--color-primary-strong)"
          strokeWidth={1.6}
          style={{
            filter:
              "drop-shadow(0 0 10px color-mix(in srgb, var(--color-primary) 70%, transparent))",
          }}
        />
      </motion.g>
    </svg>
  )
}
