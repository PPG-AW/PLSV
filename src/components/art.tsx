/** Ilustrasi SVG sederhana (pengganti emoji). */

export function CarSide({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 220 100" className={className} role="img" aria-label="Mobil">
      <path
        d="M10 72 Q10 54 30 52 L56 50 Q70 22 102 20 L146 20 Q172 24 184 50 L200 54 Q212 58 212 72 Z"
        fill="#EF4444"
      />
      <path d="M72 48 Q82 29 104 28 L124 28 L124 48 Z" fill="#BAE6FD" />
      <path d="M132 28 L146 28 Q164 31 174 48 L132 48 Z" fill="#BAE6FD" />
      <rect x="8" y="66" width="204" height="12" rx="6" fill="#B91C1C" />
      <rect x="203" y="56" width="10" height="8" rx="3" fill="#FDE68A" />
      <rect x="8" y="58" width="8" height="8" rx="3" fill="#FCA5A5" />
      {[56, 166].map((cx) => (
        <g key={cx}>
          <circle cx={cx} cy="78" r="19" fill="#1e293b" />
          <circle cx={cx} cy="78" r="9" fill="#cbd5e1" />
          <circle cx={cx} cy="78" r="3.5" fill="#64748b" />
        </g>
      ))}
    </svg>
  );
}
