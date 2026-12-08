import { useCallback, useEffect, useRef, useState } from "react";
import type { MouseEvent as RMouseEvent } from "react";
import { ChevronUp, EyeOff } from "lucide-react";
import { AnnotationLayer } from "./annotation/AnnotationLayer";
import { COLORS, STAGE_H, STAGE_W, TOOL_KEYS, type Tool } from "./annotation/types";
import { useAnnotations } from "./annotation/useAnnotations";
import { AnnotationPalette } from "./deck/AnnotationPalette";
import { ControlBar } from "./deck/ControlBar";
import { Help, Overview } from "./deck/Overlays";
import { SlideShell } from "./deck/SlideShell";
import { SLIDES } from "./deck/slides";
import { setMuted as setSoundMuted } from "./lib/sound";
import { cn } from "./utils/cn";

const clamp = (n: number) => Math.max(0, Math.min(SLIDES.length - 1, n));

function indexFromHash(): number {
  const m = window.location.hash.match(/(\d+)/);
  return m ? clamp(parseInt(m[1], 10) - 1) : 0;
}

export default function App() {
  /* ---------- navigasi: slide + tahap ---------- */
  const [index, setIndex] = useState(indexFromHash);
  const [step, setStep] = useState(0);
  const [dir, setDir] = useState<"next" | "prev">("next");
  const indexRef = useRef(index);
  const stepRef = useRef(step);
  indexRef.current = index;
  stepRef.current = step;

  const goTo = useCallback((i: number) => {
    const n = clamp(i);
    if (n === indexRef.current) return;
    const back = n < indexRef.current;
    setDir(back ? "prev" : "next");
    setIndex(n);
    // mundur: tampilkan slide lengkap; maju: mulai dari tahap awal
    setStep(back ? SLIDES[n].steps : 0);
  }, []);

  const next = useCallback(() => {
    const max = SLIDES[indexRef.current].steps;
    if (stepRef.current < max) setStep(stepRef.current + 1);
    else goTo(indexRef.current + 1);
  }, [goTo]);

  const prev = useCallback(() => {
    if (stepRef.current > 0) setStep(stepRef.current - 1);
    else goTo(indexRef.current - 1);
  }, [goTo]);

  useEffect(() => {
    window.history.replaceState(null, "", `#/${index + 1}`);
  }, [index]);

  useEffect(() => {
    const onHash = () => goTo(indexFromHash());
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, [goTo]);

  /* ---------- ukuran stage (selalu memenuhi layar) ---------- */
  const rootRef = useRef<HTMLDivElement>(null);
  const [area, setArea] = useState({ w: 1280, h: 720 });
  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setArea({ w: el.clientWidth, h: el.clientHeight }));
    ro.observe(el);
    setArea({ w: el.clientWidth, h: el.clientHeight });
    return () => ro.disconnect();
  }, []);
  const scale = Math.max(0.1, Math.min(area.w / STAGE_W, area.h / STAGE_H));
  const offX = (area.w - STAGE_W * scale) / 2;
  const offY = (area.h - STAGE_H * scale) / 2;

  /* ---------- anotasi ---------- */
  const ann = useAnnotations();
  const [annotOpen, setAnnotOpen] = useState(false);
  const [tool, setTool] = useState<Tool>("cursor");
  const [color, setColor] = useState(COLORS[0].hex);
  const [sizeIdx, setSizeIdx] = useState(1);
  const [showInk, setShowInk] = useState(true);

  const slide = SLIDES[index];
  const cur = ann.get(slide.id);

  const openAnnot = useCallback((t?: Tool) => {
    setAnnotOpen(true);
    setTool((old) => t ?? (old === "cursor" ? "pen" : old));
  }, []);
  const closeAnnot = useCallback(() => {
    setAnnotOpen(false);
    setTool("cursor");
  }, []);
  const toggleAnnot = useCallback(() => {
    if (annotOpen) closeAnnot();
    else openAnnot();
  }, [annotOpen, closeAnnot, openAnnot]);
  const chooseTool = useCallback((t: Tool) => {
    setTool(t);
    if (t !== "cursor") setShowInk(true);
  }, []);

  /* ---------- panel & pengaturan ---------- */
  const [barOpen, setBarOpen] = useState(false);
  const [overview, setOverview] = useState(false);
  const [help, setHelp] = useState(false);
  const [muted, setMutedState] = useState(false);
  const [fullscreen, setFullscreen] = useState(false);

  const toggleMuted = useCallback(() => {
    setMutedState((m) => {
      setSoundMuted(!m);
      return !m;
    });
  }, []);

  const toggleFullscreen = useCallback(() => {
    if (document.fullscreenElement) void document.exitFullscreen();
    else void document.documentElement.requestFullscreen?.().catch(() => {});
  }, []);
  useEffect(() => {
    const on = () => setFullscreen(!!document.fullscreenElement);
    document.addEventListener("fullscreenchange", on);
    return () => document.removeEventListener("fullscreenchange", on);
  }, []);

  /* ---------- timer ---------- */
  const [elapsed, setElapsed] = useState(0);
  const [running, setRunning] = useState(false);
  useEffect(() => {
    if (!running) return;
    const iv = setInterval(() => setElapsed((e) => e + 1), 1000);
    return () => clearInterval(iv);
  }, [running]);

  /* ---------- keyboard ---------- */
  const keyRef = useRef<(e: KeyboardEvent) => void>(() => {});
  keyRef.current = (e: KeyboardEvent) => {
    const t = e.target as HTMLElement | null;
    if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.isContentEditable)) return;
    const k = e.key.toLowerCase();

    if ((e.ctrlKey || e.metaKey) && k === "z") {
      e.preventDefault();
      if (e.shiftKey) ann.redo(slide.id);
      else ann.undo(slide.id);
      return;
    }
    if ((e.ctrlKey || e.metaKey) && k === "y") {
      e.preventDefault();
      ann.redo(slide.id);
      return;
    }
    if (e.ctrlKey || e.metaKey || e.altKey) return;

    if (k === "arrowright" || k === "pagedown" || (k === " " && t?.tagName !== "BUTTON")) {
      e.preventDefault();
      next();
    } else if (k === "arrowleft" || k === "pageup") {
      e.preventDefault();
      prev();
    } else if (k === "arrowup") {
      e.preventDefault();
      setBarOpen(true);
    } else if (k === "arrowdown") {
      e.preventDefault();
      setBarOpen(false);
    } else if (k === "home") goTo(0);
    else if (k === "end") goTo(SLIDES.length - 1);
    else if (k === "escape") {
      if (overview || help) {
        setOverview(false);
        setHelp(false);
      } else if (tool !== "cursor") setTool("cursor");
      else if (barOpen) setBarOpen(false);
    } else if (k === "a") toggleAnnot();
    else if (k === "f") toggleFullscreen();
    else if (k === "s") setOverview((v) => !v);
    else if (k === "m") toggleMuted();
    else if (k === "?" || (k === "/" && e.shiftKey)) setHelp((v) => !v);
    else if (k === "i") setShowInk((v) => !v);
    else if (k === "x") ann.clear(slide.id);
    else if (k === "+" || k === "=") setSizeIdx((s) => Math.min(2, s + 1));
    else if (k === "-" || k === "_") setSizeIdx((s) => Math.max(0, s - 1));
    else if (/^[1-6]$/.test(k)) setColor(COLORS[parseInt(k, 10) - 1].hex);
    else if (TOOL_KEYS[k]) {
      const nt = TOOL_KEYS[k];
      if (nt === "cursor") setTool("cursor");
      else {
        openAnnot(nt);
        setShowInk(true);
      }
    }
  };
  useEffect(() => {
    const h = (e: KeyboardEvent) => keyRef.current(e);
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, []);

  /* ---------- klik layar = tahap berikutnya ---------- */
  const onStageClick = (e: RMouseEvent<HTMLDivElement>) => {
    if (tool !== "cursor" || overview || help) return;
    const el = e.target as HTMLElement;
    if (el.closest("button, a, input, textarea, select, label, [data-noadvance]")) return;
    if (window.getSelection()?.toString()) return;
    next();
  };
  const onStageClickCapture = (e: RMouseEvent<HTMLDivElement>) => {
    // lepas fokus tombol agar Spasi/Enter tidak menekan tombol yang sama lagi
    if ((e.target as HTMLElement).closest("button")) setTimeout(() => (document.activeElement as HTMLElement | null)?.blur?.(), 0);
  };

  const portrait = area.w < area.h;

  return (
    <div ref={rootRef} className={cn("fixed inset-0 overflow-hidden", slide.bg)}>
      {/* stage */}
      <div className="absolute inset-0" onClick={onStageClick} onClickCapture={onStageClickCapture}>
        <div
          className="absolute left-0 top-0 origin-top-left"
          style={{ width: STAGE_W, height: STAGE_H, transform: `translate(${offX}px, ${offY}px) scale(${scale})` }}
        >
          <div
            key={`slide-${slide.id}`}
            className={cn("h-full w-full", dir === "next" ? "animate-slide-next" : "animate-slide-prev")}
          >
            <SlideShell>
              <slide.Component index={index} step={step} goTo={goTo} next={next} />
            </SlideShell>
          </div>

          <AnnotationLayer
            key={`ink-${slide.id}`}
            items={cur.items}
            tool={tool}
            color={color}
            sizeIdx={sizeIdx}
            visible={showInk}
            scale={scale}
            onAdd={(item) => ann.add(slide.id, item)}
            onRemove={(ids, push) => ann.remove(slide.id, ids, push)}
            onUse={() => setShowInk(true)}
          />
        </div>
      </div>

      {portrait && (
        <p className="pointer-events-none absolute inset-x-4 top-3 rounded-xl bg-slate-900/80 px-3 py-2 text-center text-xs font-bold text-white">
          Putar layar ke mode landscape untuk tampilan terbaik
        </p>
      )}

      {/* indikator tahap (kecil, tidak mengganggu) */}
      {slide.steps > 0 && (
        <div
          className={cn(
            "pointer-events-none absolute left-1/2 z-30 flex -translate-x-1/2 gap-1.5 transition-all",
            barOpen ? "bottom-[70px]" : "bottom-3",
          )}
          aria-hidden
        >
          {Array.from({ length: slide.steps + 1 }, (_, i) => (
            <span
              key={i}
              className={cn(
                "h-1.5 rounded-full transition-all duration-300",
                i <= step ? "w-4 bg-slate-500/70" : "w-1.5 bg-slate-400/40",
              )}
            />
          ))}
        </div>
      )}

      {/* tombol gulir ke atas: tampilkan bilah kontrol */}
      {!barOpen && (
        <button
          onClick={() => setBarOpen(true)}
          title="Tampilkan kontrol (↑)"
          aria-label="Tampilkan kontrol"
          className="absolute bottom-3 right-3 z-30 grid h-11 w-11 place-items-center rounded-full bg-slate-900/55 text-white opacity-45 shadow-lg backdrop-blur transition-all hover:scale-110 hover:opacity-100"
        >
          <ChevronUp size={26} />
        </button>
      )}

      {/* penanda: coretan sedang disembunyikan */}
      {!showInk && cur.items.length > 0 && (
        <button
          onClick={() => setShowInk(true)}
          title="Tampilkan coretan (I)"
          className={cn(
            "absolute left-3 z-30 flex items-center gap-2 rounded-full bg-slate-900/75 px-4 py-2 font-display text-sm font-bold text-white shadow-lg backdrop-blur transition-all hover:bg-slate-900",
            barOpen ? "bottom-[70px]" : "bottom-3",
          )}
        >
          <EyeOff size={18} /> Coretan disembunyikan · klik untuk menampilkan
        </button>
      )}

      {annotOpen && (
        <AnnotationPalette
          tool={tool}
          setTool={chooseTool}
          color={color}
          setColor={setColor}
          sizeIdx={sizeIdx}
          setSizeIdx={setSizeIdx}
          canUndo={cur.past.length > 0}
          canRedo={cur.future.length > 0}
          hasItems={cur.items.length > 0}
          visible={showInk}
          onUndo={() => ann.undo(slide.id)}
          onRedo={() => ann.redo(slide.id)}
          onClear={() => ann.clear(slide.id)}
          onToggleVisible={() => setShowInk((v) => !v)}
          onClose={closeAnnot}
        />
      )}

      {barOpen && (
        <ControlBar
          slides={SLIDES}
          index={index}
          onGo={goTo}
          onPrev={prev}
          onNext={next}
          annotOpen={annotOpen}
          onToggleAnnot={toggleAnnot}
          inkVisible={showInk}
          onToggleInk={() => setShowInk((v) => !v)}
          muted={muted}
          onToggleMuted={toggleMuted}
          fullscreen={fullscreen}
          onToggleFullscreen={toggleFullscreen}
          onOverview={() => setOverview(true)}
          onHelp={() => setHelp(true)}
          elapsed={elapsed}
          running={running}
          onToggleTimer={() => setRunning((r) => !r)}
          onResetTimer={() => {
            setRunning(false);
            setElapsed(0);
          }}
          onClose={() => setBarOpen(false)}
        />
      )}

      {overview && <Overview slides={SLIDES} index={index} onPick={goTo} onClose={() => setOverview(false)} />}
      {help && <Help onClose={() => setHelp(false)} />}
    </div>
  );
}
