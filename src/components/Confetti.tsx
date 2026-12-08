const COLORS = ["#F43F5E", "#F59E0B", "#10B981", "#3B82F6", "#8B5CF6", "#EC4899"];

export function Confetti() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {Array.from({ length: 36 }, (_, i) => (
        <span
          key={i}
          className="absolute animate-confetti rounded-sm"
          style={{
            left: `${(i * 37 + 11) % 100}%`,
            top: 0,
            width: 9 + (i % 3) * 3,
            height: 12 + (i % 4) * 3,
            background: COLORS[i % COLORS.length],
            animationDelay: `${(i % 11) * 0.1}s`,
          }}
        />
      ))}
    </div>
  );
}
