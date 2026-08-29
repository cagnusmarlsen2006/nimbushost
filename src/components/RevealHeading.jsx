import { Fragment } from "react"
import { motion, useReducedMotion } from "framer-motion"

const EASE = [0.16, 1, 0.3, 1]

/**
 * Per-word masked reveal — each word rises out of its own overflow-hidden clip
 * with a stagger, so the heading "unfolds" rather than sliding as one block.
 *
 * Spaces are emitted as real text nodes *between* the masked spans (not inside
 * them) so the heading still wraps normally at any width.
 * Vertical padding + matching negative margin keeps descenders (g, y, p) from
 * being clipped by the mask.
 */
export default function RevealHeading({
  text = "",
  className = "",
  delay = 0,
  stagger = 0.07,
  as: Tag = "h2",
}) {
  const reduced = useReducedMotion()
  if (!text) return null
  if (reduced) return <Tag className={className}>{text}</Tag>

  const words = text.split(" ")

  return (
    <Tag className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden>
        {words.map((word, i) => (
          <Fragment key={`${word}-${i}`}>
            <span className="inline-block overflow-hidden pb-[0.14em] -mb-[0.14em] align-bottom">
              <motion.span
                className="inline-block"
                initial={{ y: "110%" }}
                whileInView={{ y: "0%" }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.75, delay: delay + i * stagger, ease: EASE }}
              >
                {word}
              </motion.span>
            </span>
            {i < words.length - 1 ? " " : null}
          </Fragment>
        ))}
      </span>
    </Tag>
  )
}
