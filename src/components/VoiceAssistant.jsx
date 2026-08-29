import { useCallback, useEffect, useRef, useState } from "react"
import { useNavigate } from "react-router-dom"
import { AnimatePresence, motion } from "framer-motion"
import { Mic, MicOff, Send, Square, X } from "lucide-react"
import { getAnswer } from "../lib/answerEngine"
import { speak, stopSpeaking } from "../lib/speak"
import { scrollToSection } from "../lib/useLenis"
import { useSpeechRecognition } from "../hooks/useSpeechRecognition"
import { useAudioLevel } from "../hooks/useAudioLevel"
import MagicRings from "./MagicRings"
import VoiceOrb from "./VoiceOrb"

const GREETING =
  "Hi! I'm the Nimbus Host assistant. Ask me about the services, pricing, where I'm based, or how to get started."

const STATUS_LABEL = {
  idle: "Ready",
  listening: "Listening…",
  thinking: "Thinking…",
  speaking: "Speaking…",
}

function Bubble({ role, text }) {
  const isUser = role === "user"
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className={`flex ${isUser ? "justify-end" : "justify-start"}`}
    >
      <div
        className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
          isUser
            ? "bg-primary text-white"
            : "glass text-text"
        }`}
      >
        {text}
      </div>
    </motion.div>
  )
}

export default function VoiceAssistant() {
  const navigate = useNavigate()
  const [open, setOpen] = useState(false)
  const [status, setStatus] = useState("idle")
  const [messages, setMessages] = useState([{ role: "assistant", text: GREETING }])
  const [inputValue, setInputValue] = useState("")
  const listRef = useRef(null)

  const { supported: sttSupported, listening, interimTranscript, start, stop } =
    useSpeechRecognition({ onResult: handleQuery })

  const speaking = status === "speaking"
  const voiceActive = listening || speaking

  // Real mic loudness while listening. Speech synthesis output can't be tapped
  // by the Web Audio API, so speaking falls back to a steady pulse.
  const micLevel = useAudioLevel(listening)

  const getLevel = useCallback(() => {
    if (listening) return micLevel.current
    if (speaking) return 0.3 + 0.3 * Math.abs(Math.sin(performance.now() / 240))
    return 0
  }, [listening, speaking, micLevel])

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" })
  }, [messages, interimTranscript])

  function closeAssistant() {
    stop()
    stopSpeaking()
    setStatus("idle")
    setOpen(false)
  }

  function handleQuery(query) {
    if (!query.trim()) return
    setMessages((prev) => [...prev, { role: "user", text: query }])
    setStatus("thinking")

    const { text, section, route } = getAnswer(query)

    window.setTimeout(() => {
      setMessages((prev) => [...prev, { role: "assistant", text }])
      if (route) navigate(route)
      else if (section) scrollToSection(section)
      speak(text, {
        onStart: () => setStatus("speaking"),
        onEnd: () => setStatus("idle"),
      })
    }, 350)
  }

  function handleMicToggle() {
    if (status === "speaking") {
      stopSpeaking()
      setStatus("idle")
      return
    }
    if (listening) {
      stop()
      setStatus("idle")
    } else {
      stopSpeaking()
      setStatus("listening")
      start()
    }
  }

  function handleSubmit(e) {
    e.preventDefault()
    if (!inputValue.trim()) return
    handleQuery(inputValue.trim())
    setInputValue("")
  }

  return (
    <>
      <motion.button
        type="button"
        onClick={() => (open ? closeAssistant() : setOpen(true))}
        data-cursor-hover
        aria-label={open ? "Close voice assistant" : "Open voice assistant"}
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.95 }}
        className="glass-strong fixed bottom-6 right-6 z-40 flex h-14 w-14 items-center justify-center rounded-full text-primary shadow-[0_8px_30px_-8px_rgba(124,58,237,0.5)]"
      >
        {!open && voiceActive && (
          <MagicRings
            className="absolute inset-0"
            ringCount={4}
            speed={0.9}
            lineThickness={1.5}
            baseRadius={0.5}
            getLevel={getLevel}
          />
        )}
        {open ? <X size={22} /> : <Mic size={20} className="relative" />}
      </motion.button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.96 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="glass-strong fixed bottom-24 right-6 z-40 flex h-[32rem] w-[22rem] max-w-[calc(100vw-3rem)] flex-col overflow-hidden rounded-3xl"
          >
            <div className="flex items-center justify-between border-b border-text/10 px-5 py-4">
              <div className="flex items-center gap-3">
                <span className="relative flex h-9 w-9 items-center justify-center rounded-full bg-primary/12 text-primary">
                  {voiceActive && (
                    <MagicRings
                      className="absolute inset-0"
                      ringCount={3}
                      speed={0.9}
                      lineThickness={1.2}
                      baseRadius={0.45}
                      getLevel={getLevel}
                    />
                  )}
                  <Mic size={16} className="relative" />
                </span>
                <div className="flex flex-col">
                  <span className="font-mono text-xs uppercase tracking-[0.18em] text-text">
                    Nimbus Assistant
                  </span>
                  <span className="flex items-center gap-1.5 text-xs text-text-dim">
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        status === "idle" ? "bg-accent" : "bg-primary animate-pulse"
                      }`}
                    />
                    {STATUS_LABEL[status]}
                  </span>
                </div>
              </div>
              <button
                type="button"
                onClick={closeAssistant}
                data-cursor-hover
                aria-label="Close"
                className="flex h-8 w-8 items-center justify-center rounded-full text-text-dim transition-colors hover:text-text"
              >
                <X size={16} />
              </button>
            </div>

            <div className="relative flex-1 overflow-hidden">
              <div ref={listRef} className="flex h-full flex-col gap-3 overflow-y-auto px-5 py-4">
                {messages.map((m, i) => (
                  <Bubble key={i} role={m.role} text={m.text} />
                ))}
              </div>

              <AnimatePresence>
                {voiceActive && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.25 }}
                    className="absolute inset-0 flex flex-col items-center justify-center gap-5 bg-background/85 px-6 backdrop-blur-md"
                  >
                    <VoiceOrb getLevel={getLevel} size={170} speaking={speaking} />

                    <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-text-dim">
                      {STATUS_LABEL[status]}
                    </p>

                    {interimTranscript && (
                      <p className="max-h-20 overflow-y-auto text-center text-sm leading-relaxed text-text">
                        {interimTranscript}
                      </p>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <form onSubmit={handleSubmit} className="flex items-center gap-2 border-t border-text/10 p-3">
              <div className="relative shrink-0">
                {voiceActive && (
                  // Rings ripple outward from the mic in time with the voice.
                  <span className="pointer-events-none absolute -inset-6">
                    <MagicRings
                      className="absolute inset-0"
                      ringCount={4}
                      speed={1}
                      lineThickness={1.4}
                      baseRadius={0.34}
                      color={speaking ? "#ec4899" : "#8b5cf6"}
                      colorTwo={speaking ? "#f472b6" : "#a78bfa"}
                      getLevel={getLevel}
                    />
                  </span>
                )}

                <button
                  type="button"
                  onClick={handleMicToggle}
                  disabled={!sttSupported && status !== "speaking"}
                  data-cursor-hover
                  aria-label={listening ? "Stop listening" : "Start listening"}
                  className={`relative flex h-10 w-10 items-center justify-center rounded-full transition-colors disabled:opacity-30 ${
                    listening
                      ? "bg-primary text-white"
                      : status === "speaking"
                      ? "bg-secondary text-white"
                      : "glass text-text-dim hover:text-primary"
                  }`}
                >
                  {speaking ? (
                    <Square size={15} />
                  ) : sttSupported ? (
                    <Mic size={16} />
                  ) : (
                    <MicOff size={16} />
                  )}
                </button>
              </div>

              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder={sttSupported ? "Ask or type a question…" : "Type a question…"}
                data-cursor-hover
                className="min-w-0 flex-1 rounded-full border border-text/10 bg-transparent px-4 py-2 text-sm text-text placeholder:text-text-dim/70 focus:border-primary/40 focus:outline-none"
              />

              <button
                type="submit"
                disabled={!inputValue.trim()}
                data-cursor-hover
                aria-label="Send"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary text-white transition-opacity disabled:opacity-30"
              >
                <Send size={15} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
