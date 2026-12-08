import { Brain, CircleCheck, Repeat, Star, Target } from "lucide-react";
import type { ReactNode } from "react";
import { M } from "../components/M";
import { Reveal } from "../deck/Reveal";
import { cn } from "../utils/cn";
import type { SlideProps } from "../deck/types";

const TARGETS: { Icon: typeof Target; chip: string; body: ReactNode }[] = [
  {
    Icon: Target,
    chip: "bg-indigo-500",
    body: (
      <>
        Paham apa arti <b className="text-indigo-600">Pertidaksamaan</b>, <b className="text-pink-600">Linear</b>, dan{" "}
        <b className="text-amber-600">Satu Variabel</b>.
      </>
    ),
  },
  {
    Icon: Repeat,
    chip: "bg-emerald-500",
    body: (
      <>
        Bisa mengubah kalimat sehari-hari menjadi simbol (<M>{"<"}</M>, <M>{">"}</M>, <M>≤</M>, <M>≥</M>) dan{" "}
        <b className="text-emerald-600">Garis Bilangan</b>.
      </>
    ),
  },
  {
    Icon: Brain,
    chip: "bg-rose-500",
    body: (
      <>
        Bisa memecahkan masalah batasan di soal <b className="text-rose-600">TKA</b>.
      </>
    ),
  },
];

export function S02Goals({ step }: SlideProps) {
  return (
    <div className="grid h-full grid-cols-[1fr_620px] items-center gap-10">
      {/* judul */}
      <div>
        <p className="mb-4 inline-block rounded-full bg-indigo-100 px-5 py-2 font-display text-lg font-bold text-indigo-700">
          Matematika SMP · Persiapan TKA
        </p>
        <h1 className="font-display text-[4.6rem] font-extrabold leading-[1.02] text-slate-900">
          <span className="text-indigo-600">Pertidaksamaan</span> <span className="text-pink-600">Linear</span>{" "}
          <span className="text-amber-500">Satu Variabel</span>
        </h1>
        <p className="mt-5 bg-gradient-to-r from-indigo-600 via-violet-600 to-pink-500 bg-clip-text font-display text-6xl font-extrabold text-transparent">
          (PtLSV)
        </p>
        <div className="mt-8 flex gap-3 text-5xl font-bold">
          {[
            ["<", "bg-sky-500"],
            [">", "bg-violet-500"],
            ["≤", "bg-amber-500"],
            ["≥", "bg-pink-500"],
          ].map(([s, c]) => (
            <span key={s} className={cn("grid h-16 w-16 place-items-center rounded-2xl font-math text-white shadow-lg", c)}>
              {s}
            </span>
          ))}
        </div>
      </div>

      {/* target */}
      <div className="rounded-[2.2rem] bg-white p-8 shadow-2xl shadow-indigo-200/60 ring-1 ring-indigo-100">
        <h2 className="mb-5 flex items-center gap-3 font-display text-3xl font-extrabold text-slate-900">
          <span className="grid h-12 w-12 place-items-center rounded-2xl bg-emerald-500 text-white">
            <Star size={26} fill="currentColor" />
          </span>
          Target Kita Hari Ini
        </h2>
        <ol className="space-y-4">
          {TARGETS.map((t, i) => (
            <li key={i}>
              <Reveal show={step >= i + 1}>
                <div className="flex items-center gap-4 rounded-3xl border-4 border-emerald-200 bg-emerald-50 p-5">
                  <CircleCheck className="shrink-0 text-emerald-500" size={46} strokeWidth={2.4} />
                  <span className={cn("grid h-14 w-14 shrink-0 place-items-center rounded-2xl text-white", t.chip)}>
                    <t.Icon size={30} />
                  </span>
                  <span className="text-[1.45rem] font-semibold leading-snug text-slate-700">{t.body}</span>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
