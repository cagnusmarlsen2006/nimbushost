const SIZE = 150
const HALF = SIZE / 2

const FACES = [
  `translateZ(${HALF}px)`,
  `rotateY(180deg) translateZ(${HALF}px)`,
  `rotateY(90deg) translateZ(${HALF}px)`,
  `rotateY(-90deg) translateZ(${HALF}px)`,
  `rotateX(90deg) translateZ(${HALF}px)`,
  `rotateX(-90deg) translateZ(${HALF}px)`,
]

export default function RotatingCube({ className = "" }) {
  return (
    <div
      className={`flex h-full w-full items-center justify-center ${className}`}
      style={{ perspective: "900px" }}
    >
      <div className="cube-3d relative" style={{ width: SIZE, height: SIZE }}>
        {FACES.map((transform) => (
          <div key={transform} className="cube-face" style={{ transform }} />
        ))}
      </div>
    </div>
  )
}
