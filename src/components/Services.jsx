import { motion } from "framer-motion"
import { Link } from "react-router-dom"
import { BrainCircuit, Box, TrendingUp, Mic, ArrowUpRight } from "lucide-react"
import { services } from "../data/content"
import SectionHeading from "./SectionHeading"
import { useSpotlight } from "../hooks/useSpotlight"
import { useTilt } from "../hooks/useTilt"

const icons = { BrainCircuit, Box, TrendingUp, Mic }

function ServiceCard({ icon, title, description, slug, index }) {
  const Icon = icons[icon]
  const { glowRef, onMouseMove: onSpotlightMove } = useSpotlight()
  const tilt = useTilt(6)

  function handleMouseMove(e) {
    onSpotlightMove(e)
    tilt.onMouseMove(e)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.55, delay: (index % 2) * 0.1, ease: "easeOut" }}
      whileHover={{ y: -6 }}
      style={tilt.style}
      onMouseMove={handleMouseMove}
      onMouseEnter={tilt.onMouseEnter}
      onMouseLeave={tilt.onMouseLeave}
      data-cursor-hover
      className="group glass cursor-target relative flex flex-col gap-4 overflow-hidden rounded-2xl p-6 transition-colors hover:border-primary/30"
    >
      <div ref={glowRef} className="spotlight" />
      <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-primary/0 blur-2xl transition-colors duration-500 group-hover:bg-primary/15" />

      <div className="relative flex items-center justify-between">
        <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary-strong">
          <Icon size={22} strokeWidth={1.8} />
        </span>
        <span className="font-mono text-xs text-text-dim/60">
          0{index + 1} / 0{services.length}
        </span>
      </div>

      <div className="relative flex flex-col gap-2">
        <h3 className="font-display text-xl font-semibold tracking-tight text-text">{title}</h3>
        <p className="text-sm leading-relaxed text-text-dim">{description}</p>
      </div>

      <Link
        to={`/services/${slug}`}
        className="relative mt-2 inline-flex items-center gap-1.5 text-sm font-medium text-primary-strong opacity-0 transition-opacity group-hover:opacity-100"
      >
        View Service <ArrowUpRight size={14} />
      </Link>
    </motion.div>
  )
}

export default function Services() {
  return (
    <section id="services" className="relative px-6 py-12 md:py-16">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-8">
        <SectionHeading
          eyebrow="Services / 01"
          title="Websites built for how business happens now"
          description="From AI-driven features to fully custom storefronts — I design and build the site your business actually needs."
        />

        <div className="grid w-full max-w-5xl grid-cols-1 gap-4 sm:grid-cols-2">
          {services.map((service, i) => (
            <ServiceCard key={service.title} index={i} {...service} />
          ))}
        </div>
      </div>
    </section>
  )
}
