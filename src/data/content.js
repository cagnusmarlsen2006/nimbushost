export const nav = [
  { label: "Services", href: "#services" },
  { label: "Work", href: "#portfolio" },
  { label: "Pricing", href: "#pricing" },
  { label: "Reviews", href: "#testimonials" },
  { label: "Contact", href: "#footer" },
]

export const company = {
  name: "Nimbus Host",
  tagline: "Websites, reimagined.",
  description:
    "Nimbus Host is the work of one web developer designing, building, and hosting AI-integrated, 3D, and e-commerce websites for local businesses and growing brands — from first pixel to production.",
  email: "hello@nimbushost.dev",
  phone: "+91 98765 43210",
  phoneHref: "+919876543210",
  address: "Cirrus Towers, HSR Layout, Bengaluru, India",
  locality: "Bengaluru",
  region: "Karnataka",
  country: "India",
}

export const services = [
  {
    slug: "ai-automation",
    icon: "BrainCircuit",
    title: "AI Automation",
    tagline: "Let the busywork run itself.",
    description:
      "Smart chatbots, lead qualification, and workflow automation wired directly into your site — so routine work happens without you.",
    process: [
      {
        title: "Map the workflow",
        description:
          "I sit down with how your business actually runs — bookings, FAQs, follow-ups — and find where automation removes real friction.",
      },
      {
        title: "Build the automation",
        description:
          "Custom chatbots and backend workflows get built and wired into your existing site, trained on your business specifically.",
      },
      {
        title: "Connect your tools",
        description:
          "Automations plug into the calendars, inboxes, and forms you already use, so nothing needs to change on your end.",
      },
      {
        title: "Launch & tune",
        description:
          "I monitor real usage after launch and refine responses and flows based on what customers actually ask.",
      },
    ],
    benefits: [
      "Answers common customer questions instantly, any time of day",
      "Qualifies and routes leads before they ever reach your inbox",
      "Frees up hours a week previously spent on repetitive replies",
      "Scales with your business without hiring extra staff",
    ],
  },
  {
    slug: "3d-websites",
    icon: "Box",
    title: "3D Websites",
    tagline: "A site people remember.",
    description:
      "Immersive WebGL experiences and motion design that make your brand impossible to scroll past.",
    process: [
      {
        title: "Concept the experience",
        description:
          "We define what the 3D elements should communicate — product, space, or story — before a single model is built.",
      },
      {
        title: "Model & design",
        description:
          "Lightweight 3D assets and interactions get built for the web from the ground up, optimized for real-world devices.",
      },
      {
        title: "Layer in motion",
        description:
          "Scroll-driven camera moves, hover interactions, and depth are choreographed to guide attention, not just impress.",
      },
      {
        title: "Optimize for speed",
        description:
          "Every scene is tuned so the immersive feel never comes at the cost of load time or mobile performance.",
      },
    ],
    benefits: [
      "Stands out immediately against template-based competitors",
      "Turns a passive scroll into an experience people share",
      "Showcases products or spaces in a way flat photos can't",
      "Built lean, so it stays fast even with 3D on the page",
    ],
  },
  {
    slug: "ai-seo",
    icon: "TrendingUp",
    title: "AI SEO",
    tagline: "Get found, not just built.",
    description:
      "AI-assisted content structuring and technical SEO that helps local businesses actually rank — not just launch.",
    process: [
      {
        title: "Audit & research",
        description:
          "I analyze what your customers actually search for locally, and where your current site falls short technically.",
      },
      {
        title: "Structure for AI + search",
        description:
          "Pages get structured data, semantic markup, and AI-crawler-readable content so both Google and AI assistants understand your business.",
      },
      {
        title: "Optimize content",
        description:
          "AI-assisted content tuning targets the exact terms local customers use, without resorting to keyword stuffing.",
      },
      {
        title: "Track & iterate",
        description:
          "Rankings and traffic get monitored post-launch, with ongoing tweaks as search behavior shifts.",
      },
    ],
    benefits: [
      "Shows up when local customers actually search for your service",
      "Structured for both traditional search and AI answer engines",
      "No subscriptions to third-party SEO tools required",
      "Built into the site itself, not bolted on after launch",
    ],
  },
  {
    slug: "voice-agents",
    icon: "Mic",
    title: "Voice Agents",
    tagline: "A voice that never misses a call.",
    description:
      "Custom voice AI that answers questions, books appointments, and speaks with a cloned, natural voice — right from your site.",
    process: [
      {
        title: "Script the persona",
        description:
          "I define the voice agent's tone, scope, and knowledge base around your business, so it sounds like an extension of you.",
      },
      {
        title: "Clone the voice",
        description:
          "Using voice cloning, the assistant speaks in a natural, on-brand voice instead of a generic robotic one.",
      },
      {
        title: "Wire up navigation",
        description:
          "The agent can understand requests like \"show me pricing\" and both answer and navigate the site in response.",
      },
      {
        title: "Test & deploy",
        description:
          "Real conversation flows get tested end-to-end before the agent goes live on your site.",
      },
    ],
    benefits: [
      "Greets and helps visitors the moment they land, no waiting",
      "Answers in a natural, cloned voice instead of a robotic one",
      "Can navigate the site for visitors as it talks them through it",
      "Captures interest that would otherwise bounce off a silent page",
    ],
  },
]

export const portfolio = [
  {
    title: "Alder & Finch",
    category: "E-commerce · Online Store",
    seed: "nimbus-alder",
    summary:
      "A full e-commerce rebuild with a custom checkout flow, live inventory sync, and a faster storefront that lifted conversion rates within the first month.",
  },
  {
    title: "Northline Studio",
    category: "Portfolio · 3D Website",
    seed: "nimbus-northline",
    summary:
      "An immersive WebGL portfolio for a creative studio that wanted the site itself to feel like part of the portfolio, not just a list of links to it.",
  },
  {
    title: "Basecamp Analytics",
    category: "SaaS · AI Integration",
    seed: "nimbus-basecamp",
    summary:
      "A SaaS dashboard with AI-driven insights built directly into the product experience — not a bolted-on chatbot, but a core part of the workflow.",
  },
  {
    title: "Marrow Coffee Co.",
    category: "Café · Local Business Site",
    seed: "nimbus-marrow",
    summary:
      "A fast, booking-ready site for a local café — online ordering, menu, hours, and location in one clean, mobile-first build.",
  },
  {
    title: "Fielder Logistics",
    category: "Enterprise · Ad Campaign",
    seed: "nimbus-fielder",
    summary:
      "Ad creative and campaign assets generated and tuned for an enterprise logistics brand's paid channels, matched to their existing visual identity.",
  },
  {
    title: "Paper Plane Agency",
    category: "Agency · E-commerce",
    seed: "nimbus-paperplane",
    summary:
      "An e-commerce build for a creative agency's merch store, designed to slot seamlessly into their existing brand system.",
  },
]

export const pricing = [
  {
    name: "Starter",
    price: 10000,
    period: "one-time",
    description: "For gyms, cafés & local businesses ready to go online.",
    features: [
      "Up to 5 pages",
      "Mobile-first responsive design",
      "Basic on-page SEO",
      "Contact & booking forms",
      "1 round of revisions",
      "7-day delivery",
    ],
    featured: false,
    cta: "Get Started",
  },
  {
    name: "Growth",
    price: 25000,
    period: "one-time",
    description: "For e-commerce brands and growing businesses.",
    features: [
      "Up to 10 pages / listings",
      "E-commerce & payment integration",
      "Custom UI design",
      "SEO + performance tuning",
      "3 rounds of revisions",
      "3 months of free support",
    ],
    featured: true,
    cta: "Start Your Project",
  },
  {
    name: "Premium",
    price: 50000,
    period: "onwards",
    description: "For AI-integrated and 3D web experiences.",
    features: [
      "Everything in Growth",
      "AI chatbot & personalization",
      "3D / interactive elements",
      "Ad creative generation",
      "Priority support",
      "Direct access to me, start to finish",
    ],
    featured: false,
    cta: "Contact Sales",
  },
]

export const testimonials = [
  {
    name: "Priya Shah",
    role: "Founder, Marrow Coffee Co.",
    quote:
      "Launch took under two weeks and online orders nearly doubled once we went live. Support actually picks up the phone.",
    initials: "PS",
  },
  {
    name: "Daniel Okafor",
    role: "CTO, Basecamp Analytics",
    quote:
      "We tried two other agencies before this one. They shipped our AI features exactly the way we'd imagined them.",
    initials: "DO",
  },
  {
    name: "Maren Voss",
    role: "Creative Director, Paper Plane Agency",
    quote:
      "Every client site they've built for us has shipped faster and looked sharper than anything we could do in-house.",
    initials: "MV",
  },
  {
    name: "Théo Laurent",
    role: "Owner, Northline Studio",
    quote:
      "The 3D site they built doesn't feel like every other template out there. Genuinely stands out.",
    initials: "TL",
  },
]

export const faqs = [
  {
    question: "What does Nimbus Host actually do?",
    answer:
      "I design, build, and host modern websites — from AI-integrated features and 3D/interactive experiences to full e-commerce stores and fast sites for local businesses. I handle the whole journey myself, from first pixel to production hosting.",
  },
  {
    question: "What services do you offer?",
    answer:
      "AI Automation, 3D Websites, AI SEO, and Voice Agents — plus the hosting infrastructure to run all of them. Each has its own page with the full process and how it helps local businesses specifically.",
  },
  {
    question: "What is AI Automation?",
    answer:
      "Smart chatbots, lead qualification, and workflow automation wired directly into your site, so routine work like answering FAQs or routing leads happens without you.",
  },
  {
    question: "What are 3D Websites?",
    answer:
      "Immersive WebGL experiences and motion design that make a brand impossible to scroll past — built lean so the 3D never comes at the cost of load time or mobile performance.",
  },
  {
    question: "What is AI SEO?",
    answer:
      "AI-assisted content structuring and technical SEO that helps local businesses actually rank — structured for both traditional search engines and AI answer engines, not just launched and forgotten.",
  },
  {
    question: "What are Voice Agents?",
    answer:
      "Custom voice AI, with a cloned natural-sounding voice, that answers questions and can book appointments right from your site — and can navigate the site for visitors as it talks them through it.",
  },
  {
    question: "Is my data safe / secure?",
    answer:
      "Yes — every site ships with a free SSL certificate and secure hosting by default, and I only collect what's needed to respond to inquiries. See the Privacy Policy in the footer for the full details.",
  },
  {
    question: "Will my site be mobile-friendly?",
    answer:
      "Every build is mobile-first and fully responsive by default — designed for phones first, then scaled up, not the other way around.",
  },
  {
    question: "Can you build an online store / e-commerce site?",
    answer:
      "Yes — the Growth plan includes e-commerce and payment integration, and it pairs well with AI Automation for order-related chat support or AI SEO to help the store get found.",
  },
  {
    question: "Do you provide analytics or reporting?",
    answer:
      "Performance and SEO tuning are included on Growth and Premium plans; deeper analytics dashboards can be scoped in as part of a project.",
  },
  {
    question: "What technology do you build with?",
    answer:
      "Modern, custom-coded stacks — React-based front ends, fast hosting infrastructure, and AI integrations where relevant. Nothing off-the-shelf or templated.",
  },
  {
    question: "Can I request a demo?",
    answer:
      "Absolutely — reach out via the contact details in the footer and I can walk you through examples relevant to your business before you commit to anything.",
  },
  {
    question: "Where are you located?",
    answer:
      "I'm based in Bengaluru, India, and work with clients across the country and beyond — most of the process happens remotely over call and email, so location is rarely a blocker.",
  },
  {
    question: "How much does a website cost?",
    answer:
      "Projects start at ₹10,000 for a local-business site. Growth (e-commerce, custom UI) starts at ₹25,000, and Premium (AI-integrated or 3D experiences) starts at ₹50,000. See the Pricing section for exact tiers and what's included.",
  },
  {
    question: "Who is Nimbus Host for?",
    answer:
      "Local businesses like gyms and cafés who need a fast, professional site; e-commerce brands and growing companies that need a real storefront; and teams that want AI or 3D features without hiring an in-house dev team.",
  },
  {
    question: "What makes you different from other agencies?",
    answer:
      "It's just me — no design shop handing you off to a separate hosting company, no account manager relaying messages. Fixed one-time pricing, fast delivery (as little as 7 days for a Starter site), and direct access to the person actually building your site.",
  },
  {
    question: "Do you host the website after you build it?",
    answer:
      "Yes — hosting is included. I handle uptime, SSL, backups, and support so you don't need a separate hosting provider.",
  },
  {
    question: "How do I get started?",
    answer:
      "Reach out via the contact details in the footer or hit \"Get Started\" above. I'll scope your project, confirm pricing, and typically kick off within a few days.",
  },
]

export const footerLinks = {
  services: services.map((s) => s.title),
}
