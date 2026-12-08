import { useEffect, useRef, useState } from "react";
import { Building2, Camera, House, Route, Siren, Sun, TreePine, Trees } from "lucide-react";
import { CarSide } from "../../components/art";
import { sfx } from "../../lib/sound";
import { cn } from "../../utils/cn";

export const ROAD_MS = 5600;
const DRIVE_MS = 4600;

/** Adegan 3: rambu kecepatan "Maks 60 km/jam". Hanya efek suara "Tetot!". */
export function SceneRoad({ run }: { run: number }) {
  const [moving, setMoving] = useState(false);
  const [speed, setSpeed] = useState(40);
  const warned = useRef(false);

  useEffect(() => {
    setMoving(false);
    setSpeed(40);
    warned.current = false;
    if (!run) return;
    let iv: ReturnType<typeof setInterval> | undefined;
    const t0 = setTimeout(() => {
      setMoving(true);
      const start = performance.now();
      iv = setInterval(() => {
        const p = Math.min((performance.now() - start) / DRIVE_MS, 1);
        const s = Math.round(40 + 38 * p);
        setSpeed(s);
        if (s > 60 && !warned.current) {
          warned.current = true;
          sfx.tetot();
        }
        if (p >= 1 && iv) clearInterval(iv);
      }, 90);
    }, 200);
    return () => {
      clearTimeout(t0);
      if (iv) clearInterval(iv);
    };
  }, [run]);

  const over = speed > 60;

  return (
    <div className="relative h-full w-full overflow-hidden rounded-[2rem] bg-gradient-to-b from-sky-300 via-sky-100 to-emerald-100">
      <div className="absolute left-6 top-5 z-10 flex items-center gap-2.5 rounded-2xl bg-white/90 px-5 py-2 font-display text-2xl font-extrabold text-emerald-700 shadow">
        <Route size={28} /> Jalan Raya
      </div>

      {/* pemandangan */}
      <Sun className="absolute right-[18%] top-8 text-amber-400" size={84} fill="#FDE68A" />
      <div className="absolute inset-x-0 text-emerald-600 opacity-80" style={{ bottom: 150 }}>
        <TreePine className="absolute left-[8%]" size={92} fill="#86EFAC" />
        <House className="absolute left-[24%] text-slate-500" size={84} fill="#E2E8F0" />
        <Trees className="absolute left-[40%]" size={96} fill="#86EFAC" />
        <Building2 className="absolute left-[56%] text-slate-500" size={104} fill="#E2E8F0" />
        <TreePine className="absolute left-[72%]" size={92} fill="#86EFAC" />
        <Trees className="absolute left-[92%]" size={96} fill="#86EFAC" />
      </div>

      {/* jalan */}
      <div className="absolute inset-x-0 bottom-0 h-[130px] bg-slate-600" />
      <div className="absolute inset-x-0 bottom-[60px] border-t-[6px] border-dashed border-yellow-200" />

      {/* rambu */}
      <div className="absolute z-10 flex flex-col items-center" style={{ left: 880, bottom: 118 }}>
        <div className="grid h-[150px] w-[150px] place-items-center rounded-full border-[14px] border-rose-600 bg-white shadow-2xl">
          <div className="text-center leading-none">
            <p className="font-display text-base font-extrabold tracking-widest text-slate-700">MAKS</p>
            <p className="font-display text-6xl font-extrabold text-slate-900">60</p>
            <p className="font-display text-xs font-bold text-slate-600">km/jam</p>
          </div>
        </div>
        <div className="h-[56px] w-4 bg-slate-400" />
      </div>

      {/* speedometer */}
      <div
        className={cn(
          "absolute left-6 top-[84px] w-[250px] rounded-3xl p-4 text-center shadow-xl transition-colors duration-200",
          over ? "bg-rose-600 text-white" : "bg-slate-900 text-emerald-300",
        )}
      >
        <p className={cn("font-display text-sm font-bold uppercase tracking-widest", over ? "text-rose-100" : "text-slate-400")}>
          Kecepatan mobil
        </p>
        <p className="font-math text-6xl font-bold tabular-nums">
          {speed}
          <span className="ml-1 text-xl">km/jam</span>
        </p>
      </div>

      {/* mobil */}
      <div
        className="absolute"
        style={{
          bottom: 46,
          left: 0,
          width: 190,
          transform: moving ? "translateX(1250px)" : "translateX(-220px)",
          transition: moving ? `transform ${DRIVE_MS}ms linear` : "none",
        }}
      >
        <CarSide className="h-auto w-full" />
      </div>

      {over && (
        <>
          <div className="pointer-events-none absolute inset-0 animate-flash bg-white/60" />
          <div className="absolute left-1/2 top-24 z-20 flex -translate-x-1/2 animate-banner items-center gap-3 whitespace-nowrap rounded-3xl bg-rose-600 px-9 py-3 font-display text-4xl font-extrabold text-white shadow-2xl">
            <Camera size={40} /> Melebihi 60 km/jam! <Siren size={40} />
          </div>
        </>
      )}

      {!moving && speed === 40 && (
        <div className="absolute inset-0 grid place-items-center">
          <p className="rounded-2xl bg-white/80 px-6 py-3 font-display text-2xl font-bold text-slate-500">
            Tekan <b className="text-indigo-600">Putar Cerita</b> untuk memulai
          </p>
        </div>
      )}
    </div>
  );
}
