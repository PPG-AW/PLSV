import { Baby, BookOpen, Lightbulb, NotebookPen, Ruler, Weight } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { ConceptTabs } from "../components/ConceptTabs";
import { M } from "../components/M";
import { MODES, type Mode } from "../components/symbols";
import { Reveal } from "../deck/Reveal";
import { cn } from "../utils/cn";
import type { SlideProps } from "../deck/types";

const CASES: { Icon: LucideIcon; pre: string; key: string; post: string; mode: Mode }[] = [
  { Icon: Baby, pre: "Umur adik ", key: "kurang dari", post: " 5 tahun", mode: "lt" },
  { Icon: NotebookPen, pre: "Nilai ujian ", key: "lebih dari", post: " 80", mode: "gt" },
  { Icon: Weight, pre: "Beban lift ", key: "maksimal", post: " 500 kg", mode: "le" },
  { Icon: Ruler, pre: "Tinggi badan ", key: "minimal", post: " 140 cm", mode: "ge" },
];

const NAMES: Record<Mode, string> = {
  lt: "kurang dari",
  gt: "lebih dari",
  le: "kurang dari atau sama dengan",
  ge: "lebih dari atau sama dengan",
};

export function S04Inequality({ goTo, step }: SlideProps) {
  return (
    <div className="flex h-full flex-col gap-2.5">
      <ConceptTabs active={0} goTo={goTo} />

      {/* 0 · penjelasan */}
      <div className="flex items-start gap-4 rounded-[1.75rem] bg-white p-4 shadow-lg ring-1 ring-indigo-100">
        <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-indigo-600 text-white">
          <BookOpen size={30} />
        </span>
        <div>
          <h2 className="font-display text-[1.75rem] font-extrabold leading-tight text-slate-900">
            Apa itu <span className="text-indigo-600">pertidaksamaan</span>?
          </h2>
          <p className="mt-0.5 text-[1.1rem] font-semibold leading-snug text-slate-600">
            <b className="text-indigo-700">Pertidaksamaan</b> adalah kalimat matematika yang menyatakan hubungan{" "}
            <b>“tidak sama”</b> antara dua bentuk: yang satu bisa <b>lebih kecil</b> atau <b>lebih besar</b> (dan kadang
            boleh sama). Tandanya bukan <M>=</M>, melainkan simbol batasan <M>{"<"}</M>, <M>{">"}</M>, <M>≤</M>, atau{" "}
            <M>≥</M>. Dipakai untuk menyatakan <b>batas</b> seperti kurang dari, lebih dari, maksimal, dan minimal.
          </p>
        </div>
      </div>

      {/* 1–2 · perbedaan & simbol */}
      <div className="grid grid-cols-2 gap-4">
        <Reveal show={step >= 1} className="h-full">
          <div className="flex h-full flex-col justify-center gap-1.5 rounded-3xl bg-white p-3 shadow ring-1 ring-slate-200">
            <p className="text-sm font-bold uppercase tracking-wider text-slate-400">Bedanya dengan persamaan</p>
            <div className="flex items-center gap-3 rounded-xl bg-indigo-50 px-3 py-1">
              <M className="w-28 text-3xl text-indigo-700">x = 12</M>
              <span className="font-display text-lg font-bold text-slate-600">
                Persamaan → jawabannya hanya <b className="text-indigo-700">satu</b>
              </span>
            </div>
            <div className="flex items-center gap-3 rounded-xl bg-amber-50 px-3 py-1">
              <M className="w-28 text-3xl text-amber-700">x ≤ 12</M>
              <span className="font-display text-lg font-bold text-slate-600">
                Pertidaksamaan → jawabannya <b className="text-amber-700">banyak</b>
              </span>
            </div>
          </div>
        </Reveal>
        <Reveal show={step >= 2} className="h-full">
          <div className="flex h-full flex-col justify-center rounded-3xl bg-white p-3 shadow ring-1 ring-slate-200">
            <p className="mb-1.5 text-sm font-bold uppercase tracking-wider text-slate-400">Empat simbol batasan</p>
            <div className="grid grid-cols-4 gap-2">
              {(["lt", "gt", "le", "ge"] as Mode[]).map((k) => (
                <div key={k} className={cn("rounded-xl px-1.5 py-1.5 text-center", MODES[k].soft)}>
                  <span className={cn("font-math text-4xl font-bold leading-none", MODES[k].text)}>{MODES[k].symbol}</span>
                  <p className="mt-0.5 text-[0.78rem] font-bold leading-tight text-slate-600">{NAMES[k]}</p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>

      {/* 3–6 · contoh tiap simbol */}
      <div className="grid min-h-0 flex-1 grid-cols-4 gap-4">
        {CASES.map((c, i) => {
          const m = MODES[c.mode];
          const show = step >= 3 + i;
          return (
            <Reveal key={c.key} show={show} className="h-full">
              <div className={cn("flex h-full flex-col justify-between rounded-[1.75rem] border-4 bg-white p-3.5 shadow-lg", m.border)}>
                <div className="flex items-center justify-between">
                  <span className={cn("grid h-12 w-12 place-items-center rounded-2xl", m.soft, m.text)}>
                    <c.Icon size={28} />
                  </span>
                  {show && (
                    <span
                      key="s"
                      className={cn(
                        "grid h-14 w-14 animate-pop place-items-center rounded-full font-math text-4xl font-bold leading-none text-white shadow-lg",
                        m.solid,
                      )}
                    >
                      {m.symbol}
                    </span>
                  )}
                </div>
                <p className="font-display text-[1.25rem] font-semibold leading-snug text-slate-700">
                  “{c.pre}
                  <span className={cn("whitespace-nowrap rounded-lg px-1.5 font-extrabold", m.soft, m.text)}>{c.key}</span>
                  {c.post}”
                </p>
              </div>
            </Reveal>
          );
        })}
      </div>

      {/* 7 · inti penjelasan */}
      <Reveal show={step >= 7}>
        <div className="flex items-center gap-4 rounded-3xl bg-indigo-600 px-6 py-2.5 text-white shadow-xl shadow-indigo-300">
          <Lightbulb size={34} className="shrink-0 text-amber-300" />
          <p className="flex-1 font-display text-[1.25rem] font-semibold leading-snug">
            Jadi disebut <b className="text-amber-300">pertidaksamaan</b> karena tandanya bukan sama dengan (<M>=</M>),
            melainkan 4 simbol batasan ini.
          </p>
          <div className="flex gap-2">
            {(["lt", "gt", "le", "ge"] as Mode[]).map((k) => (
              <span
                key={k}
                className={cn("grid h-12 w-12 place-items-center rounded-xl font-math text-3xl font-bold text-white", MODES[k].solid)}
              >
                {MODES[k].symbol}
              </span>
            ))}
          </div>
        </div>
      </Reveal>
    </div>
  );
}
