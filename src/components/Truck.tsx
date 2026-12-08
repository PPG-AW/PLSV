interface Props {
  boxes: number;
  /** jumlah kotak yang masih aman; sisanya diwarnai merah */
  limit?: number;
  label?: string;
  /** ukuran kotak dalam satuan viewBox */
  size?: number;
  className?: string;
  /** gambar strip jalan di bawah mobil (matikan jika mobil berada di atas jembatan) */
  road?: boolean;
}

const BED_W = 210;
const BED_H = 74;

/** Mobil pick-up dengan kotak muatan. Kotak yang melewati batas diwarnai merah. */
export function Truck({ boxes, limit = Infinity, label = "Sopir 80 kg", size = 17, className, road = true }: Props) {
  const cols = Math.max(1, Math.floor(BED_W / (size + 0.4)));
  const rows = Math.max(1, Math.floor(BED_H / size));
  const shown = Math.min(boxes, cols * rows);
  const items = Array.from({ length: shown }, (_, i) => i);
  const labelW = Math.max(100, label.length * 8.6 + 28);

  return (
    <svg
      viewBox="0 0 410 230"
      className={className ?? "h-auto w-full"}
      role="img"
      aria-label="Mobil pick-up membawa muatan"
    >
      {/* jalan */}
      {road && (
        <>
          <rect x="0" y="196" width="410" height="26" rx="8" fill="#475569" />
          {[10, 70, 130, 190, 250, 310, 370].map((x) => (
            <rect key={x} x={x} y="207" width="32" height="4" rx="2" fill="#fde68a" />
          ))}
        </>
      )}

      {/* bak */}
      <rect x="22" y="150" width="228" height="16" rx="4" fill="#94a3b8" />
      <rect x="20" y="96" width="6" height="56" rx="3" fill="#64748b" />
      <rect x="246" y="70" width="8" height="82" rx="3" fill="#64748b" />

      {/* muatan */}
      {items.map((i) => {
        const col = i % cols;
        const row = Math.floor(i / cols);
        const x = 32 + col * (size + 0.4);
        const y = 150 - (row + 1) * size;
        const over = i >= limit;
        return (
          <g key={i}>
            <rect
              x={x}
              y={y}
              width={size}
              height={size}
              rx={size * 0.15}
              fill={over ? "#EF4444" : "#F59E0B"}
              stroke={over ? "#B91C1C" : "#B45309"}
              strokeWidth="1.4"
            />
            <rect x={x + size / 2 - 1} y={y} width="2" height={size} fill={over ? "#FCA5A5" : "#FDE68A"} opacity=".8" />
          </g>
        );
      })}

      {/* kabin */}
      <path d="M254 166 V96 H292 L324 124 H378 Q394 124 394 140 V166 Z" fill="#6366F1" />
      <path d="M266 102 H288 L310 124 H266 Z" fill="#BAE6FD" />
      <rect x="326" y="136" width="14" height="4" rx="2" fill="#4338CA" />
      <rect x="384" y="138" width="10" height="10" rx="3" fill="#FDE68A" />
      {/* sopir */}
      <circle cx="277" cy="113" r="7.5" fill="#F5C9A0" />
      <path d="M269.5 111 C270 103 284 103 284.5 111 C282 108 272 108 269.5 111Z" fill="#1f2937" />
      <circle cx="275" cy="114" r="1" fill="#1e293b" />
      <circle cx="280.5" cy="114" r="1" fill="#1e293b" />
      <rect x="254" y="160" width="140" height="8" rx="3" fill="#4F46E5" />

      {/* roda */}
      {[92, 328].map((cx) => (
        <g key={cx}>
          <circle cx={cx} cy="176" r="22" fill="#1e293b" />
          <circle cx={cx} cy="176" r="10" fill="#cbd5e1" />
          <circle cx={cx} cy="176" r="3.5" fill="#64748b" />
        </g>
      ))}

      {/* label */}
      <g>
        <rect x={286 - labelW / 2} y="22" width={labelW} height="28" rx="14" fill="#0EA5E9" />
        <text x="286" y="41" textAnchor="middle" fontSize="14" fontWeight="800" fill="#fff" fontFamily="Nunito, sans-serif">
          {label}
        </text>
        <path d="M280 50 L286 62 L292 50Z" fill="#0EA5E9" />
        <line x1="286" y1="62" x2="278" y2="98" stroke="#0EA5E9" strokeWidth="2" strokeDasharray="3 3" />
      </g>
    </svg>
  );
}
