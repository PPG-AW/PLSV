import { Heart, Ruler, Scale, Variable } from "lucide-react";
import { M } from "../components/M";
import { MODES } from "../components/symbols";
import { Reveal } from "../deck/Reveal";
import { cn } from "../utils/cn";
import type { SlideProps } from "../deck/types";

const KEYWORDS = [
  { mode: "lt" as const, words: "kurang dari · di bawah", ikut: false },
  { mode: "gt" as const, words: "lebih dari · di atas · melebihi", ikut: false },
  { mode: "le" as const, words: "maksimal · paling banyak · tidak lebih dari", ikut: true },
  { mode: "ge" as const, words: "minimal · paling sedikit · tidak kurang dari · sekurang-kurangnya", ikut: true },
];

export function S11Penutup({ step }: SlideProps) {
  return (
    <div className="flex h-full flex-col gap-4">
      <h2 className="font-display text-4xl font-extrabold text-slate-900">
        Rangkuman: bekal untuk <span className="text-rose-600">TKA</span>
      </h2>

      <div className="grid min-h-0 flex-1 grid-cols-[1.25fr_1fr] gap-5">
        {/* kata kunci */}
        <div className="flex flex-col rounded-[2rem] bg-white p-5 shadow-xl ring-1 ring-slate-200">
          <p className="mb-3 font-display text-2xl font-extrabold text-slate-800">Kata kunci → simbol</p>
          <div className="flex flex-1 flex-col gap-3">
            {KEYWORDS.map((k) => {
              const m = MODES[k.mode];
              return (
                <div key={k.mode} className={cn("flex flex-1 items-center gap-4 rounded-2xl px-4", m.soft)}>
                  <span
                    className={cn(
                      "grid h-14 w-14 shrink-0 place-items-center rounded-xl font-math text-4xl font-bold leading-none text-white",
                      m.solid,
                    )}
                  >
                    {m.symbol}
                  </span>
                  <p className="flex-1 font-display text-[1.3rem] font-bold leading-tight text-slate-700">{k.words}</p>
                  <span
                    className={cn(
                      "shrink-0 rounded-full px-3 py-1 font-display text-sm font-extrabold",
                      k.ikut ? "bg-emerald-200 text-emerald-800" : "bg-rose-200 text-rose-800",
                    )}
                  >
                    {k.ikut ? "● IKUT" : "○ TIDAK IKUT"}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* tiga ringkasan, muncul bertahap */}
        <div className="flex flex-col gap-4">
          <Reveal show={step >= 1} className="flex-1">
            <div className="flex h-full items-center gap-4 rounded-[1.75rem] bg-indigo-50 px-5 ring-2 ring-indigo-200">
              <Scale size={46} className="shrink-0 text-indigo-500" />
              <div>
                <p className="font-display text-xl font-extrabold text-indigo-700">Pertidaksamaan</p>
                <p className="font-display text-lg font-semibold leading-tight text-slate-600">
                  Tandanya bukan <M>=</M> tetapi simbol batasan: <M>{"< > ≤ ≥"}</M>
                </p>
              </div>
            </div>
          </Reveal>
          <Reveal show={step >= 2} className="flex-1">
            <div className="flex h-full items-center gap-4 rounded-[1.75rem] bg-amber-50 px-5 ring-2 ring-amber-200">
              <Variable size={46} className="shrink-0 text-amber-500" />
              <div>
                <p className="font-display text-xl font-extrabold text-amber-700">Satu Variabel &amp; Linear</p>
                <p className="font-display text-lg font-semibold leading-tight text-slate-600">
                  Hanya satu jenis huruf, dan pangkatnya <b>1</b> (bukan <M>x^2</M>)
                </p>
              </div>
            </div>
          </Reveal>
          <Reveal show={step >= 3} className="flex-1">
            <div className="flex h-full items-center gap-4 rounded-[1.75rem] bg-emerald-50 px-5 ring-2 ring-emerald-200">
              <Ruler size={46} className="shrink-0 text-emerald-500" />
              <div>
                <p className="font-display text-xl font-extrabold text-emerald-700">Garis bilangan</p>
                <p className="font-display text-lg font-semibold leading-tight text-slate-600">
                  Ikut → <b>● penuh</b>, tidak ikut → <b>○ bolong</b>. Kurang → <b>kiri</b>, lebih → <b>kanan</b>.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>

      <Reveal show={step >= 4}>
        <div className="flex items-center justify-center gap-5 rounded-[2rem] bg-gradient-to-r from-rose-500 via-pink-500 to-orange-500 py-4 text-white shadow-xl">
          <Heart size={44} fill="currentColor" />
          <p className="font-display text-4xl font-extrabold">Terima kasih! Semangat menghadapi TKA</p>
          <Heart size={44} fill="currentColor" />
        </div>
      </Reveal>
    </div>
  );
}
