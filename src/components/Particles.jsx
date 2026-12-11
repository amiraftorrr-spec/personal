const PARTICLE_LEFT_POSITIONS = [
  4, 11, 17, 23, 28, 34, 39, 43, 48, 52, 57, 61, 66, 70, 74, 78, 82, 86, 89, 93,
  8, 19, 45, 63, 96,
];

export default function Particles() {
  return (
    <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
      {PARTICLE_LEFT_POSITIONS.map((left, i) => (
        <div
          key={i}
          className="particle"
          style={{
            left: `${left}%`,
            animationDelay: `${i * 0.3}s`,
          }}
        />
      ))}
    </div>
  );
}
