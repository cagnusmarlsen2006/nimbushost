import { useEffect, useRef } from "react"

/**
 * Exposes a live microphone loudness value (0–1) in a ref while `active` is
 * true. A ref rather than state on purpose: this updates every animation frame
 * and is read by canvas draw loops, so re-rendering React on each change would
 * be wasteful.
 *
 * The stream, analyser and AudioContext are all torn down when `active` goes
 * false, so the mic indicator does not stay lit after the assistant stops.
 */
export function useAudioLevel(active) {
  const levelRef = useRef(0)

  useEffect(() => {
    if (!active || typeof navigator === "undefined" || !navigator.mediaDevices) {
      levelRef.current = 0
      return
    }

    let cancelled = false
    let rafId = null
    let audioCtx = null
    let source = null
    let analyser = null
    let stream = null

    navigator.mediaDevices
      .getUserMedia({ audio: true })
      .then((mediaStream) => {
        if (cancelled) {
          mediaStream.getTracks().forEach((t) => t.stop())
          return
        }
        stream = mediaStream
        const Ctx = window.AudioContext || window.webkitAudioContext
        audioCtx = new Ctx()
        source = audioCtx.createMediaStreamSource(mediaStream)
        analyser = audioCtx.createAnalyser()
        analyser.fftSize = 512
        analyser.smoothingTimeConstant = 0.75
        source.connect(analyser)

        const data = new Uint8Array(analyser.frequencyBinCount)

        const tick = () => {
          analyser.getByteTimeDomainData(data)
          // RMS of the waveform around the 128 midpoint = perceived loudness.
          let sum = 0
          for (let i = 0; i < data.length; i++) {
            const v = (data[i] - 128) / 128
            sum += v * v
          }
          const rms = Math.sqrt(sum / data.length)
          levelRef.current = Math.min(1, rms * 3.4)
          rafId = requestAnimationFrame(tick)
        }
        tick()
      })
      .catch(() => {
        // Permission denied or no device — rings fall back to their idle look.
        levelRef.current = 0
      })

    return () => {
      cancelled = true
      if (rafId) cancelAnimationFrame(rafId)
      source?.disconnect()
      analyser?.disconnect()
      audioCtx?.close()
      stream?.getTracks().forEach((t) => t.stop())
      levelRef.current = 0
    }
  }, [active])

  return levelRef
}
