import { company, faqs, pricing, services, portfolio } from "../data/content"

const STOPWORDS = new Set([
  "a", "an", "the", "is", "are", "do", "does", "did", "what", "which", "who",
  "how", "where", "when", "why", "can", "could", "would", "will", "you",
  "your", "i", "me", "my", "to", "for", "of", "in", "on", "and", "or", "with",
  "about", "tell", "please", "hi", "hello", "hey",
])

function tokenize(text) {
  return text
    .toLowerCase()
    .replace(/[^\w\s₹]/g, " ")
    .split(/\s+/)
    .filter((w) => w.length > 1 && !STOPWORDS.has(w))
}

function money(n) {
  return `₹${n.toLocaleString("en-IN")}`
}

function scoreOverlap(queryTokens, text) {
  const targetTokens = new Set(tokenize(text))
  let hits = 0
  for (const t of queryTokens) if (targetTokens.has(t)) hits += 1
  return hits
}

const INTENTS = [
  {
    name: "greeting",
    test: (q) => /^(hi|hey|hello|yo|sup|howdy)\b/.test(q.trim()),
    answer: () =>
      `Hey! I'm the Nimbus Host assistant. Ask me about the services, pricing, where I'm based, or how to get started.`,
  },
  {
    name: "identity",
    test: (q) => /\b(who are you|are you (a )?(bot|robot|ai|real|human))\b/.test(q),
    answer: () =>
      `I'm an AI assistant built into this site — I can answer questions about the services, pricing, and process. For anything more specific, feel free to reach out directly at ${company.email}.`,
  },
  {
    name: "audience",
    test: (q) => /\bwho (is|are) (nimbus host |this |it )?for\b/.test(q) || /\bright for me\b/.test(q),
    answer: () =>
      `Local businesses like gyms and cafés who need a fast, professional site; e-commerce brands that need a real storefront; and teams that want AI or 3D features without an in-house dev team.`,
  },
  {
    name: "help",
    test: (q) => /^(help|what can you do|what can you help)/.test(q.trim()),
    answer: () =>
      `I can help with the services, pricing, location, delivery timelines, revisions, and how to get started — just ask naturally, like "how much does a site cost?" or "show me pricing."`,
  },
  {
    name: "goodbye",
    test: (q) => /\b(bye|goodbye|see ya|see you|later)\b/.test(q),
    answer: () => `Thanks for stopping by! Reach out anytime at ${company.email} if you want to get started.`,
  },
  {
    name: "thanks",
    test: (q) => /\b(thanks|thank you|cheers|appreciate)\b/.test(q),
    answer: () => `You're welcome! Anything else you'd like to know?`,
  },
  {
    name: "pricing",
    keywords: ["price", "prices", "pricing", "cost", "costs", "much", "budget", "fee", "fees"],
    section: "#pricing",
    answer: () =>
      `There are three one-time plans: ${pricing
        .map((p) => `${p.name} at ${money(p.price)}`)
        .join(", ")}. Starter is best for local businesses, Growth for e-commerce, and Premium for AI or 3D builds. Taking you to the pricing section now.`,
  },
  {
    name: "guarantee",
    keywords: ["refund", "guarantee", "moneyback"],
    section: "#pricing",
    answer: () =>
      `Every plan comes with a 30-day money-back guarantee — if it's not working out in the first month, you'll get a refund.`,
  },
  {
    name: "revisions",
    keywords: ["revision", "revisions", "changes", "edits"],
    section: "#pricing",
    answer: () =>
      `Revisions are built into every plan — Starter includes 1 round, Growth includes 3, and Premium covers ongoing changes with priority support.`,
  },
  {
    name: "services",
    keywords: ["service", "services", "offer", "offering", "offerings", "make"],
    section: "#services",
    answer: () =>
      `There are ${services.length} core services: ${services.map((s) => s.title).join(", ")}. Every plan includes hosting too. Taking you to the services section now.`,
  },
  {
    name: "service-ai-automation",
    test: (q) => /\bai automation\b/.test(q) || /\bautomat(e|ion|ing)\b/.test(q) || /\bchatbot(s)?\b/.test(q) || /\bworkflow\b/.test(q),
    route: "/services/ai-automation",
    answer: () => {
      const s = services.find((s) => s.slug === "ai-automation")
      return `${s.description} Taking you to the AI Automation page for the full breakdown.`
    },
  },
  {
    name: "service-3d-websites",
    test: (q) => /\b3d website(s)?\b/.test(q) || /\b3d\b/.test(q) || /\binteractive site(s)?\b/.test(q) || /\bwebgl\b/.test(q),
    route: "/services/3d-websites",
    answer: () => {
      const s = services.find((s) => s.slug === "3d-websites")
      return `${s.description} Taking you to the 3D Websites page for the full breakdown.`
    },
  },
  {
    name: "service-ai-seo",
    test: (q) => /\bai seo\b/.test(q) || /\bseo\b/.test(q) || /\brank(ing)?\b/.test(q) || /\bsearch engine\b/.test(q),
    route: "/services/ai-seo",
    answer: () => {
      const s = services.find((s) => s.slug === "ai-seo")
      return `${s.description} Taking you to the AI SEO page for the full breakdown.`
    },
  },
  {
    name: "service-voice-agents",
    test: (q) => /\bvoice agent(s)?\b/.test(q) || /\bvoice ai\b/.test(q) || /\bvoice assistant\b/.test(q) || /\bvoice clon(e|ing)\b/.test(q),
    route: "/services/voice-agents",
    answer: () => {
      const s = services.find((s) => s.slug === "voice-agents")
      return `${s.description} Taking you to the Voice Agents page for the full breakdown.`
    },
  },
  {
    name: "maintenance",
    keywords: ["maintenance", "update", "updates"],
    answer: () =>
      `Yes — hosting, uptime, SSL, and backups are included with every build, and Growth or Premium plans include extended support after launch.`,
  },
  {
    name: "platform",
    keywords: ["wordpress", "shopify", "template", "templates", "custom", "platform"],
    answer: () =>
      `Everything is custom-coded for your business rather than a stock template — faster, more distinctive, and easier to extend later.`,
  },
  {
    name: "security",
    keywords: ["secure", "security", "ssl", "https"],
    answer: () =>
      `Every site ships with a free SSL certificate and secure hosting by default — no extra setup needed.`,
  },
  {
    name: "seo",
    keywords: ["seo", "google", "rank", "ranking", "search"],
    answer: () =>
      `Basic on-page SEO is included on every plan, with deeper SEO and performance tuning on Growth and Premium.`,
  },
  {
    name: "domain",
    keywords: ["domain", "domains", "url"],
    answer: () =>
      `I can help you register and connect a domain, or you can use one you already own — either works.`,
  },
  {
    name: "payment",
    keywords: ["payment", "pay", "upi", "installment", "installments"],
    answer: () =>
      `Payment details get worked out when we scope your project — generally a deposit upfront and the balance on delivery. Reach out to ${company.email} for specifics.`,
  },
  {
    name: "location",
    keywords: ["location", "where", "based", "address", "office", "city"],
    section: "#footer",
    answer: () =>
      `I'm based in ${company.address}. I work with clients remotely across India and beyond, so location usually isn't a blocker.`,
  },
  {
    name: "international",
    keywords: ["international", "abroad", "overseas", "outside", "worldwide"],
    answer: () =>
      `Yes — while I'm based in Bengaluru, I take on clients internationally too. Everything's handled remotely over call and email.`,
  },
  {
    name: "contact",
    keywords: ["contact", "email", "phone", "call", "reach", "number"],
    section: "#footer",
    answer: () =>
      `You can get in touch at ${company.email} or ${company.phone}. There's also a contact form in the footer. Taking you there now.`,
  },
  {
    name: "team",
    keywords: ["team", "designer", "designers", "developer", "developers"],
    answer: () =>
      `It's just me — no team, no handoffs between different people. You work directly with the person designing, building, and hosting your site.`,
  },
  {
    name: "reviews",
    keywords: ["review", "reviews", "testimonial", "testimonials", "feedback", "rating", "ratings"],
    section: "#testimonials",
    answer: () =>
      `Here's what past clients have said — taking you to the reviews section now.`,
  },
  {
    name: "portfolio",
    keywords: ["portfolio", "work", "clients", "examples", "projects", "built"],
    section: "#portfolio",
    answer: () =>
      `I've built sites for businesses like ${portfolio
        .slice(0, 3)
        .map((p) => p.title)
        .join(", ")}, and more. Taking you to the Work section now.`,
  },
  {
    name: "timeline",
    keywords: ["long", "timeline", "delivery", "fast", "quick", "when", "days"],
    answer: () =>
      `Delivery depends on scope — a Starter site typically ships in about 7 days, larger Growth or Premium builds take longer depending on features.`,
  },
]

function matchIntent(query) {
  const lower = query.toLowerCase()
  const words = new Set(lower.match(/[a-z']+/g) || [])
  for (const intent of INTENTS) {
    const matched = (intent.test && intent.test(lower)) || (intent.keywords && intent.keywords.some((k) => words.has(k)))
    if (matched) {
      return { text: intent.answer(), section: intent.section || null, route: intent.route || null }
    }
  }
  return null
}

function matchFaq(query) {
  const queryTokens = tokenize(query)
  if (queryTokens.length === 0) return null

  let best = null
  let bestScore = 0
  for (const item of faqs) {
    const score = scoreOverlap(queryTokens, item.question) * 2 + scoreOverlap(queryTokens, item.answer)
    if (score > bestScore) {
      bestScore = score
      best = item
    }
  }
  // The on-page FAQ section was removed; these answers remain as assistant
  // knowledge only, so there is no section to navigate to.
  return bestScore >= 2 ? { text: best.answer, section: null } : null
}

const FALLBACK = `I'm not sure about that one — but I can help with the services, pricing, location, timelines, or how to get started. You can also reach out directly at ${company.email}.`

export function getAnswer(query) {
  if (!query || !query.trim()) {
    return { text: "I didn't catch that — could you say it again?", section: null }
  }

  const intentMatch = matchIntent(query)
  if (intentMatch) return intentMatch

  const faqMatch = matchFaq(query)
  if (faqMatch) return faqMatch

  return { text: FALLBACK, section: null }
}
