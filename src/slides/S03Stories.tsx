import { useEffect, useRef, useState } from "react";
import { GraduationCap, Play, Volume2 } from "lucide-react";
import { Reveal } from "../deck/Reveal";
import { cn } from "../utils/cn";
import type { SlideProps } from "../deck/types";
import { COASTER_MS, SceneCoaster } from "./scenes/SceneCoaster";
import { LIFT_MS, SceneLift } from "./scenes/SceneLift";
import { ROAD_MS, SceneRoad } from "./scenes/SceneRoad";

const SCENES = [
  { label: "Adegan 1", ms: COASTER_MS },
  { label: "Adegan 2", ms: LIFT_MS },
  { label: "Adegan 3", ms: ROAD_MS },
];

export function S03Stories({ step }: SlideProps) {
  const [scene, setScene] = useState(0);
  const [run, setRun] = useState(0);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  const cancel = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
  };

  useEffect(() => () => cancel(), []);

  const pick = (i: number) => {
    cancel();
    setScene(i);
    setRun(0);
  };

  const play = () => {
    cancel();
    setRun((r) => r + 1);
  };

  const playAll = () => {
    cancel();
    setScene(0);
    setRun((r) => r + 1);
    let t = 0;
    for (let i = 0; i < SCENES.length - 1; i++) {
      t += SCENES[i].ms + 600;
      timers.current.push(
        setTimeout(() => {
          setScene(i + 1);
          setRun((r) => r + 1);
        }, t),
      );
    }
  };

  return (
    <div className="flex h-full flex-col gap-5">
      <div className="flex items-center justify-between gap-4">
        <h2 className="font-display text-4xl font-extrabold text-slate-900">
          “Hidup Penuh <span className="text-rose-600">Batasan</span>”
        </h2>
        <div className="flex items-center gap-3">
          <div className="flex rounded-full bg-white p-1.5 shadow ring-1 ring-slate-200">
            {SCENES.map((s, i) => (
              <button
                key={s.label}
                onClick={() => pick(i)}
                className={cn(
                  "rounded-full px-4 py-2 font-display text-base font-bold transition-colors",
                  scene === i ? "bg-indigo-600 text-white" : "text-slate-500 hover:bg-slate-100",
                )}
              >
                {s.label}
              </button>
            ))}
          </div>
          <button
            onClick={play}
            className="flex items-center gap-2 rounded-full bg-rose-500 px-6 py-3 font-display text-lg font-bold text-white shadow-lg shadow-rose-200 transition-transform hover:scale-105 active:scale-95"
          >
            <Volume2 size={22} /> Putar Cerita
          </button>
          <button
            onClick={playAll}
            title="Putar ketiga adegan berurutan"
            className="flex items-center gap-2 rounded-full bg-white px-5 py-3 font-display text-lg font-bold text-indigo-700 ring-2 ring-indigo-200 hover:bg-indigo-50"
          >
            <Play size={20} /> Semua
          </button>
        </div>
      </div>

      <div className="h-[410px] shrink-0 rounded-[2rem] shadow-2xl shadow-slate-300/60">
        {scene === 0 && <SceneCoaster run={run} />}
        {scene === 1 && <SceneLift run={run} />}
        {scene === 2 && <SceneRoad run={run} />}
      </div>

      <Reveal show={step >= 1} className="flex items-center gap-4">
        <div className="grid h-16 w-16 shrink-0 place-items-center rounded-full bg-emerald-500 text-white shadow-md">
          <GraduationCap size={34} />
        </div>
        <p className="flex-1 rounded-3xl rounded-tl-md bg-white px-6 py-4 font-display text-[1.45rem] font-semibold leading-snug text-slate-700 shadow-lg ring-1 ring-emerald-100">
          “Teman-teman, dari animasi tadi kita lihat kalau di dunia nyata, kita selalu diatur oleh{" "}
          <b className="rounded-lg bg-rose-100 px-1.5 text-rose-700">BATASAN</b>. Nah, cara matematika menulis batasan
          itulah yang kita pelajari hari ini.”
        </p>
      </Reveal>
    </div>
  );
}
