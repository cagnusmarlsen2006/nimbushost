import { useEffect } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { X } from "lucide-react"

export default function Modal({ open, onClose, title, eyebrow, children }) {
  useEffect(() => {
    if (!open) return
    function onKey(e) {
      if (e.key === "Escape") onClose()
    }
    document.addEventListener("keydown", onKey)
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"
    return () => {
      document.removeEventListener("keydown", onKey)
      document.body.style.overflow = prevOverflow
    }
  }, [open, onClose])

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-black/60 p-6 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.97 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            className="glass-strong max-h-[80vh] w-full max-w-lg overflow-y-auto rounded-3xl p-8"
          >
            <div className="mb-6 flex items-start justify-between gap-4">
              <div className="flex flex-col gap-1.5">
                {eyebrow && (
                  <span className="font-mono text-xs uppercase tracking-[0.18em] text-primary">
                    {eyebrow}
                  </span>
                )}
                <h3 className="font-display text-xl font-bold text-text">{title}</h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                data-cursor-hover
                aria-label="Close"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-text-dim transition-colors hover:text-text"
              >
                <X size={18} />
              </button>
            </div>
            <div className="space-y-4 text-sm leading-relaxed text-text-dim">{children}</div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
