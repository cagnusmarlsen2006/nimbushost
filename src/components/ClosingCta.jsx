import { ArrowRight } from "lucide-react"
import ParticleText from "./ParticleText"
import Button from "./Button"

export default function ClosingCta() {
  return (
    <section className="relative flex flex-col items-center gap-6 px-6 py-10 text-center md:py-14">
      <ParticleText
        text="Let's build something."
        fontSize="clamp(2.25rem, 6vw, 4.5rem)"
        color="#e4defc"
        highlightColor="#8b5cf6"
        density={4}
        particleSize={2.2}
        scatter={140}
        gatherDuration={1200}
        pointerRepel={36}
        repelRadius={110}
        idleDrift={0.5}
        trigger="view"
        glow
      />
      <Button href="#footer" variant="primary">
        Start a project <ArrowRight size={16} />
      </Button>
    </section>
  )
}
