let currentAudio = null

function speakWithBrowser(text, { onStart, onEnd } = {}) {
  if (!("speechSynthesis" in window)) {
    onEnd?.()
    return null
  }
  window.speechSynthesis.cancel()
  const utterance = new SpeechSynthesisUtterance(text)
  utterance.rate = 1
  utterance.pitch = 1
  utterance.onstart = () => onStart?.()
  utterance.onend = () => onEnd?.()
  utterance.onerror = () => onEnd?.()
  window.speechSynthesis.speak(utterance)
  return utterance
}

export async function speak(text, { onStart, onEnd } = {}) {
  stopSpeaking()

  try {
    const res = await fetch("/api/tts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text }),
    })

    if (!res.ok) throw new Error(`tts endpoint responded ${res.status}`)

    const blob = await res.blob()
    if (!blob.size) throw new Error("empty audio response")

    const url = URL.createObjectURL(blob)
    const audio = new Audio(url)
    currentAudio = audio
    audio.onplay = () => onStart?.()
    audio.onended = () => {
      onEnd?.()
      URL.revokeObjectURL(url)
    }
    audio.onerror = () => {
      onEnd?.()
      URL.revokeObjectURL(url)
    }
    await audio.play()
    return audio
  } catch {
    return speakWithBrowser(text, { onStart, onEnd })
  }
}

export function stopSpeaking() {
  if (currentAudio) {
    currentAudio.pause()
    currentAudio = null
  }
  if ("speechSynthesis" in window) {
    window.speechSynthesis.cancel()
  }
}
