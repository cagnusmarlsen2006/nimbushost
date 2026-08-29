import ScrollVelocity from "./ScrollVelocity"

export default function Marquee({ items }) {
  const row = (
    <span className="flex items-center gap-10 pr-10">
      {items.map((item, i) => (
        <span key={i} className="shrink-0 whitespace-nowrap">
          {item}
        </span>
      ))}
    </span>
  )

  return (
    <div className="glass overflow-hidden border-x-0 py-4">
      <ScrollVelocity
        texts={[row]}
        velocity={55}
        numCopies={6}
        className="flex shrink-0 items-center whitespace-nowrap text-[1rem] font-bold leading-none tracking-[-0.02em] text-text [filter:drop-shadow(0_1px_1px_rgba(0,0,0,0.1))] md:text-[1.5rem] md:leading-[1.75rem]"
      />
    </div>
  )
}
