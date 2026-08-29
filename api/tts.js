export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST")
    return res.status(405).json({ error: "Method not allowed" })
  }

  const { text } = req.body || {}
  if (!text || typeof text !== "string" || !text.trim()) {
    return res.status(400).json({ error: "Missing 'text' in request body" })
  }

  const apiKey = process.env.FISH_AUDIO_API_KEY
  if (!apiKey) {
    return res.status(500).json({ error: "FISH_AUDIO_API_KEY is not configured" })
  }

  const referenceId = process.env.FISH_AUDIO_VOICE_ID

  try {
    const fishRes = await fetch("https://api.fish.audio/v1/tts", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
        model: "s2.1-pro-free",
      },
      body: JSON.stringify({
        text: text.slice(0, 600),
        ...(referenceId ? { reference_id: referenceId } : {}),
        format: "mp3",
      }),
    })

    if (!fishRes.ok) {
      const detail = await fishRes.text().catch(() => "")
      return res.status(fishRes.status).json({ error: detail || "Fish Audio request failed" })
    }

    const buffer = Buffer.from(await fishRes.arrayBuffer())
    res.setHeader("Content-Type", "audio/mpeg")
    res.setHeader("Cache-Control", "no-store")
    return res.status(200).send(buffer)
  } catch (err) {
    return res.status(502).json({ error: err.message || "Failed to reach Fish Audio" })
  }
}
