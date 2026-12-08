import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, Columns2 } from "lucide-react";
import { M } from "../components/M";
import { NumberLine } from "../components/NumberLine";
import { MODES, isIncluded, type Mode } from "../components/symbols";
import { cn } from "../utils/cn";
import type { SlideProps } from "../deck/types";

const MIN = 8;
const MAX = 15;
const PIVOT = 12;

/** urutan tahap: x<12 → x≤12 (dibandingkan), lalu x>12 → x≥12, terakhir keempatnya */
const ORDER: Mode[] = ["lt", "le", "gt", "ge"];

const LABELS: Record<Mode, string> = { lt: "x < 12", le: "x ≤ 12", gt: "x > 12", ge: "x ≥ 12" };
const HINTS: Record<Mode, string> = {
  lt: "kurang dari",
  le: "maksimal · tidak lebih dari",
  gt: "lebih dari",
  ge: "minimal · tidak kurang dari",
};

type View = Mode | "compare" | null;

export function S08NumberLine({ step }: SlideProps) {
  const [override, setOverride] = useState<View | undefined>(undefined);
  useEffect(() => setOverride(undefined), [step]);

  const derived: View = step === 0 ? null : step <= 4 ? ORDER[step - 1] : "compare";
  const view: View = override === undefined ? derived : override;
  const compare = view === "compare";
  const mode: Mode | null = view && view !== "compare" ? view : null;
  const info = mode ? MODES[mode] : null;
  const included = mode
    ? Array.from({ length: MAX - MIN + 1 }, (_, i) => MIN + i).filter((n) => isIncluded(mode, n, PIVOT))
    : [];

  return (
    <div className="flex h-full flex-col gap-3.5">
      <div className="flex items-end justify-between">
        <h2 className="font-display text-4xl font-extrabold text-slate-900">
          Visualisasi ke <span className="text-orange-500">Garis Bilangan</span>
        </h2>
        <button
          onClick={() => setOverride(compare ? null : "compare")}
          className={cn(
            "flex items-center gap-2 rounded-full px-5 py-2.5 font-display text-lg font-bold shadow transition-colors",
            compare ? "bg-orange-500 text-white" : "bg-white text-orange-700 ring-2 ring-orange-200 hover:bg-orange-50",
          )}
        >
          <Columns2 size={20} /> {compare ? "Kembali ke satu garis" : "Bandingkan keempatnya"}
        </button>
      </div>

      {!compare && (
        <div className="grid grid-cols-4 gap-4">
          {ORDER.map((m) => {
            const mi = MODES[m];
            const active = mode === m;
            return (
              <button
                key={m}
                onClick={() => setOverride(m)}
                className={cn(
                  "rounded-3xl border-4 py-3 text-center transition-all hover:-translate-y-1",
                  active ? cn("border-transparent text-white shadow-xl", mi.solid) : cn("bg-white", mi.border, mi.text),
                )}
                style={active ? { boxShadow: `0 14px 26px -10px ${mi.hex}` } : undefined}
              >
                <span className="block text-[2.8rem] leading-tight">
                  <M>{LABELS[m]}</M>
                </span>
                <span className={cn("block text-sm font-bold uppercase tracking-wider", active ? "text-white/85" : "text-slate-400")}>
                  {HINTS[m]}
                </span>
              </button>
            );
          })}
        </div>
      )}

      {!compare ? (
        <>
          <div className="rounded-[2rem] bg-white pb-4 pt-6 shadow-xl ring-1 ring-slate-200">
            <NumberLine min={MIN} max={MAX} pivot={PIVOT} mode={mode} />
            <p className="px-8 text-center font-display text-xl font-semibold text-slate-500">
              {mode ? (
                <>
                  Angka bulat yang <b>ikut</b> untuk <M className="text-2xl text-slate-800">{LABELS[mode]}</M>:{" "}
                  <span className="font-math text-2xl font-bold" style={{ color: info?.hex }}>
                    {included.join(", ")}
                  </span>
                  <span className="text-slate-400"> … dan seterusnya</span>
                </>
              ) : (
                "Klik layar atau pilih salah satu pertidaksamaan di atas"
              )}
            </p>
          </div>

          <div className="grid min-h-0 flex-1 grid-cols-2 gap-5">
            <div className="flex items-center gap-5 rounded-3xl border-4 border-slate-200 bg-white px-6">
              {!info ? (
                <p className="font-display text-2xl font-bold text-slate-300">1 · Lihat bulatannya di angka 12</p>
              ) : (
                <div key={mode} className="flex animate-rise items-center gap-5">
                  <span
                    className="h-16 w-16 shrink-0 rounded-full border-[10px]"
                    style={{ borderColor: info.hex, background: info.filled ? info.hex : "#fff" }}
                  />
                  <p className="font-display text-[1.6rem] font-extrabold leading-snug text-slate-800">
                    {info.filled ? (
                      <>
                        <span className="text-emerald-600">Penuh (●)</span> = Angka 12
                        <br />
                        <span className="whitespace-nowrap rounded-lg bg-emerald-100 px-2 text-emerald-700">IKUT MASUK</span>
                      </>
                    ) : (
                      <>
                        <span className="text-rose-600">Bolong (○)</span> = Angka 12
                        <br />
                        <span className="whitespace-nowrap rounded-lg bg-rose-100 px-2 text-rose-700">TIDAK IKUT</span>
                      </>
                    )}
                  </p>
                </div>
              )}
            </div>

            <div className="flex items-center gap-5 rounded-3xl border-4 border-slate-200 bg-white px-6">
              {!info ? (
                <p className="font-display text-2xl font-bold text-slate-300">2 · Lihat arah panahnya</p>
              ) : (
                <div key={mode} className="flex animate-rise items-center gap-5">
                  <span
                    className="grid h-16 w-16 shrink-0 place-items-center rounded-full text-white"
                    style={{ background: info.hex }}
                  >
                    {info.dir === "left" ? <ArrowLeft size={38} strokeWidth={3} /> : <ArrowRight size={38} strokeWidth={3} />}
                  </span>
                  <p className="font-display text-[1.5rem] font-semibold leading-tight text-slate-700">
                    <b className="text-[1.75rem] font-extrabold" style={{ color: info.hex }}>
                      {info.dir === "left" ? "Kurang dari → ke KIRI" : "Lebih dari → ke KANAN"}
                    </b>
                    <br />
                    {info.dir === "left" ? "Angka makin kecil: 11, 10, 9…" : "Angka makin besar: 13, 14, 15…"}
                  </p>
                </div>
              )}
            </div>
          </div>
        </>
      ) : (
        <div className="grid min-h-0 flex-1 grid-cols-2 grid-rows-2 gap-4">
          {ORDER.map((m) => {
            const mi = MODES[m];
            return (
              <div key={m} className="flex flex-col rounded-3xl bg-white pb-2 pt-3 shadow-lg ring-1 ring-slate-200">
                <div className="flex items-center justify-between px-5">
                  <span className={cn("rounded-xl px-4 py-1 text-3xl text-white", mi.solid)}>
                    <M>{LABELS[m]}</M>
                  </span>
                  <span className="font-display text-lg font-bold text-slate-600">
                    {mi.filled ? "● penuh · ikut" : "○ bolong · tidak ikut"} · {mi.dir === "left" ? "← kiri" : "kanan →"}
                  </span>
                </div>
                <div className="flex flex-1 items-center">
                  <NumberLine className="w-full" min={MIN} max={MAX} pivot={PIVOT} mode={m} />
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
