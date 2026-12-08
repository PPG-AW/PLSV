import { useEffect, useState } from "react";
import { ArrowUpDown, Siren } from "lucide-react";
import { Kid, type KidLook } from "../../components/Kid";
import { sfx } from "../../lib/sound";
import { cn } from "../../utils/cn";

export const LIFT_MS = 6000;

const LOOKS: KidLook[] = [
  { skin: "#F5C9A0", hair: "#3B2A20", shirt: "#60A5FA", pants: "#334155", girl: true },
  { skin: "#C98F65", hair: "#1F1F1F", shirt: "#F472B6", pants: "#4F46E5", girl: false },
  { skin: "#E3AE82", hair: "#7C4A21", shirt: "#FBBF24", pants: "#1E293B", girl: false },
  { skin: "#F2C6A0", hair: "#2B1B12", shirt: "#A78BFA", pants: "#475569", girl: true },
  { skin: "#B07B55", hair: "#111827", shirt: "#34D399", pants: "#1E3A8A", girl: false },
  { skin: "#F5C9A0", hair: "#92400E", shirt: "#FB7185", pants: "#334155", girl: true },
  { skin: "#D9A57A", hair: "#1F1F1F", shirt: "#38BDF8", pants: "#7C2D12", girl: false },
];
const EACH = 80;
const MAX = 500;

/** Adegan 2: orang masuk lift, beban melewati 500 kg. Hanya efek suara "Beep!". */
export function SceneLift({ run }: { run: number }) {
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    setCount(0);
    setStarted(false);
    if (!run) return;
    const t: ReturnType<typeof setTimeout>[] = [];
    t.push(setTimeout(() => setStarted(true), 150));
    for (let k = 1; k <= LOOKS.length; k++) {
      t.push(
        setTimeout(() => {
          setCount(k);
          if (k * EACH > MAX) sfx.beep();
          else sfx.tick();
        }, 1700 + (k - 1) * 650),
      );
    }
    return () => t.forEach(clearTimeout);
  }, [run]);

  const weight = count * EACH;
  const over = weight > MAX;
  const gaugePct = Math.min(weight / 700, 1) * 100;

  return (
    <div className="relative h-full w-full overflow-hidden rounded-[2rem] bg-gradient-to-b from-slate-200 via-slate-100 to-slate-50">
      <div className="absolute left-6 top-5 z-10 flex items-center gap-2.5 rounded-2xl bg-white/90 px-5 py-2 font-display text-2xl font-extrabold text-slate-700 shadow">
        <ArrowUpDown size={28} /> Lift Gedung
      </div>

      {/* dinding gedung */}
      <div className="absolute inset-y-0 left-[300px] w-[600px] bg-slate-300/60" />

      <div className="relative flex h-full items-center justify-center gap-8 px-8 pt-10">
        {/* antrean */}
        <div className="flex w-[220px] flex-col items-center">
          <p className="mb-2 text-center font-display text-lg font-bold text-slate-500">
            Antrean (tiap orang ±{EACH} kg)
          </p>
          <div className="flex min-h-[170px] flex-wrap content-start justify-center gap-1">
            {LOOKS.slice(count).map((l, i) => (
              <div key={i} className="h-[62px] w-[50px]">
                <Kid status="idle" look={l} label="Orang mengantre" />
              </div>
            ))}
          </div>
        </div>

        {/* kabin */}
        <div className="relative">
          {over && (
            <Siren className="absolute -top-16 left-1/2 -translate-x-1/2 animate-siren text-rose-600" size={72} strokeWidth={2.2} />
          )}
          <div
            className={cn(
              "relative h-[290px] w-[510px] overflow-hidden rounded-3xl border-[10px] bg-gradient-to-b from-slate-50 to-slate-200 shadow-2xl transition-colors duration-300",
              over ? "border-rose-500" : "border-slate-500",
            )}
          >
            <div className="absolute inset-x-0 top-0 h-3 bg-slate-300" />
            <div className="absolute inset-x-0 bottom-3 flex items-end justify-center">
              {LOOKS.slice(0, count).map((l, i) => (
                <div key={i} className="h-[92px] w-[68px] animate-pop">
                  <Kid status={over ? "no" : "idle"} look={l} label="Penumpang lift" />
                </div>
              ))}
            </div>
            {!started && (
              <p className="absolute inset-0 grid place-items-center font-display text-2xl font-bold text-slate-400">
                Lift kosong
              </p>
            )}
          </div>
          {over && (
            <div className="absolute -right-6 top-6 animate-banner rounded-2xl bg-rose-600 px-5 py-2 font-display text-3xl font-extrabold text-white shadow-xl">
              BEEP!
            </div>
          )}
        </div>

        {/* panel beban */}
        <div className="w-[230px]">
          <div
            className={cn(
              "rounded-3xl p-5 text-center shadow-xl transition-colors duration-300",
              over ? "bg-rose-600 text-white" : "bg-slate-900 text-emerald-300",
            )}
          >
            <p className={cn("font-display text-sm font-bold uppercase tracking-widest", over ? "text-rose-100" : "text-slate-400")}>
              Beban lift
            </p>
            <p className="font-math text-6xl font-bold tabular-nums">
              {weight}
              <span className="ml-1 text-2xl">kg</span>
            </p>
          </div>
          <div className="relative mt-5 h-6 overflow-hidden rounded-full bg-white shadow-inner ring-1 ring-slate-300">
            <div
              className={cn("h-full rounded-full transition-all duration-500", over ? "bg-rose-500" : "bg-emerald-400")}
              style={{ width: `${gaugePct}%` }}
            />
            <div className="absolute inset-y-0 w-1 bg-slate-900" style={{ left: `${(MAX / 700) * 100}%` }} />
          </div>
          <p className="relative mt-1 h-5 font-display text-sm font-bold text-slate-600">
            <span className="absolute -translate-x-1/2 whitespace-nowrap" style={{ left: `${(MAX / 700) * 100}%` }}>
              MAKS 500 kg
            </span>
          </p>
          <p
            className={cn(
              "mt-3 rounded-2xl px-3 py-2 text-center font-display text-lg font-bold transition-opacity duration-300",
              over ? "bg-rose-100 text-rose-700 opacity-100" : "opacity-0",
            )}
          >
            Melewati batas maksimal!
          </p>
        </div>
      </div>
    </div>
  );
}
