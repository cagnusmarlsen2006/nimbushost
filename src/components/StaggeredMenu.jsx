import { useEffect, useRef, useState } from "react"
import { createPortal } from "react-dom"
import { useLocation } from "react-router-dom"
import gsap from "gsap"
import { Globe, Mail, MessageCircle, Send } from "lucide-react"
import { nav, company } from "../data/content"

const SOCIALS = [
  { label: "Website", href: "https://nimbushost.dev", Icon: Globe },
  { label: "Email", href: `mailto:${company.email}`, Icon: Mail },
  { label: "Message", href: "/#footer", Icon: MessageCircle },
  { label: "Contact", href: "/#footer", Icon: Send },
]

const PRELAYER_COLORS = ["#7c3aed", "#a855f7", "#ec4899"]

/**
 * GSAP-driven slide-in panel: prelayers wipe in first to build depth, then
 * the main panel and its numbered items stagger in behind them.
 */
export default function StaggeredMenu({ position = "right" }) {
  const [open, setOpen] = useState(false)
  const panelRef = useRef(null)
  const preLayerRefs = useRef([])
  const itemRefs = useRef([])
  const socialRef = useRef(null)
  const tlRef = useRef(null)
  const location = useLocation()
  const homeHref = location.pathname === "/" ? "#" : "/#"

  useEffect(() => {
    setOpen(false)
  }, [location.pathname])

  useEffect(() => {
    const panel = panelRef.current
    const layers = preLayerRefs.current.filter(Boolean)
    const items = itemRefs.current.filter(Boolean)
    const socials = socialRef.current
    if (!panel) return

    const side = position === "right" ? "100%" : "-100%"
    gsap.set(layers, { xPercent: side === "100%" ? 100 : -100 })
    gsap.set(panel, { xPercent: side === "100%" ? 100 : -100 })
    gsap.set(items, { yPercent: 140, opacity: 0 })
    gsap.set(socials, { opacity: 0, y: 16 })

    if (tlRef.current) tlRef.current.kill()

    if (open) {
      const tl = gsap.timeline()
      tl.to(layers, { xPercent: 0, duration: 0.5, ease: "power3.inOut", stagger: 0.08 })
        .to(panel, { xPercent: 0, duration: 0.55, ease: "power3.inOut" }, "-=0.35")
        .to(items, { yPercent: 0, opacity: 1, duration: 0.55, ease: "power3.out", stagger: 0.06 }, "-=0.3")
        .to(socials, { opacity: 1, y: 0, duration: 0.4, ease: "power2.out" }, "-=0.25")
      tlRef.current = tl
    } else {
      const tl = gsap.timeline()
      tl.to(items, { yPercent: 140, opacity: 0, duration: 0.3, ease: "power2.in", stagger: 0.03 })
        .to(socials, { opacity: 0, y: 16, duration: 0.25, ease: "power2.in" }, "<")
        .to(panel, { xPercent: side === "100%" ? 100 : -100, duration: 0.45, ease: "power3.inOut" }, "-=0.1")
        .to(layers, { xPercent: side === "100%" ? 100 : -100, duration: 0.4, ease: "power3.inOut", stagger: 0.05 }, "-=0.3")
      tlRef.current = tl
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, position])

  return createPortal(
    <>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        data-cursor-hover
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        className="fixed right-6 top-5 z-[210] flex items-center gap-2.5 rounded-full border border-text/10 bg-background/60 px-4 py-2 backdrop-blur-md md:hidden"
      >
        <span className="relative flex h-4 w-5 flex-col justify-between">
          <span
            className={`block h-[1.5px] w-full bg-text transition-transform duration-300 ${
              open ? "translate-y-[7px] rotate-45" : ""
            }`}
          />
          <span
            className={`block h-[1.5px] w-full bg-text transition-opacity duration-200 ${
              open ? "opacity-0" : "opacity-100"
            }`}
          />
          <span
            className={`block h-[1.5px] w-full bg-text transition-transform duration-300 ${
              open ? "-translate-y-[7px] -rotate-45" : ""
            }`}
          />
        </span>
        <span className="font-mono relative inline-block h-4 w-11 overflow-hidden text-xs uppercase tracking-[0.14em] text-text">
          <span
            className={`absolute inset-0 flex items-center transition-transform duration-300 ${
              open ? "-translate-y-4" : "translate-y-0"
            }`}
          >
            Menu
          </span>
          <span
            className={`absolute inset-0 flex items-center transition-transform duration-300 ${
              open ? "translate-y-0" : "translate-y-4"
            }`}
          >
            Close
          </span>
        </span>
      </button>

      <div
        className={`fixed inset-0 z-[200] transition-[visibility] ${open ? "visible" : "invisible delay-500"}`}
        aria-hidden={!open}
      >
          <div
            onClick={() => setOpen(false)}
            className={`absolute inset-0 bg-black/50 backdrop-blur-sm transition-opacity duration-300 ${
              open ? "opacity-100" : "opacity-0"
            }`}
          />

          {PRELAYER_COLORS.map((color, i) => (
            <div
              key={color}
              ref={(el) => (preLayerRefs.current[i] = el)}
              className="absolute inset-y-0 w-full max-w-md md:right-0"
              style={{ background: color, zIndex: 61 + i }}
            />
          ))}

          <div
            ref={panelRef}
            className="glass-strong absolute inset-y-0 right-0 flex w-full max-w-md flex-col justify-between overflow-hidden p-8 md:p-10"
            style={{ zIndex: 65 }}
          >
            <nav className="mt-16 flex flex-col gap-1">
              {nav.map((item, i) => (
                <a
                  key={item.href}
                  ref={(el) => (itemRefs.current[i] = el)}
                  href={`${homeHref}${item.href.slice(1)}`}
                  onClick={() => setOpen(false)}
                  className="group flex items-baseline gap-4 border-b border-white/10 py-4 text-3xl font-display font-bold text-white transition-colors hover:text-primary md:text-4xl"
                >
                  <span className="font-mono text-sm font-normal text-white/50">0{i + 1}</span>
                  {item.label}
                </a>
              ))}
            </nav>

            <div ref={socialRef} className="flex items-center gap-4">
              {SOCIALS.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white/70 transition-colors hover:border-white/40 hover:text-white"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>
      </div>
    </>,
    document.body
  )
}
