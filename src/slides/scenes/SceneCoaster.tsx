import { useEffect, useState } from "react";
import { RollerCoaster } from "lucide-react";
import { Kid } from "../../components/Kid";
import { sfx } from "../../lib/sound";

export const COASTER_MS = 5200;

const SCALE = 1.8; // px per cm
const GROUND = 48;
const KID_CM = 120;
const LIMIT_CM = 140;

/** Adegan 1: anak diukur tingginya di wahana roller coaster. Hanya efek suara "Tetot!". */
export function SceneCoaster({ run }: { run: number }) {
  const [phase, setPhase] = useState(0); // 0 menunggu, 1 berjalan, 2 diukur, 3 ditolak

  useEffect(() => {
    setPhase(0);
    if (!run) return;
    const t = [
      setTimeout(() => setPhase(1), 150),
      setTimeout(() => setPhase(2), 2200),
      setTimeout(() => {
        setPhase(3);
        sfx.tetot();
      }, 3600),
    ];
    return () => t.forEach(clearTimeout);
  }, [run]);

  const kidH = KID_CM * SCALE * (126 / 110);
  const limitBottom = GROUND + LIMIT_CM * SCALE;
  const headBottom = GROUND + KID_CM * SCALE;

  return (
    <div className="relative h-full w-full overflow-hidden rounded-[2rem] bg-gradient-to-b from-sky-300 via-sky-100 to-sky-50">
      {/* rel roller coaster */}
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 1168 380" preserveAspectRatio="none" aria-hidden>
        <path
          d="M0 250 C120 250 140 60 260 60 S380 250 480 250 S600 110 700 110 S800 250 900 250 S1020 40 1168 80"
          fill="none"
          stroke="#a78bfa"
          strokeWidth="12"
          strokeLinecap="round"
          opacity=".5"
        />
        {[60, 160, 260, 360, 560, 700, 840, 1000, 1100].map((x) => (
          <line key={x} x1={x} y1={x < 300 ? 120 : 190} x2={x} y2="340" stroke="#c4b5fd" strokeWidth="5" opacity=".6" />
        ))}
      </svg>

      <div className="absolute left-6 top-5 flex items-center gap-2.5 rounded-2xl bg-white/90 px-5 py-2 font-display text-2xl font-extrabold text-violet-700 shadow">
        <RollerCoaster size={30} /> Wahana Roller Coaster
      </div>

      {/* tanah */}
      <div className="absolute inset-x-0 bottom-0 bg-emerald-400" style={{ height: GROUND }} />
      <div className="absolute inset-x-0 bg-emerald-500" style={{ bottom: GROUND - 6, height: 6 }} />

      {/* papan ukur tinggi */}
      <div
        className="absolute rounded-t-xl border-4 border-amber-500 bg-amber-300"
        style={{ left: 760, bottom: GROUND, width: 34, height: 170 * SCALE - 20 }}
      />
      {[100, 110, 120, 130, 140, 150, 160].map((cm) => (
        <div key={cm} className="absolute flex items-center" style={{ left: 794, bottom: GROUND + cm * SCALE - 11 }}>
          <span className="h-[3px] w-5 bg-amber-600" />
          <span className="ml-1 font-math text-base font-bold text-amber-800">{cm}</span>
        </div>
      ))}

      {/* garis batas minimal 140 cm */}
      <div
        className="absolute z-10 border-t-[5px] border-dashed border-rose-500"
        style={{ left: 420, width: 600, bottom: limitBottom }}
      />
      <div
        className="absolute z-10 rounded-lg bg-rose-500 px-3 py-1 font-display text-lg font-extrabold text-white shadow"
        style={{ left: 880, bottom: limitBottom + 8 }}
      >
        BATAS MINIMAL 140 cm
      </div>

      {/* petugas */}
      <div className="absolute" style={{ left: 1035, bottom: GROUND - 8, width: 112, height: 141 }}>
        <Kid
          status="idle"
          helmet
          look={{ skin: "#C98F65", hair: "#2B1B12", shirt: "#F97316", pants: "#1E293B", girl: false }}
          label="Petugas wahana"
        />
      </div>
      {phase >= 1 && (
        <div
          className="absolute animate-pop rounded-2xl rounded-br-sm bg-white px-4 py-2 font-display text-xl font-bold text-slate-700 shadow-lg"
          style={{ left: 880, bottom: GROUND + 150, width: 220 }}
        >
          Tinggi badan minimal 140 cm ya!
        </div>
      )}

      {/* anak */}
      <div
        className="absolute"
        style={{
          bottom: GROUND - 7,
          left: 500,
          width: (kidH * 100) / 126,
          height: kidH,
          transform: phase === 0 ? "translateX(-760px)" : "translateX(0)",
          transition: phase === 0 ? "none" : "transform 1.9s ease-in-out",
        }}
      >
        <Kid
          status={phase === 3 ? "no" : "idle"}
          look={{ skin: "#F5C9A0", hair: "#3B2A20", shirt: "#60A5FA", pants: "#334155", girl: true }}
          label="Anak berumur sebelas tahun"
        />
      </div>

      {/* garis pengukuran */}
      {phase >= 2 && (
        <>
          <div className="absolute z-10 border-t-4 border-sky-600" style={{ left: 590, width: 170, bottom: headBottom }} />
          <div
            className="absolute z-10 animate-pop rounded-xl bg-sky-600 px-3 py-1 font-display text-xl font-extrabold text-white shadow-lg"
            style={{ left: 640, bottom: headBottom - 44 }}
          >
            120 cm
          </div>
          <div
            className="absolute z-10 flex items-center"
            style={{ left: 680, bottom: headBottom + 2, height: limitBottom - headBottom - 4 }}
          >
            <div className="h-full w-1.5 rounded bg-rose-500" />
            <span className="ml-2 rounded-md bg-rose-100 px-2 font-display text-sm font-extrabold text-rose-700">
              kurang 20 cm
            </span>
          </div>
        </>
      )}

      {/* hasil */}
      {phase === 3 && (
        <>
          <div className="pointer-events-none absolute inset-0 animate-flash bg-rose-500/35" />
          <div className="absolute left-6 top-[104px] z-20 w-[430px] animate-banner rounded-3xl bg-rose-600 px-6 py-4 text-center font-display text-[2.6rem] font-extrabold leading-tight text-white shadow-2xl">
            Tetot!
            <span className="block text-[1.9rem]">Belum boleh naik</span>
          </div>
        </>
      )}

      {phase === 0 && (
        <div className="absolute inset-0 grid place-items-center">
          <p className="rounded-2xl bg-white/80 px-6 py-3 font-display text-2xl font-bold text-slate-500">
            Tekan <b className="text-indigo-600">Putar Cerita</b> untuk memulai
          </p>
        </div>
      )}
    </div>
  );
}
