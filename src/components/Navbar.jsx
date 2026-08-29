import { lazy, Suspense, useEffect, useState } from "react"
import { useLocation } from "react-router-dom"
import { motion } from "framer-motion"
import { CloudCog } from "lucide-react"
import { nav } from "../data/content"
import Button from "./Button"
import ThemeToggle from "./ThemeToggle"

const StaggeredMenu = lazy(() => import("./StaggeredMenu"))

function Logo({ homeHref }) {
  return (
    <a href={`${homeHref}top`} className="flex items-center gap-2.5 shrink-0">
      <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-primary text-background shadow-[0_0_20px_-4px_rgba(124,58,237,0.7)]">
        <CloudCog size={18} strokeWidth={2.4} />
      </span>
      <span className="font-display text-lg font-bold tracking-tight text-text">
        Nimbus<span className="text-primary">Host</span>
      </span>
    </a>
  )
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()
  const homeHref = location.pathname === "/" ? "#" : "/#"

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <motion.nav
      initial={{ opacity: 0, y: -24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      className={`site-nav flex items-center justify-between gap-6 ${scrolled ? "scrolled" : ""}`}
    >
      <Logo homeHref={homeHref} />

      <ul className="hidden items-center gap-8 md:flex">
        {nav.map((item) => (
          <li key={item.href}>
            <a
              href={`${homeHref}${item.href.slice(1)}`}
              className="font-mono text-xs uppercase tracking-[0.14em] text-text-dim transition-colors hover:text-primary"
            >
              {item.label}
            </a>
          </li>
        ))}
      </ul>

      <div className="hidden items-center gap-3 md:flex">
        <ThemeToggle />
        <Button href={`${homeHref}pricing`} variant="primary" className="!px-5 !py-2.5 text-sm">
          Get Started
        </Button>
      </div>

      <ThemeToggle className="fixed right-[7.5rem] top-5 z-[210] md:hidden" />
      <Suspense fallback={null}>
        <StaggeredMenu />
      </Suspense>
    </motion.nav>
  )
}
