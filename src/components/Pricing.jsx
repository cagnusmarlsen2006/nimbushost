import { motion } from "framer-motion"
import { Check } from "lucide-react"
import { pricing } from "../data/content"
import SectionHeading from "./SectionHeading"
import Button from "./Button"
import CountUp from "./CountUp"
import { useSpotlight } from "../hooks/useSpotlight"
import { useTilt } from "../hooks/useTilt"

function PricingCard({ name, price, period, description, features, featured, cta, index }) {
  const { glowRef, onMouseMove: onSpotlightMove } = useSpotlight()
  const tilt = useTilt(featured ? 4 : 6)

  function handleMouseMove(e) {
    onSpotlightMove(e)
    tilt.onMouseMove(e)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.55, delay: index * 0.1, ease: "easeOut" }}
      whileHover={{ y: -6 }}
      style={tilt.style}
      onMouseMove={handleMouseMove}
      onMouseEnter={tilt.onMouseEnter}
      onMouseLeave={tilt.onMouseLeave}
      data-cursor-hover
      className={`group relative flex flex-col gap-5 rounded-2xl p-6 ${
        featured
          ? "glass-strong border-primary/40 lg:-translate-y-3"
          : "glass"
      }`}
    >
      <div ref={glowRef} className="spotlight" />
      {featured && (
        <span className="font-mono absolute -top-3 left-1/2 -translate-x-1/2 rotate-[-2deg] rounded-full bg-secondary px-4 py-1 text-xs font-bold uppercase tracking-wider text-white shadow-[0_4px_16px_-4px_rgba(236,72,153,0.6)]">
          ★ Most Popular
        </span>
      )}
      <span className="font-mono absolute right-6 top-6 text-xs text-text-dim/50">
        0{index + 1}
      </span>

      <div className="flex flex-col gap-2">
        <h3 className="font-display text-xl font-semibold tracking-tight text-text">{name}</h3>
        <p className="text-sm text-text-dim">{description}</p>
      </div>

      <div className="flex items-end gap-1.5">
        <span className="font-display flex items-baseline text-4xl font-bold tracking-tight text-text">
          ₹<CountUp to={price} separator="," duration={1.2} />
        </span>
        <span className="pb-1 text-sm text-text-dim">{period}</span>
      </div>

      <Button
        href="#footer"
        variant={featured ? "primary" : "glass"}
        className="w-full"
      >
        {cta}
      </Button>

      <ul className="flex flex-col gap-3 border-t border-text/10 pt-6">
        {features.map((feature) => (
          <li key={feature} className="flex items-start gap-2.5 text-sm text-text-dim">
            <Check size={16} className="mt-0.5 shrink-0 text-primary" />
            {feature}
          </li>
        ))}
      </ul>
    </motion.div>
  )
}

export default function Pricing() {
  return (
    <section id="pricing" className="relative px-6 py-12 md:py-16">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-8">
        <SectionHeading
          eyebrow="Pricing / 02"
          title="Simple plans that scale with you"
          description="No hidden fees, no bandwidth surprises. Upgrade, downgrade, or cancel anytime."
        />

        <div className="grid w-full grid-cols-1 gap-5 lg:grid-cols-3 lg:items-center">
          {pricing.map((plan, i) => (
            <PricingCard key={plan.name} index={i} {...plan} />
          ))}
        </div>
      </div>
    </section>
  )
}
