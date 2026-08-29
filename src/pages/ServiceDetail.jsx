import { useEffect } from "react"
import { useParams, useNavigate, Link, Navigate } from "react-router-dom"
import { motion } from "framer-motion"
import { ArrowLeft, ArrowRight, BrainCircuit, Box, TrendingUp, Mic, CheckCircle2 } from "lucide-react"
import { services } from "../data/content"
import RevealHeading from "../components/RevealHeading"
import ScrollReveal from "../components/ScrollReveal"
import Button from "../components/Button"
import OptionWheel from "../components/OptionWheel"
import HexGridBackground from "../components/HexGridBackground"
import ServiceVisual from "../components/ServiceVisual"

const icons = { BrainCircuit, Box, TrendingUp, Mic }

export default function ServiceDetail() {
  const { slug } = useParams()
  const navigate = useNavigate()
  const service = services.find((s) => s.slug === slug)
  const selectedIndex = services.findIndex((s) => s.slug === slug)

  useEffect(() => {
    window.scrollTo({ top: 0 })
  }, [slug])

  if (!service) return <Navigate to="/" replace />

  const Icon = icons[service.icon]
  const otherServices = services.filter((s) => s.slug !== slug)

  return (
    <main className="relative px-6 pb-16 pt-32 md:pt-36">
      <OptionWheel
        key={slug}
        items={services.map((s) => s.title)}
        defaultSelected={selectedIndex}
        textColor="var(--color-text-dim)"
        activeColor="var(--color-primary-strong)"
        fontSize={1.4}
        side="left"
        inset={56}
        onChange={(index) => navigate(`/services/${services[index].slug}`)}
      />
      <div className="mx-auto max-w-6xl">
        <div
          className="relative -mx-6 px-6 pb-10 pt-2 sm:-mx-10 sm:px-10"
          style={{ maskImage: "linear-gradient(to bottom, black 60%, transparent 100%)" }}
        >
          <HexGridBackground className="absolute inset-0 -z-[1]" />

          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-text-dim transition-colors hover:text-primary"
          >
            <ArrowLeft size={15} /> Back to Nimbus Host
          </Link>

          <nav aria-label="Services" className="-mx-6 mt-6 flex gap-2 overflow-x-auto px-6 pb-1 min-[1400px]:hidden">
            {services.map((item) => (
              <Link
                key={item.slug}
                to={`/services/${item.slug}`}
                aria-current={item.slug === slug ? "page" : undefined}
                className={`shrink-0 rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
                  item.slug === slug
                    ? "border-primary/40 bg-primary/15 text-primary-strong"
                    : "border-primary/15 text-text-dim hover:border-primary/35 hover:text-text"
                }`}
              >
                {item.title}
              </Link>
            ))}
          </nav>

          <div className="mt-8 grid grid-cols-1 items-center gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-6">
            <div className="flex flex-col items-start gap-6">
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary-strong">
                <Icon size={26} strokeWidth={1.8} />
              </span>

              <span className="font-mono inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/10 px-4 py-1.5 text-xs uppercase tracking-[0.22em] text-primary">
                Service
              </span>

              <RevealHeading
                text={service.title}
                className="text-balance font-display text-[clamp(2.25rem,1.3rem+3.8vw,4.25rem)] font-bold leading-[1.02] tracking-tight text-text"
              />

              <p className="text-balance text-xl font-medium text-primary-strong">{service.tagline}</p>

              <ScrollReveal
                baseOpacity={0.15}
                enableBlur
                blurStrength={6}
                className="max-w-2xl text-balance text-base leading-relaxed text-text-dim md:text-lg"
              >
                {service.description}
              </ScrollReveal>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Button href="/#footer" variant="primary">
                  Start a project <ArrowRight size={16} />
                </Button>
                <Button href="/#pricing" variant="glass">
                  See pricing
                </Button>
              </div>
            </div>

            <ServiceVisual slug={slug} className="hidden h-[320px] w-full lg:block" />
          </div>
        </div>

        <section className="mx-auto mt-16 max-w-4xl">
          <h2 className="font-display text-2xl font-bold tracking-tight text-text md:text-3xl">
            How it works
          </h2>
          <div className="mt-10 flex flex-col gap-10">
            {service.process.map((step, i) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.55, delay: i * 0.05, ease: "easeOut" }}
                className="flex gap-5"
              >
                <span className="font-mono flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-primary/25 bg-primary/10 text-sm text-primary-strong">
                  0{i + 1}
                </span>
                <div>
                  <h3 className="font-display text-lg font-semibold text-text">{step.title}</h3>
                  <p className="mt-1.5 max-w-xl text-sm leading-relaxed text-text-dim">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        <section className="mx-auto mt-16 max-w-4xl">
          <h2 className="font-display text-2xl font-bold tracking-tight text-text md:text-3xl">
            Why it helps your business
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {service.benefits.map((benefit, i) => (
              <motion.div
                key={benefit}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.06, ease: "easeOut" }}
                className="glass flex items-start gap-3 rounded-2xl p-5"
              >
                <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-primary" />
                <p className="text-sm leading-relaxed text-text-dim">{benefit}</p>
              </motion.div>
            ))}
          </div>
        </section>

        <section className="mx-auto mt-16 max-w-4xl border-t border-white/10 pt-10">
          <h2 className="font-display text-xl font-bold tracking-tight text-text">
            Other services
          </h2>
          <div className="mt-6 flex flex-wrap gap-3">
            {otherServices.map((s) => (
              <Link
                key={s.slug}
                to={`/services/${s.slug}`}
                className="glass rounded-full px-5 py-2.5 text-sm font-medium text-text transition-colors hover:text-primary"
              >
                {s.title}
              </Link>
            ))}
          </div>
        </section>
      </div>
    </main>
  )
}
