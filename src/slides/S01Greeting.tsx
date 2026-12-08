import { useState } from "react";
import type { CSSProperties } from "react";
import { ArrowRight, Brain, Flame, Laugh, Moon, X } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { cn } from "../utils/cn";
import type { SlideProps } from "../deck/types";

const MOODS: { key: string; label: string; reply: string; Icon: LucideIcon; card: string; text: string; icon: string }[] = [
  {
    key: "senang",
    label: "Senang",
    reply: "Wah, senangnya! Semoga makin semangat belajar ya.",
    Icon: Laugh,
    card: "from-yellow-200 to-amber-300",
    text: "text-amber-900",
    icon: "text-amber-600",
  },
  {
    key: "semangat",
    label: "Semangat",
    reply: "Mantap! Semangatmu menular ke seluruh kelas.",
    Icon: Flame,
    card: "from-orange-200 to-rose-300",
    text: "text-rose-900",
    icon: "text-rose-600",
  },
  {
    key: "ngantuk",
    label: "Agak Ngantuk",
    reply: "Tenang, kita mulai pelan-pelan dan seru kok.",
    Icon: Moon,
    card: "from-sky-200 to-indigo-300",
    text: "text-indigo-900",
    icon: "text-indigo-600",
  },
  {
    key: "pusing",
    label: "Lagi Pusing",
    reply: "Tidak apa-apa, kita pahami bersama langkah demi langkah.",
    Icon: Brain,
    card: "from-fuchsia-200 to-violet-300",
    text: "text-violet-900",
    icon: "text-violet-600",
  },
];

const FLOATERS = [
  { s: "<", c: "text-sky-400", pos: "left-[3%] top-[6%]", r: "-12deg", d: "0s", sz: "text-8xl" },
  { s: "≥", c: "text-pink-400", pos: "right-[4%] top-[4%]", r: "10deg", d: "1.2s", sz: "text-9xl" },
  { s: "≤", c: "text-amber-400", pos: "left-[5%] bottom-[2%]", r: "8deg", d: "2.4s", sz: "text-9xl" },
  { s: ">", c: "text-violet-400", pos: "right-[6%] bottom-[4%]", r: "-8deg", d: "3.4s", sz: "text-8xl" },
];

export function S01Greeting({ next }: SlideProps) {
  const [picked, setPicked] = useState<string | null>(null);
  const [tally, setTally] = useState<Record<string, number>>({});
  const mood = MOODS.find((m) => m.key === picked);

  const choose = (key: string) => {
    setPicked(key);
    setTally((t) => ({ ...t, [key]: (t[key] ?? 0) + 1 }));
  };

  return (
    <div className="relative flex h-full flex-col items-center justify-center">
      {/* hiasan */}
      <div className="pointer-events-none absolute inset-0 select-none font-math font-bold" aria-hidden>
        {FLOATERS.map((f) => (
          <span
            key={f.s}
            className={cn("absolute animate-float opacity-25", f.c, f.pos, f.sz)}
            style={{ ["--r"]: f.r, animationDelay: f.d } as CSSProperties}
          >
            {f.s}
          </span>
        ))}
      </div>

      <h1 className="relative max-w-[1000px] text-center font-display text-7xl font-extrabold leading-[1.05] text-slate-900">
        Halo semuanya! <span className="text-emerald-600">Bagaimana kabar</span> kalian hari ini?
      </h1>

      <div className="relative mt-14 grid grid-cols-4 gap-6">
        {MOODS.map((m) => {
          const count = tally[m.key] ?? 0;
          return (
            <button
              key={m.key}
              onClick={() => choose(m.key)}
              className={cn(
                "group relative flex h-72 w-60 flex-col items-center justify-center gap-4 rounded-[2.2rem] bg-gradient-to-b shadow-xl ring-4 ring-transparent transition-all hover:-translate-y-2 hover:scale-105 active:scale-95",
                m.card,
                picked === m.key && "scale-105 ring-white",
              )}
            >
              <span className="grid h-36 w-36 place-items-center rounded-full bg-white/70 shadow-inner transition-transform group-hover:animate-wiggle">
                <m.Icon size={88} strokeWidth={1.8} className={m.icon} />
              </span>
              <span className={cn("font-display text-3xl font-extrabold", m.text)}>{m.label}</span>
              {count > 0 && (
                <span
                  key={count}
                  className="absolute -right-3 -top-3 grid h-12 w-12 animate-pop place-items-center rounded-full bg-slate-900 font-display text-xl font-bold text-white shadow-lg"
                >
                  {count}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* pop-up banner */}
      {mood && (
        <div className="absolute -inset-x-14 -bottom-10 -top-8 z-20 grid place-items-center bg-slate-900/45 backdrop-blur-[3px]">
          <div
            key={`${mood.key}-${tally[mood.key]}`}
            className="relative w-[900px] animate-banner rounded-[2.5rem] bg-white p-10 text-center shadow-2xl"
          >
            <button
              onClick={() => setPicked(null)}
              className="absolute right-5 top-5 grid h-11 w-11 place-items-center rounded-full bg-slate-100 text-slate-500 hover:bg-slate-200"
              aria-label="Tutup"
            >
              <X size={22} />
            </button>
            <span className={cn("mx-auto grid h-28 w-28 place-items-center rounded-full bg-gradient-to-b", mood.card)}>
              <mood.Icon size={70} strokeWidth={1.8} className={mood.icon} />
            </span>
            <p className="mt-4 font-display text-3xl font-bold text-emerald-600">{mood.reply}</p>
            <p className="mx-auto mt-4 max-w-[760px] font-display text-[2.1rem] font-bold leading-snug text-slate-800">
              “Apa pun perasaan kalian hari ini, terima kasih sudah hadir! Yuk, kita buat{" "}
              <span className="rounded-xl bg-amber-200 px-2">20 menit</span> ke depan seru dan gampang dipahami!”
            </p>
            <div className="mt-7 flex justify-center gap-4">
              <button
                onClick={() => setPicked(null)}
                className="rounded-full bg-slate-100 px-7 py-3 font-display text-xl font-bold text-slate-600 hover:bg-slate-200"
              >
                Tutup
              </button>
              <button
                onClick={() => {
                  setPicked(null);
                  next();
                }}
                className="flex items-center gap-2 rounded-full bg-emerald-500 px-8 py-3 font-display text-xl font-bold text-white shadow-lg shadow-emerald-300 hover:bg-emerald-600"
              >
                Oke, ayo mulai <ArrowRight size={22} />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
