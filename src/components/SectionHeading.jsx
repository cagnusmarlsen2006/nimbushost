import { motion } from "framer-motion"
import RevealHeading from "./RevealHeading"
import MaskedHeading from "./MaskedHeading"
import ScrollReveal from "./ScrollReveal"

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  masked = false,
}) {
  const alignment = align === "center" ? "items-center text-center mx-auto" : "items-start text-left"
  const headingClass =
    "text-balance font-display text-[clamp(2rem,1.1rem+3.5vw,3.75rem)] font-bold leading-[1.05] tracking-tight text-text"

  return (
    <div className={`flex max-w-2xl flex-col gap-4 ${alignment}`}>
      {eyebrow && (
        <motion.span
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="font-mono inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/10 px-4 py-1.5 text-xs uppercase tracking-[0.22em] text-primary"
        >
          {eyebrow}
        </motion.span>
      )}

      {masked ? (
        <MaskedHeading text={title} src="/masked-violet.svg" fillScale={1.3} reveal="wipe" trigger="view" className={headingClass} />
      ) : (
        <RevealHeading text={title} delay={0.05} className={headingClass} />
      )}

      {description && (
        <ScrollReveal
          text={description}
          className="text-balance text-base leading-relaxed text-text-dim md:text-lg"
        />
      )}
    </div>
  )
}
