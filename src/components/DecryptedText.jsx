import { useEffect, useRef, useState } from "react"

const DEFAULT_CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*"

function randomChar(pool) {
  return pool[Math.floor(Math.random() * pool.length)]
}

function revealOrder(length, direction) {
  const indices = Array.from({ length }, (_, i) => i)
  if (direction === "end") return indices.reverse()
  if (direction === "center") {
    const mid = (length - 1) / 2
    return [...indices].sort((a, b) => Math.abs(a - mid) - Math.abs(b - mid))
  }
  return indices
}

/**
 * Character-scramble reveal: non-space characters cycle through a random
 * charset before settling on the real text, triggered by hover, click, or
 * scroll-into-view.
 */
export default function DecryptedText({
  text = "",
  speed = 50,
  maxIterations = 10,
  characters = DEFAULT_CHARS,
  className = "",
  parentClassName = "",
  encryptedClassName = "",
  animateOn = "hover",
  clickMode = "toggle",
  sequential = false,
  revealDirection = "start",
  useOriginalCharsOnly = false,
  as: Tag = "span",
}) {
  const [display, setDisplay] = useState(() => text.split(""))
  const [revealedCount, setRevealedCount] = useState(0)
  const [running, setRunning] = useState(false)
  const [done, setDone] = useState(false)
  const containerRef = useRef(null)
  const timerRef = useRef(null)
  const clickedRef = useRef(false)

  const pool = useOriginalCharsOnly
    ? Array.from(new Set(text.replace(/\s/g, "").split(""))).join("") || characters
    : characters

  function stop() {
    if (timerRef.current) {
      clearInterval(timerRef.current)
      timerRef.current = null
    }
    setRunning(false)
  }

  function run() {
    if (!text) return
    stop()
    setDone(false)
    setRunning(true)

    const order = revealOrder(text.length, revealDirection)
    let iteration = 0
    let seqRevealed = 0

    timerRef.current = setInterval(() => {
      iteration += 1
      if (sequential) {
        seqRevealed = Math.min(text.length, seqRevealed + 1)
        const revealedIdx = new Set(order.slice(0, seqRevealed))
        setDisplay(
          text.split("").map((ch, i) => {
            if (ch === " ") return " "
            if (revealedIdx.has(i)) return ch
            return randomChar(pool)
          })
        )
        setRevealedCount(seqRevealed)
        if (seqRevealed >= text.length) {
          stop()
          setDone(true)
        }
      } else {
        if (iteration >= maxIterations) {
          setDisplay(text.split(""))
          stop()
          setDone(true)
        } else {
          setDisplay(text.split("").map((ch) => (ch === " " ? " " : randomChar(pool))))
        }
      }
    }, speed)
  }

  useEffect(() => {
    setDisplay(text.split(""))
    setDone(false)
    setRevealedCount(0)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [text])

  useEffect(() => {
    if (animateOn !== "view") return
    const el = containerRef.current
    if (!el || typeof IntersectionObserver === "undefined") return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          run()
          io.disconnect()
        }
      },
      { threshold: 0.4 }
    )
    io.observe(el)
    return () => io.disconnect()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [animateOn, text])

  useEffect(() => stop, [])

  function handleMouseEnter() {
    if (animateOn === "hover") run()
  }
  function handleMouseLeave() {
    if (animateOn === "hover" && !sequential) {
      stop()
      setDisplay(text.split(""))
    }
  }
  function handleClick() {
    if (animateOn !== "click") return
    if (clickMode === "once" && clickedRef.current) return
    clickedRef.current = true
    run()
  }

  return (
    <Tag
      ref={containerRef}
      className={parentClassName}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={handleClick}
    >
      <span className="sr-only">{text}</span>
      <span aria-hidden>
        {display.map((ch, i) => {
          const isRevealed = done || (sequential && i < revealedCount) || (!running && !done)
          return (
            <span key={i} className={isRevealed ? className : encryptedClassName}>
              {ch}
            </span>
          )
        })}
      </span>
    </Tag>
  )
}
