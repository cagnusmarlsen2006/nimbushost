import { motion } from "framer-motion"
import { Quote, Star } from "lucide-react"
import { testimonials } from "../data/content"
import SectionHeading from "./SectionHeading"
import { useSpotlight } from "../hooks/useSpotlight"
import { useTilt } from "../hooks/useTilt"

function TestimonialCard({ name, role, quote, initials, index }) {
  const { glowRef, onMouseMove: onSpotlightMove } = useSpotlight()
  const tilt = useTilt(4)
  const isAlt = index % 2 === 1

  function handleMouseMove(e) {
    onSpotlightMove(e)
    tilt.onMouseMove(e)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.55, delay: (index % 2) * 0.12, ease: "easeOut" }}
      whileHover={{ y: -4 }}
      style={tilt.style}
      onMouseMove={handleMouseMove}
      onMouseEnter={tilt.onMouseEnter}
      onMouseLeave={tilt.onMouseLeave}
      data-cursor-hover
      className="group glass relative flex flex-col gap-5 overflow-hidden rounded-2xl p-6"
    >
      <div ref={glowRef} className="spotlight" />
      <div className="flex items-center justify-between">
        <Quote size={28} className={isAlt ? "text-accent-strong/50" : "text-primary/40"} />
        <div className="flex gap-0.5">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star key={i} size={14} className="fill-secondary text-secondary" />
          ))}
        </div>
      </div>

      <p className="text-balance text-base leading-relaxed text-text/90">
        "{quote}"
      </p>

      <div className="mt-auto flex items-center gap-3 border-t border-text/10 pt-5">
        <span
          className={`flex h-10 w-10 items-center justify-center rounded-full text-sm font-medium ${
            isAlt ? "bg-accent/20 text-accent-strong" : "bg-primary/15 text-primary-strong"
          }`}
        >
          {initials}
        </span>
        <div>
          <p className="text-sm font-medium text-text">{name}</p>
          <p className="text-xs text-text-dim">{role}</p>
        </div>
      </div>
    </motion.div>
  )
}

export default function Testimonials() {
  return (
    <section id="testimonials" className="relative px-6 py-12 md:py-16">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-8">
        <SectionHeading
          eyebrow="Reviews / 04"
          title="Trusted by teams who expect better"
          description="A few words from businesses I've designed, built, and hosted websites for."
        />

        <div className="grid w-full grid-cols-1 gap-4 md:grid-cols-2">
          {testimonials.map((t, i) => (
            <TestimonialCard key={t.name} index={i} {...t} />
          ))}
        </div>
      </div>
    </section>
  )
}
