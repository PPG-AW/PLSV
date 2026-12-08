import { useEffect, useRef, useState } from "react";
import type { PointerEvent as RPointerEvent, ReactNode } from "react";
import {
  Circle,
  Eraser,
  Eye,
  EyeOff,
  GripHorizontal,
  Highlighter,
  Maximize2,
  Minimize2,
  Minus,
  MousePointer2,
  MoveUpRight,
  Pencil,
  Redo2,
  Square,
  Target,
  Trash2,
  Type,
  Undo2,
  X,
} from "lucide-react";
import { COLORS, TOOL_INFO, type Tool } from "../annotation/types";
import { cn } from "../utils/cn";

const TOOLS: { tool: Tool; icon: ReactNode }[] = [
  { tool: "cursor", icon: <MousePointer2 size={21} /> },
  { tool: "laser", icon: <Target size={21} /> },
  { tool: "pen", icon: <Pencil size={21} /> },
  { tool: "highlighter", icon: <Highlighter size={21} /> },
  { tool: "eraser", icon: <Eraser size={21} /> },
  { tool: "text", icon: <Type size={21} /> },
  { tool: "line", icon: <Minus size={21} strokeWidth={3} /> },
  { tool: "arrow", icon: <MoveUpRight size={21} /> },
  { tool: "rect", icon: <Square size={20} /> },
  { tool: "ellipse", icon: <Circle size={20} /> },
];

interface Props {
  tool: Tool;
  setTool: (t: Tool) => void;
  color: string;
  setColor: (c: string) => void;
  sizeIdx: number;
  setSizeIdx: (i: number) => void;
  canUndo: boolean;
  canRedo: boolean;
  hasItems: boolean;
  visible: boolean;
  onUndo: () => void;
  onRedo: () => void;
  onClear: () => void;
  onToggleVisible: () => void;
  onClose: () => void;
}

function ActionBtn({
  label,
  disabled,
  onClick,
  children,
}: {
  label: string;
  disabled?: boolean;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <button
      title={label}
      aria-label={label}
      disabled={disabled}
      onClick={onClick}
      className="grid h-10 w-full place-items-center rounded-xl bg-slate-100 text-slate-700 transition-colors hover:bg-slate-200 disabled:cursor-not-allowed disabled:opacity-35"
    >
      {children}
    </button>
  );
}

function SmallBtn({ label, onClick, children }: { label: string; onClick: () => void; children: ReactNode }) {
  return (
    <button
      onClick={onClick}
      title={label}
      aria-label={label}
      className="grid h-9 w-9 place-items-center rounded-xl text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-800"
    >
      {children}
    </button>
  );
}

const clamp = (n: number, a: number, b: number) => Math.max(a, Math.min(b, n));

/**
 * Panel anotasi mengambang. Tidak mengubah ukuran slide.
 * - bisa digeser lewat bagian atasnya
 * - bisa diciutkan menjadi pil kecil (Minimize), atau ditutup (A)
 * - coretan bisa disembunyikan tanpa menghapusnya (ikon mata / tombol I)
 */
export function AnnotationPalette(p: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState<{ x: number; y: number } | null>(null);
  const [collapsed, setCollapsed] = useState(false);
  const drag = useRef<{ dx: number; dy: number } | null>(null);

  const usesColor = p.tool !== "cursor" && p.tool !== "eraser" && p.tool !== "laser";
  const usesSize = p.tool !== "cursor" && p.tool !== "laser";
  const active = TOOLS.find((t) => t.tool === p.tool) ?? TOOLS[0];

  /* jaga agar panel tetap di dalam layar saat berganti ukuran */
  useEffect(() => {
    const el = ref.current;
    const parent = el?.offsetParent as HTMLElement | null;
    if (!el || !parent) return;
    setPos((old) =>
      old
        ? {
            x: clamp(old.x, 0, parent.clientWidth - el.offsetWidth),
            y: clamp(old.y, 0, parent.clientHeight - el.offsetHeight),
          }
        : old,
    );
  }, [collapsed]);

  const onDown = (e: RPointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    const parent = el?.offsetParent as HTMLElement | null;
    if (!el || !parent) return;
    const r = el.getBoundingClientRect();
    const pr = parent.getBoundingClientRect();
    drag.current = { dx: e.clientX - r.left, dy: e.clientY - r.top };
    setPos({ x: r.left - pr.left, y: r.top - pr.top });
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const onMove = (e: RPointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    const parent = el?.offsetParent as HTMLElement | null;
    if (!drag.current || !el || !parent) return;
    const pr = parent.getBoundingClientRect();
    setPos({
      x: clamp(e.clientX - pr.left - drag.current.dx, 0, pr.width - el.offsetWidth),
      y: clamp(e.clientY - pr.top - drag.current.dy, 0, pr.height - el.offsetHeight),
    });
  };
  const onUp = () => {
    drag.current = null;
  };

  const dragProps = { onPointerDown: onDown, onPointerMove: onMove, onPointerUp: onUp, onPointerCancel: onUp };

  const defaultPos = collapsed
    ? { right: 64, bottom: 12 }
    : { left: 12, top: "50%", transform: "translateY(-50%)" };

  const eyeBtn = (
    <SmallBtn label={p.visible ? "Sembunyikan coretan (I)" : "Tampilkan coretan (I)"} onClick={p.onToggleVisible}>
      {p.visible ? <Eye size={19} /> : <EyeOff size={19} className="text-rose-500" />}
    </SmallBtn>
  );

  return (
    <div
      ref={ref}
      className={cn(
        "absolute z-40 flex bg-white/95 shadow-2xl ring-1 ring-slate-200 backdrop-blur",
        collapsed
          ? "items-center gap-1 rounded-2xl p-1.5"
          : "thin-scroll max-h-[calc(100%-16px)] w-[134px] select-none flex-col gap-2 overflow-y-auto rounded-3xl p-2.5",
      )}
      style={pos ? { left: pos.x, top: pos.y } : defaultPos}
    >
      {collapsed ? (
        <>
          <div
            {...dragProps}
            title="Geser panel"
            className="flex cursor-grab touch-none select-none items-center gap-1.5 rounded-xl bg-indigo-600 px-2.5 py-2 text-white active:cursor-grabbing"
          >
            <GripHorizontal size={16} className="opacity-70" />
            {active.icon}
            <span className="font-display text-xs font-extrabold">{TOOL_INFO[p.tool].key}</span>
          </div>
          {eyeBtn}
          <SmallBtn label="Perbesar panel" onClick={() => setCollapsed(false)}>
            <Maximize2 size={18} />
          </SmallBtn>
          <SmallBtn label="Tutup anotasi (A)" onClick={p.onClose}>
            <X size={18} />
          </SmallBtn>
        </>
      ) : (
        <>
          <div className="flex items-center justify-between">
            <div
              {...dragProps}
              title="Geser panel"
              className="flex flex-1 cursor-grab touch-none items-center gap-1 rounded-lg px-1 py-1 text-slate-500 active:cursor-grabbing"
            >
              <GripHorizontal size={18} />
              <span className="font-display text-sm font-extrabold text-slate-800">Anotasi</span>
            </div>
            <button
              onClick={() => setCollapsed(true)}
              title="Ciutkan panel"
              aria-label="Ciutkan panel"
              className="grid h-7 w-7 place-items-center rounded-full text-slate-400 hover:bg-slate-100 hover:text-slate-700"
            >
              <Minimize2 size={15} />
            </button>
            <button
              onClick={p.onClose}
              title="Tutup anotasi (A)"
              aria-label="Tutup anotasi"
              className="grid h-7 w-7 place-items-center rounded-full text-slate-400 hover:bg-slate-100 hover:text-slate-700"
            >
              <X size={16} />
            </button>
          </div>

          <div className="grid grid-cols-2 gap-1.5">
            {TOOLS.map(({ tool, icon }) => (
              <button
                key={tool}
                onClick={() => p.setTool(tool)}
                title={`${TOOL_INFO[tool].label} — ${TOOL_INFO[tool].key}`}
                aria-label={TOOL_INFO[tool].label}
                aria-pressed={p.tool === tool}
                className={cn(
                  "relative grid h-11 place-items-center rounded-xl transition-all",
                  p.tool === tool
                    ? "bg-indigo-600 text-white shadow-md shadow-indigo-300"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200",
                )}
              >
                {icon}
                <span className="absolute bottom-0.5 right-1.5 font-display text-[10px] font-bold opacity-60">
                  {TOOL_INFO[tool].key}
                </span>
              </button>
            ))}
          </div>

          <div className={cn("grid grid-cols-3 gap-1.5 transition-opacity", !usesColor && "pointer-events-none opacity-30")}>
            {COLORS.map((c, i) => (
              <button
                key={c.hex}
                onClick={() => p.setColor(c.hex)}
                title={`${c.name} — ${i + 1}`}
                aria-label={c.name}
                className={cn(
                  "h-8 rounded-full ring-offset-2 transition-transform hover:scale-110",
                  p.color === c.hex ? "ring-[3px] ring-slate-800" : "ring-0",
                )}
                style={{ background: c.hex }}
              />
            ))}
          </div>

          <div className={cn("grid grid-cols-3 gap-1.5 transition-opacity", !usesSize && "pointer-events-none opacity-30")}>
            {[7, 12, 18].map((d, i) => (
              <button
                key={d}
                onClick={() => p.setSizeIdx(i)}
                title={["Tipis", "Sedang", "Tebal"][i] + " (− / +)"}
                aria-label={["Tipis", "Sedang", "Tebal"][i]}
                className={cn(
                  "grid h-9 place-items-center rounded-xl transition-colors",
                  p.sizeIdx === i ? "bg-slate-800" : "bg-slate-100 hover:bg-slate-200",
                )}
              >
                <span className={cn("rounded-full", p.sizeIdx === i ? "bg-white" : "bg-slate-600")} style={{ width: d, height: d }} />
              </button>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-1.5">
            <ActionBtn label="Urungkan (Ctrl+Z)" disabled={!p.canUndo} onClick={p.onUndo}>
              <Undo2 size={20} />
            </ActionBtn>
            <ActionBtn label="Ulangi (Ctrl+Y)" disabled={!p.canRedo} onClick={p.onRedo}>
              <Redo2 size={20} />
            </ActionBtn>
            <ActionBtn label={p.visible ? "Sembunyikan coretan (I)" : "Tampilkan coretan (I)"} onClick={p.onToggleVisible}>
              {p.visible ? <Eye size={20} /> : <EyeOff size={20} className="text-rose-500" />}
            </ActionBtn>
            <ActionBtn label="Hapus semua coretan di slide ini (X)" disabled={!p.hasItems} onClick={p.onClear}>
              <Trash2 size={20} className="text-rose-600" />
            </ActionBtn>
          </div>

          <p className="px-0.5 text-center text-[10.5px] font-semibold leading-tight text-slate-400">
            <b>V</b> / <b>Esc</b> kursor
            <br />
            <b>I</b> sembunyikan coretan
            <br />
            <b>A</b> tutup panel
          </p>
        </>
      )}
    </div>
  );
}
