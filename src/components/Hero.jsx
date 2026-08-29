import { ArrowRight } from "lucide-react"
import { motion } from "framer-motion"
import Button from "./Button"
import HexGridBackground from "./HexGridBackground"
import DecryptedText from "./DecryptedText"
import GlobeVisual from "./GlobeVisual"

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.12, ease: "easeOut" },
  }),
}

export default function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-screen items-center overflow-hidden px-6 pb-10 pt-28 md:pt-32"
    >
      <HexGridBackground className="absolute inset-0 -z-[1]" />
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-10">
        <div className="flex flex-col items-start gap-6">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={0}
          >
            <DecryptedText
              as="h1"
              text="Hosting that stays out of your way."
              animateOn="view"
              sequential
              revealDirection="start"
              speed={75}
              className="text-text"
              encryptedClassName="text-primary/60"
              parentClassName="block text-balance font-display text-[clamp(2.75rem,1.4rem+5.5vw,5.25rem)] font-bold leading-[0.98] tracking-tight text-text"
            />
          </motion.div>

          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={1}
            className="max-w-lg text-balance text-base leading-relaxed text-text-dim md:text-lg"
          >
            Nimbus Host designs and builds AI-integrated, 3D, and e-commerce
            websites — then hosts them on fast, secure infrastructure. Just
            me, from first pixel to production.
          </motion.p>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={2}
            className="flex flex-wrap items-center gap-4"
          >
            <Button href="#pricing" variant="primary">
              Get Started <ArrowRight size={16} />
            </Button>
            <Button href="#services" variant="glass">
              View Plans
            </Button>
          </motion.div>
        </div>

        <div className="flex justify-center lg:justify-end">
          <GlobeVisual />
        </div>
      </div>
    </section>
  )
}
