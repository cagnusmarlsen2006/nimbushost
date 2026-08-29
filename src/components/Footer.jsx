import { useState } from "react"
import { motion } from "framer-motion"
import { CloudCog, Mail, MapPin, Phone } from "lucide-react"
import { company, footerLinks, nav } from "../data/content"
import Modal from "./Modal"

function XIcon({ size = 20, ...props }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" {...props}>
      <path d="M18.9 2H22l-7.6 8.7L23.3 22H16.7l-5.2-6.8L5.5 22H2.4l8.1-9.3L1.7 2h6.8l4.7 6.2L18.9 2Zm-1.2 18h1.7L7.4 4H5.6l12.1 16Z" />
    </svg>
  )
}

function GithubIcon({ size = 20, ...props }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" {...props}>
      <path d="M12 2C6.48 2 2 6.58 2 12.25c0 4.53 2.87 8.37 6.84 9.73.5.1.68-.22.68-.5 0-.24-.01-1.04-.01-1.9-2.78.62-3.37-1.22-3.37-1.22-.46-1.2-1.11-1.52-1.11-1.52-.9-.63.07-.62.07-.62 1 .07 1.53 1.05 1.53 1.05.9 1.57 2.34 1.12 2.92.86.09-.66.35-1.12.63-1.38-2.22-.26-4.56-1.14-4.56-5.07 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.31.1-2.72 0 0 .84-.27 2.75 1.05a9.3 9.3 0 0 1 5 0c1.91-1.32 2.75-1.05 2.75-1.05.55 1.41.2 2.46.1 2.72.64.72 1.03 1.63 1.03 2.75 0 3.94-2.34 4.8-4.57 5.06.36.32.68.94.68 1.9 0 1.37-.01 2.47-.01 2.81 0 .28.18.61.69.5A10.26 10.26 0 0 0 22 12.25C22 6.58 17.52 2 12 2Z" />
    </svg>
  )
}

function LinkedinIcon({ size = 20, ...props }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" {...props}>
      <path d="M6.94 5a2 2 0 1 1-4-.02 2 2 0 0 1 4 .02ZM3.5 8.75h3.9V21h-3.9V8.75Zm6.9 0h3.74v1.68h.05c.52-.98 1.8-2.02 3.7-2.02 3.96 0 4.69 2.6 4.69 5.99V21h-3.9v-5.6c0-1.34-.02-3.06-1.87-3.06-1.87 0-2.15 1.46-2.15 2.96V21h-3.9V8.75Z" />
    </svg>
  )
}

const socials = [
  {
    icon: XIcon,
    label: "X (Twitter) — profile coming soon",
    hoverClass: "hover:text-primary hover:border-primary/40",
    glow: "0 0 22px -4px rgba(124,58,237,0.65)",
  },
  {
    icon: GithubIcon,
    label: "GitHub — profile coming soon",
    hoverClass: "hover:text-secondary hover:border-secondary/40",
    glow: "0 0 22px -4px rgba(236,72,153,0.65)",
  },
  {
    icon: LinkedinIcon,
    label: "LinkedIn — profile coming soon",
    hoverClass: "hover:text-accent-strong hover:border-accent/40",
    glow: "0 0 22px -4px rgba(163,230,53,0.65)",
  },
]

export default function Footer() {
  const [legalOpen, setLegalOpen] = useState(null)

  return (
    <footer id="footer" className="relative px-6 pb-8 pt-4">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="glass-strong mx-auto flex max-w-7xl flex-col gap-8 rounded-[2rem] p-8 md:p-10"
      >
        <div className="grid grid-cols-1 gap-8 md:grid-cols-[1.3fr_0.8fr_0.8fr_1fr]">
          <div className="flex flex-col gap-4">
            <a href="#top" className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-primary text-white">
                <CloudCog size={18} strokeWidth={2.4} />
              </span>
              <span className="font-display text-lg font-bold text-text">
                Nimbus<span className="text-primary-strong">Host</span>
              </span>
            </a>
            <p className="max-w-xs text-sm leading-relaxed text-text-dim">
              I design, build, and host websites for businesses that
              expect more — one developer, direct communication, no
              account managers in between.
            </p>
            <div className="flex items-center gap-3 pt-2">
              {socials.map(({ icon: Icon, label, hoverClass, glow }, i) => (
                <motion.button
                  key={label}
                  type="button"
                  title={label}
                  aria-label={label}
                  data-cursor-hover
                  whileHover={{ rotate: i % 2 === 0 ? -8 : 8, scale: 1.1, boxShadow: glow }}
                  transition={{ type: "spring", stiffness: 300, damping: 15 }}
                  className={`glass flex h-9 w-9 items-center justify-center rounded-full text-text-dim transition-colors ${hoverClass}`}
                >
                  <Icon size={15} />
                </motion.button>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-3">
            <h4 className="font-mono text-xs uppercase tracking-[0.14em] text-text">Navigate</h4>
            {nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm text-text-dim transition-colors hover:text-text"
              >
                {item.label}
              </a>
            ))}
          </div>

          <div className="flex flex-col gap-3">
            <h4 className="font-mono text-xs uppercase tracking-[0.14em] text-text">Services</h4>
            {footerLinks.services.map((item) => (
              <a
                key={item}
                href="#services"
                className="text-sm text-text-dim transition-colors hover:text-text"
              >
                {item}
              </a>
            ))}
          </div>

          <div className="flex flex-col gap-3">
            <h4 className="font-mono text-xs uppercase tracking-[0.14em] text-text">Contact</h4>
            <a
              href={`mailto:${company.email}`}
              className="flex items-center gap-2.5 text-sm text-text-dim transition-colors hover:text-text"
            >
              <Mail size={15} className="text-primary-strong" />
              {company.email}
            </a>
            <a
              href={`tel:${company.phoneHref}`}
              className="flex items-center gap-2.5 text-sm text-text-dim transition-colors hover:text-text"
            >
              <Phone size={15} className="text-primary-strong" />
              {company.phone}
            </a>
            <address className="flex items-center gap-2.5 text-sm not-italic text-text-dim">
              <MapPin size={15} className="text-primary-strong" />
              {company.address}
            </address>
          </div>
        </div>

        <div className="font-mono flex flex-col items-center justify-between gap-4 border-t border-text/10 pt-8 text-xs text-text-dim sm:flex-row">
          <p>© {new Date().getFullYear()} Nimbus Host. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <button
              type="button"
              data-cursor-hover
              onClick={() => setLegalOpen("privacy")}
              className="transition-colors hover:text-text"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              data-cursor-hover
              onClick={() => setLegalOpen("terms")}
              className="transition-colors hover:text-text"
            >
              Terms of Service
            </button>
          </div>
        </div>
      </motion.div>

      <Modal
        open={legalOpen === "privacy"}
        onClose={() => setLegalOpen(null)}
        eyebrow="Legal"
        title="Privacy Policy"
      >
        <p>
          This site collects only what's needed to respond to inquiries: your
          name, email, and any message details you submit through the
          contact form or voice assistant.
        </p>
        <p>
          That information is used solely to reply to you and scope
          potential projects — it's never sold, shared, or used for
          third-party advertising.
        </p>
        <p>
          No tracking cookies are used beyond what's strictly needed for the
          site to function (theme preference, stored locally in your
          browser). You can request that any data you've shared be deleted
          at any time by emailing {company.email}.
        </p>
      </Modal>

      <Modal
        open={legalOpen === "terms"}
        onClose={() => setLegalOpen(null)}
        eyebrow="Legal"
        title="Terms of Service"
      >
        <p>
          Services are billed as one-time project fees per the Pricing
          section, typically a deposit upfront with the balance due on
          delivery. Exact scope and pricing are confirmed before work
          begins.
        </p>
        <p>
          Every plan includes a 30-day money-back guarantee and a set
          number of revision rounds as listed on each plan. Work outside
          the agreed scope may be quoted separately.
        </p>
        <p>
          Hosting, uptime, SSL, and backups are provided as described on
          the site, but no specific business outcome (traffic, sales, and
          so on) is guaranteed. Reach out to {company.email} with any
          questions before starting a project.
        </p>
      </Modal>
    </footer>
  )
}
