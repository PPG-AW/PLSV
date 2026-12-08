export type KidStatus = "idle" | "ok" | "no";

export interface KidLook {
  skin: string;
  hair: string;
  shirt: string;
  pants: string;
  girl: boolean;
}

interface Props {
  status: KidStatus;
  look: KidLook;
  label: string;
  /** helm proyek (untuk petugas) */
  helmet?: boolean;
}

/** Karakter anak sederhana. Senang & mengangkat tangan saat boleh masuk, cemberut saat ditolak. */
export function Kid({ status, look, label, helmet }: Props) {
  const cheer = status === "ok";
  const mouth =
    status === "ok" ? "M40 41 Q50 53 60 41" : status === "no" ? "M42 49 Q50 40 58 49" : "M43 43 Q50 49 57 43";
  const armStyle = (origin: string, deg: number) => ({
    transformOrigin: origin,
    transform: `rotate(${deg}deg)`,
    transition: "transform .5s cubic-bezier(.34,1.56,.64,1)",
  });

  return (
    <svg
      viewBox="0 0 100 126"
      className="h-full w-full overflow-visible transition-[filter] duration-500"
      style={{ filter: status === "no" ? "grayscale(.55)" : "none" }}
      role="img"
      aria-label={label}
    >
      <ellipse cx="50" cy="122" rx="28" ry="4" fill="rgba(15,23,42,.12)" />
      {/* kaki */}
      <rect x="35" y="90" width="13" height="28" rx="6" fill={look.pants} />
      <rect x="52" y="90" width="13" height="28" rx="6" fill={look.pants} />
      <ellipse cx="41" cy="118" rx="10" ry="4.5" fill="#1e293b" />
      <ellipse cx="59" cy="118" rx="10" ry="4.5" fill="#1e293b" />
      {/* tangan */}
      <g style={armStyle("23.5px 63px", cheer ? 155 : 8)}>
        <rect x="17" y="57" width="13" height="34" rx="6.5" fill={look.shirt} />
        <circle cx="23.5" cy="91" r="6" fill={look.skin} />
      </g>
      <g style={armStyle("76.5px 63px", cheer ? -155 : -8)}>
        <rect x="70" y="57" width="13" height="34" rx="6.5" fill={look.shirt} />
        <circle cx="76.5" cy="91" r="6" fill={look.skin} />
      </g>
      {/* badan */}
      <rect x="27" y="52" width="46" height="46" rx="17" fill={look.shirt} />
      <rect x="27" y="52" width="46" height="46" rx="17" fill="url(#shine)" opacity=".18" />
      {/* kuncir */}
      {look.girl && (
        <>
          <circle cx="26" cy="40" r="8" fill={look.hair} />
          <circle cx="74" cy="40" r="8" fill={look.hair} />
        </>
      )}
      {/* kepala */}
      <circle cx="50" cy="34" r="22" fill={look.skin} />
      <path d="M28 34 C25 8 75 8 72 34 C66 25 58 21 50 21 C42 21 34 25 28 34Z" fill={look.hair} />
      {helmet && (
        <>
          <path d="M27 31 C27 6 73 6 73 31Z" fill="#FACC15" />
          <rect x="22" y="28" width="56" height="7" rx="3.5" fill="#EAB308" />
        </>
      )}
      {/* wajah */}
      <circle cx="42" cy="36" r="2.7" fill="#1e293b" />
      <circle cx="58" cy="36" r="2.7" fill="#1e293b" />
      <circle cx="36" cy="43" r="3.4" fill="#fb7185" opacity=".35" />
      <circle cx="64" cy="43" r="3.4" fill="#fb7185" opacity=".35" />
      <path d={mouth} fill="none" stroke="#1e293b" strokeWidth="2.4" strokeLinecap="round" />
      <defs>
        <linearGradient id="shine" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff" />
          <stop offset="1" stopColor="#000" />
        </linearGradient>
      </defs>
    </svg>
  );
}
