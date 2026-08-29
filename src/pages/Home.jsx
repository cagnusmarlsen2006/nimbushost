import { services } from "../data/content"
import Hero from "../components/Hero"
import Marquee from "../components/Marquee"
import Services from "../components/Services"
import Portfolio from "../components/Portfolio"
import Pricing from "../components/Pricing"
import Testimonials from "../components/Testimonials"
import ClosingCta from "../components/ClosingCta"

const marqueeItems = services.map((s) => s.title.toUpperCase())

export default function Home() {
  return (
    <main className="relative">
      <Hero />
      <div className="px-6">
        <Marquee items={marqueeItems} />
      </div>
      <Services />
      <Portfolio />
      <Pricing />
      <Testimonials />
      <ClosingCta />
    </main>
  )
}
