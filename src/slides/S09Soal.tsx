import { ListChecks } from "lucide-react";
import { BridgeScene } from "../components/BridgeScene";
import { Reveal } from "../deck/Reveal";
import { cn } from "../utils/cn";
import type { SlideProps } from "../deck/types";
import { StoryCard } from "./StoryCard";
import { STATEMENTS, setAnswer, useAnswers } from "./quiz";

export function S09Soal({ step }: SlideProps) {
  const answers = useAnswers();

  return (
    <div className="grid h-full grid-cols-[470px_1fr] grid-rows-[minmax(0,1fr)] gap-6">
      {/* cerita + ilustrasi */}
      <div className="flex min-h-0 flex-col gap-4">
        <StoryCard tag="Soal TKA" />
        <BridgeScene
          width={470}
          height={230}
          truckW={240}
          boxes={4}
          boxSize={30}
          label="Mobil + Pak Roni: 600 kg"
          idleLeft={115}
          crossRun={0}
          compact
        />
      </div>

      {/* pernyataan benar/salah */}
      <div className="relative flex min-h-0 flex-col gap-4 rounded-[2rem] bg-white p-5 shadow-xl ring-1 ring-slate-200">
        <div
          className={cn(
            "pointer-events-none absolute inset-0 grid place-items-center px-10 text-center transition-opacity duration-500",
            step === 0 ? "opacity-100" : "opacity-0",
          )}
          aria-hidden
        >
          <p className="font-display text-3xl font-bold leading-snug text-slate-300">
            Baca ceritanya dulu,
            <br />
            lalu klik untuk memunculkan pernyataan
          </p>
        </div>

        <Reveal show={step >= 1}>
          <div className="flex items-center gap-4 rounded-2xl bg-indigo-600 px-5 py-3 text-white">
            <ListChecks size={36} className="shrink-0" />
            <div className="leading-tight">
              <p className="font-display text-sm font-bold uppercase tracking-widest text-indigo-200">
                Pilihan ganda kompleks
              </p>
              <p className="font-display text-[1.5rem] font-extrabold">
                Tentukan <span className="rounded-lg bg-emerald-400 px-2 text-emerald-950">BENAR</span> atau{" "}
                <span className="rounded-lg bg-rose-400 px-2 text-rose-950">SALAH</span> tiap pernyataan
              </p>
            </div>
          </div>
        </Reveal>

        <div className="flex min-h-0 flex-1 flex-col justify-around gap-3">
          {STATEMENTS.map((s, i) => (
            <Reveal key={i} show={step >= 2 + i}>
              <div className="flex items-center gap-4 rounded-2xl bg-slate-50 px-5 py-4 ring-1 ring-slate-200">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-slate-800 font-display text-2xl font-extrabold text-white">
                  {i + 1}
                </span>
                <p className="flex-1 font-display text-[1.4rem] font-semibold leading-snug text-slate-700">{s.text}</p>
                <div className="flex shrink-0 flex-col gap-2">
                  {[true, false].map((v) => {
                    const on = answers[i] === v;
                    return (
                      <button
                        key={String(v)}
                        onClick={() => setAnswer(i, v)}
                        className={cn(
                          "w-[104px] rounded-xl border-2 py-2 font-display text-base font-extrabold uppercase transition-all",
                          on && v && "border-emerald-500 bg-emerald-500 text-white shadow-md shadow-emerald-200",
                          on && !v && "border-rose-500 bg-rose-500 text-white shadow-md shadow-rose-200",
                          !on && v && "border-emerald-200 bg-white text-emerald-700 hover:bg-emerald-50",
                          !on && !v && "border-rose-200 bg-white text-rose-700 hover:bg-rose-50",
                        )}
                      >
                        {v ? "Benar" : "Salah"}
                      </button>
                    );
                  })}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
}
