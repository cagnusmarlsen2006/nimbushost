import { motion } from "framer-motion"
import { Mic } from "lucide-react"
import MagicRings from "./MagicRings"
import CenterFlow from "./CenterFlow"
import RotatingCube from "./RotatingCube"

function SeoVisual() {
  const points = "10,210 55,180 95,195 140,120 185,140 250,50"
  return (
    <svg viewBox="0 0 260 260" className="h-full w-full">
      <motion.polyline
        points={points}
        fill="none"
        stroke="#8b5cf6"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1.6, ease: "easeOut" }}
        style={{ filter: "drop-shadow(0 0 6px rgba(139,92,246,0.7))" }}
      />
      <motion.polygon
        points={`${points} 250,230 10,230`}
        fill="url(#seoFade)"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.6 }}
      />
      <motion.circle
        cx="250" cy="50" r="7" fill="#ec4899"
        initial={{ scale: 0 }}
        animate={{ scale: [0, 1.4, 1] }}
        transition={{ duration: 0.5, delay: 1.4 }}
        style={{ filter: "drop-shadow(0 0 10px rgba(236,72,153,0.9))" }}
      />
      <defs>
        <linearGradient id="seoFade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#7c3aed" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#7c3aed" stopOpacity="0" />
        </linearGradient>
      </defs>
    </svg>
  )
}

function VoiceVisual() {
  return (
    <div className="relative h-full w-full">
      <MagicRings
        className="absolute inset-0"
        ringCount={6}
        speed={0.6}
        lineThickness={1.5}
        baseRadius={0.18}
        radiusStep={0.3}
        opacity={0.9}
      />
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <motion.span
          className="flex h-16 w-16 items-center justify-center rounded-full border border-primary/30 bg-primary/10 text-primary-strong backdrop-blur-sm"
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: 1, scale: [1, 1.06, 1] }}
          transition={{
            opacity: { duration: 0.5, delay: 0.25 },
            scale: { duration: 3.2, repeat: Infinity, ease: "easeInOut", delay: 0.25 },
          }}
          style={{
            boxShadow:
              "0 0 30px -6px color-mix(in srgb, var(--color-primary) 65%, transparent)",
          }}
        >
          <Mic size={26} strokeWidth={1.8} />
        </motion.span>
      </div>
    </div>
  )
}

const VISUALS = {
  "ai-automation": CenterFlow,
  "3d-websites": RotatingCube,
  "ai-seo": SeoVisual,
  "voice-agents": VoiceVisual,
}

export default function ServiceVisual({ slug, className = "" }) {
  const Visual = VISUALS[slug]
  if (!Visual) return null

  return (
    <div className={`relative ${className}`}>
      <div className="absolute inset-0 rounded-full bg-primary/10 blur-[80px]" />
      <Visual />
    </div>
  )
}
