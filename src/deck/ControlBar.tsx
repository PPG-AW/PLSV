import type { ReactNode } from "react";
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  CircleHelp,
  EyeOff,
  Eye,
  LayoutGrid,
  Maximize,
  Minimize,
  Pause,
  PenLine,
  Play,
  RotateCcw,
  Volume2,
  VolumeX,
} from "lucide-react";
import { cn } from "../utils/cn";
import type { SlideMeta } from "./types";

interface Props {
  slides: SlideMeta[];
  index: number;
  onGo: (i: number) => void;
  onPrev: () => void;
  onNext: () => void;
  annotOpen: boolean;
  onToggleAnnot: () => void;
  inkVisible: boolean;
  onToggleInk: () => void;
  muted: boolean;
  onToggleMuted: () => void;
  fullscreen: boolean;
  onToggleFullscreen: () => void;
  onOverview: () => void;
  onHelp: () => void;
  elapsed: number;
  running: boolean;
  onToggleTimer: () => void;
  onResetTimer: () => void;
  onClose: () => void;
}

const mmss = (s: number) => `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;

function IconBtn({
  label,
  onClick,
  active,
  disabled,
  children,
}: {
  label: string;
  onClick: () => void;
  active?: boolean;
  disabled?: boolean;
  children: ReactNode;
}) {
  return (
    <button
      title={label}
      aria-label={label}
      onClick={onClick}
      disabled={disabled}
      className={cn(
        "grid h-10 w-10 shrink-0 place-items-center rounded-xl transition-colors disabled:cursor-not-allowed disabled:opacity-30",
        active ? "bg-indigo-500 text-white" : "text-slate-300 hover:bg-white/10 hover:text-white",
      )}
    >
      {children}
    </button>
  );
}

/** Bilah kontrol: tersembunyi secara default, muncul saat tombol gulir-ke-atas ditekan. */
export function ControlBar(p: Props) {
  return (
    <div className="absolute inset-x-0 bottom-0 z-40 flex h-14 animate-rise items-center justify-center gap-1 bg-slate-900/95 px-3 text-slate-100 shadow-[0_-8px_24px_rgba(15,23,42,.3)] backdrop-blur">
      <IconBtn label="Mundur (←)" onClick={p.onPrev}>
        <ChevronLeft size={24} />
      </IconBtn>
      <div className="flex items-center gap-0.5 px-1">
        {p.slides.map((s, i) => (
          <button
            key={s.id}
            onClick={() => p.onGo(i)}
            title={`${i + 1}. ${s.title}`}
            aria-label={`Slide ${i + 1}: ${s.title}`}
            className="group grid h-6 place-items-center px-0.5"
          >
            <span
              className={cn(
                "block rounded-full transition-all",
                i === p.index ? "h-3 w-6 bg-indigo-400" : "h-2.5 w-2.5 bg-slate-600 group-hover:bg-slate-400",
                i < p.index && "bg-slate-400",
              )}
            />
          </button>
        ))}
      </div>
      <IconBtn label="Maju (→)" onClick={p.onNext}>
        <ChevronRight size={24} />
      </IconBtn>
      <span className="w-14 text-center font-display text-sm font-bold tabular-nums text-slate-300">
        {p.index + 1} / {p.slides.length}
      </span>

      <span className="mx-1.5 h-6 w-px bg-white/15" />

      <IconBtn label="Alat anotasi (A)" onClick={p.onToggleAnnot} active={p.annotOpen}>
        <PenLine size={20} />
      </IconBtn>
      <IconBtn label={p.inkVisible ? "Sembunyikan coretan (I)" : "Tampilkan coretan (I)"} onClick={p.onToggleInk}>
        {p.inkVisible ? <Eye size={20} /> : <EyeOff size={20} className="text-rose-400" />}
      </IconBtn>

      <div className="mx-1 flex items-center rounded-xl bg-white/10 pl-1">
        <button
          onClick={p.onToggleTimer}
          title={p.running ? "Jeda timer" : "Mulai timer"}
          aria-label="Timer"
          className="grid h-10 w-9 place-items-center text-slate-200 hover:text-white"
        >
          {p.running ? <Pause size={17} /> : <Play size={17} />}
        </button>
        <span className="font-display text-base font-bold tabular-nums text-white">{mmss(p.elapsed)}</span>
        <button
          onClick={p.onResetTimer}
          title="Reset timer"
          aria-label="Reset timer"
          className="grid h-10 w-9 place-items-center text-slate-400 hover:text-white"
        >
          <RotateCcw size={15} />
        </button>
      </div>

      <IconBtn label={p.muted ? "Nyalakan suara adegan (M)" : "Bisukan suara adegan (M)"} onClick={p.onToggleMuted}>
        {p.muted ? <VolumeX size={20} /> : <Volume2 size={20} />}
      </IconBtn>
      <IconBtn label="Daftar slide (S)" onClick={p.onOverview}>
        <LayoutGrid size={20} />
      </IconBtn>
      <IconBtn label="Pintasan keyboard (?)" onClick={p.onHelp}>
        <CircleHelp size={20} />
      </IconBtn>
      <IconBtn label={p.fullscreen ? "Keluar layar penuh (F)" : "Layar penuh (F)"} onClick={p.onToggleFullscreen}>
        {p.fullscreen ? <Minimize size={20} /> : <Maximize size={20} />}
      </IconBtn>

      <span className="mx-1.5 h-6 w-px bg-white/15" />

      <IconBtn label="Sembunyikan bilah (↓)" onClick={p.onClose}>
        <ChevronDown size={24} />
      </IconBtn>
    </div>
  );
}
