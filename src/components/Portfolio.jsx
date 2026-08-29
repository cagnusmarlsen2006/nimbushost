import { useCallback, useMemo, useRef, useState } from "react"
import {
  motion,
  AnimatePresence,
  useScroll,
  useSpring,
  useMotionValueEvent,
} from "framer-motion"
import { ArrowUpRight, MoveHorizontal } from "lucide-react"
import { portfolio } from "../data/content"
import SectionHeading from "./SectionHeading"
import Modal from "./Modal"
import DepthCarousel from "./DepthCarousel"

// How far scroll alone carries the deck: 1 = from the first project to the second.
const SCROLL_SLIDES = 1

export default function Portfolio() {
  const [focused, setFocused] = useState(0)
  const [activeIndex, setActiveIndex] = useState(null)
  const active = activeIndex === null ? null : portfolio[activeIndex]

  const slides = useMemo(
    () =>
      portfolio.map((item) => ({
        image: `https://picsum.photos/seed/${item.seed}/800/1000`,
        alt: item.title,
      })),
    [],
  )

  const sectionRef = useRef(null)
  const carouselRef = useRef(null)
  const takenOverRef = useRef(false)

  // Just a touch of scroll-linked drift across the first two projects — enough
  // to show the deck is alive. Everything past that is the visitor's to drag.
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  })

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 70,
    damping: 28,
    mass: 0.4,
  })

  useMotionValueEvent(smoothProgress, "change", (v) => {
    // Once they've grabbed it, scrolling must not yank the deck back.
    if (takenOverRef.current) return
    carouselRef.current?.setPosition(v * SCROLL_SLIDES)
  })

  const handleChange = useCallback((index) => setFocused(index), [])
  const handleActivate = useCallback((index) => setActiveIndex(index), [])

  const current = portfolio[focused]

  return (
    <section id="portfolio" ref={sectionRef} className="relative px-6 py-12 md:py-16">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-6">
        <SectionHeading
          eyebrow="Work / 03"
          title="Sites I'm proud to have built"
          description="A few of the businesses I've designed, built, and hosted — from local storefronts to full e-commerce stacks."
          masked
        />

        {/* Any pointer press on the deck or its controls hands control over. */}
        <div
          className="w-full"
          onPointerDown={() => {
            takenOverRef.current = true
          }}
        >
          <DepthCarousel
            ref={carouselRef}
            items={slides}
            cardWidth={320}
            cardHeight={420}
            radius={24}
            depth={200}
            spread={86}
            tilt={20}
            blur={5}
            duration={800}
            ease="power3.out"
            onChange={handleChange}
            onItemActivate={handleActivate}
          />
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={current.title}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="flex flex-col items-center gap-2 text-center"
          >
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-primary">
              {current.category}
            </p>
            <h3 className="font-display text-2xl font-semibold tracking-tight text-text">
              {current.title}
            </h3>
            <button
              type="button"
              onClick={() => setActiveIndex(focused)}
              className="mt-1 inline-flex items-center gap-1.5 text-sm font-medium text-primary-strong transition-opacity hover:opacity-80"
            >
              View case study <ArrowUpRight size={14} />
            </button>
          </motion.div>
        </AnimatePresence>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="font-mono flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-text-dim"
        >
          Drag to move to the next one
          <motion.span
            animate={{ x: [-3, 3, -3] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            className="text-primary"
          >
            <MoveHorizontal size={14} />
          </motion.span>
        </motion.p>
      </div>

      <Modal
        open={active !== null}
        onClose={() => setActiveIndex(null)}
        eyebrow={active?.category}
        title={active?.title}
      >
        <p>{active?.summary}</p>
        <p className="text-xs text-text-dim/70">
          Placeholder case study — swap in real project details, screenshots, and links here.
        </p>
      </Modal>
    </section>
  )
}
