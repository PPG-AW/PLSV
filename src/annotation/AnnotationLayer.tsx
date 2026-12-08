import { useCallback, useEffect, useRef, useState } from "react";
import type { PointerEvent as RPointerEvent } from "react";
import { drawItem, hitItem } from "./geometry";
import {
  ERASE_SIZES,
  HL_SIZES,
  PEN_SIZES,
  STAGE_H,
  STAGE_W,
  TEXT_SIZES,
  type Item,
  type Pt,
  type Tool,
} from "./types";

interface Props {
  items: Item[];
  tool: Tool;
  color: string;
  sizeIdx: number;
  visible: boolean;
  /** skala stage terhadap layar (untuk ketajaman kanvas) */
  scale: number;
  onAdd: (item: Item) => void;
  onRemove: (ids: string[], pushHistory: boolean) => void;
  /** dipanggil saat pengguna mulai menggambar (mis. untuk menampilkan coretan yang disembunyikan) */
  onUse: () => void;
}

interface TrailPt {
  x: number;
  y: number;
  t: number;
}

let uid = 0;
const newId = () => `a${Date.now().toString(36)}${(uid++).toString(36)}`;
const TRAIL_MS = 650;

export function AnnotationLayer({ items, tool, color, sizeIdx, visible, scale, onAdd, onRemove, onUse }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const cur = useRef<Item | null>(null);
  const hover = useRef<Pt | null>(null);
  const trail = useRef<TrailPt[]>([]);
  const pressed = useRef(false);
  const erasedAny = useRef(false);
  const frame = useRef(0);
  const drawRef = useRef<() => void>(() => {});
  const live = useRef({ items, tool, color, sizeIdx, visible });
  live.current = { items, tool, color, sizeIdx, visible };

  const [editing, setEditing] = useState<{ x: number; y: number; key: number } | null>(null);
  const editRef = useRef(editing);
  editRef.current = editing;
  const inputRef = useRef<HTMLInputElement>(null);
  const keyCounter = useRef(0);

  const schedule = useCallback(() => {
    if (!frame.current) frame.current = requestAnimationFrame(() => drawRef.current());
  }, []);

  const draw = useCallback(() => {
    frame.current = 0;
    const cv = canvasRef.current;
    const ctx = cv?.getContext("2d");
    if (!cv || !ctx) return;
    const { items: its, tool: tl, color: col, sizeIdx: si, visible: vis } = live.current;
    const ratio = cv.width / STAGE_W;
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    ctx.clearRect(0, 0, STAGE_W, STAGE_H);
    if (vis) for (const it of its) drawItem(ctx, it);
    if (cur.current) drawItem(ctx, cur.current);

    const hv = hover.current;
    if (hv) {
      ctx.save();
      if (tl === "eraser") {
        ctx.beginPath();
        ctx.arc(hv[0], hv[1], ERASE_SIZES[si], 0, Math.PI * 2);
        ctx.fillStyle = "rgba(255,255,255,.45)";
        ctx.fill();
        ctx.setLineDash([6, 5]);
        ctx.lineWidth = 2;
        ctx.strokeStyle = "#334155";
        ctx.stroke();
      } else if (tl === "pen" || tl === "highlighter") {
        ctx.beginPath();
        ctx.arc(hv[0], hv[1], (tl === "pen" ? PEN_SIZES[si] : HL_SIZES[si]) / 2, 0, Math.PI * 2);
        ctx.globalAlpha = tl === "pen" ? 0.9 : 0.35;
        ctx.fillStyle = col;
        ctx.fill();
      }
      ctx.restore();
    }

    // laser pointer + jejak
    const now = performance.now();
    trail.current = trail.current.filter((p) => now - p.t < TRAIL_MS);
    if (tl === "laser") {
      ctx.save();
      for (const p of trail.current) {
        const a = 1 - (now - p.t) / TRAIL_MS;
        ctx.beginPath();
        ctx.arc(p.x, p.y, 4 + 9 * a, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(244,63,94,${a * 0.5})`;
        ctx.fill();
      }
      if (hv) {
        ctx.beginPath();
        ctx.arc(hv[0], hv[1], 24, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(244,63,94,.22)";
        ctx.fill();
        ctx.beginPath();
        ctx.arc(hv[0], hv[1], 10, 0, Math.PI * 2);
        ctx.fillStyle = "#f43f5e";
        ctx.fill();
        ctx.beginPath();
        ctx.arc(hv[0], hv[1], 3.5, 0, Math.PI * 2);
        ctx.fillStyle = "#fff";
        ctx.fill();
      }
      ctx.restore();
    }
    if (trail.current.length) schedule();
  }, [schedule]);

  useEffect(() => {
    drawRef.current = draw;
  }, [draw]);

  /* ukuran kanvas mengikuti skala layar agar tajam */
  const ratio = Math.round(Math.min(3, Math.max(1, scale * (window.devicePixelRatio || 1))) * 100) / 100;
  useEffect(() => {
    const cv = canvasRef.current;
    if (!cv) return;
    cv.width = Math.round(STAGE_W * ratio);
    cv.height = Math.round(STAGE_H * ratio);
    schedule();
  }, [ratio, schedule]);

  useEffect(() => {
    schedule();
  }, [items, tool, color, sizeIdx, visible, schedule]);

  /* ganti alat: bereskan keadaan sementara */
  const commitText = useCallback(
    (key: number) => {
      const e = editRef.current;
      if (!e || e.key !== key) return;
      const val = inputRef.current?.value.trim() ?? "";
      editRef.current = null;
      setEditing(null);
      if (val) {
        onAdd({
          id: newId(),
          type: "text",
          color: live.current.color,
          size: TEXT_SIZES[live.current.sizeIdx],
          x: e.x,
          y: e.y,
          text: val,
        });
      }
    },
    [onAdd],
  );

  useEffect(() => {
    hover.current = null;
    trail.current = [];
    cur.current = null;
    pressed.current = false;
    if (tool !== "text" && editRef.current) commitText(editRef.current.key);
    schedule();
  }, [tool, commitText, schedule]);

  useEffect(() => {
    if (editing) {
      const t = setTimeout(() => inputRef.current?.focus(), 0);
      return () => clearTimeout(t);
    }
  }, [editing]);

  useEffect(() => () => cancelAnimationFrame(frame.current), []);

  const toLocal = (e: RPointerEvent<HTMLCanvasElement>): Pt => {
    const r = e.currentTarget.getBoundingClientRect();
    return [((e.clientX - r.left) * STAGE_W) / r.width, ((e.clientY - r.top) * STAGE_H) / r.height];
  };

  const erase = (x: number, y: number) => {
    const r = ERASE_SIZES[live.current.sizeIdx];
    const ids = live.current.items.filter((it) => hitItem(it, x, y, r)).map((it) => it.id);
    if (ids.length) {
      onRemove(ids, !erasedAny.current);
      erasedAny.current = true;
    }
  };

  const onPointerDown = (e: RPointerEvent<HTMLCanvasElement>) => {
    const { tool: tl, color: col, sizeIdx: si } = live.current;
    if (tl === "cursor") return;
    onUse();
    const [x, y] = toLocal(e);
    if (editRef.current) commitText(editRef.current.key);

    if (tl === "text") {
      keyCounter.current += 1;
      const ed = { x, y, key: keyCounter.current };
      editRef.current = ed;
      setEditing(ed);
      return;
    }

    e.currentTarget.setPointerCapture(e.pointerId);
    pressed.current = true;
    hover.current = [x, y];

    if (tl === "eraser") {
      erasedAny.current = false;
      erase(x, y);
    } else if (tl === "laser") {
      trail.current.push({ x, y, t: performance.now() });
    } else if (tl === "pen" || tl === "highlighter") {
      cur.current = {
        id: newId(),
        type: "stroke",
        color: col,
        size: tl === "pen" ? PEN_SIZES[si] : HL_SIZES[si],
        alpha: tl === "pen" ? 1 : 0.35,
        pts: [[x, y]],
      };
    } else {
      cur.current = { id: newId(), type: "shape", kind: tl, color: col, size: PEN_SIZES[si], x1: x, y1: y, x2: x, y2: y };
    }
    schedule();
  };

  const onPointerMove = (e: RPointerEvent<HTMLCanvasElement>) => {
    if (live.current.tool === "cursor") return;
    let [x, y] = toLocal(e);
    hover.current = [x, y];
    const tl = live.current.tool;
    if (tl === "laser") trail.current.push({ x, y, t: performance.now() });
    if (pressed.current) {
      const c = cur.current;
      if (c?.type === "stroke") {
        c.pts.push([x, y]);
      } else if (c?.type === "shape") {
        if (e.shiftKey) {
          const dx = x - c.x1;
          const dy = y - c.y1;
          if (c.kind === "line" || c.kind === "arrow") {
            if (Math.abs(dx) > Math.abs(dy) * 2) y = c.y1;
            else if (Math.abs(dy) > Math.abs(dx) * 2) x = c.x1;
          } else {
            const m = Math.max(Math.abs(dx), Math.abs(dy));
            x = c.x1 + Math.sign(dx || 1) * m;
            y = c.y1 + Math.sign(dy || 1) * m;
          }
        }
        c.x2 = x;
        c.y2 = y;
      } else if (tl === "eraser") {
        erase(x, y);
      }
    }
    schedule();
  };

  const finish = () => {
    pressed.current = false;
    const c = cur.current;
    cur.current = null;
    if (c) {
      if (c.type === "stroke") onAdd({ ...c, pts: [...c.pts] });
      else if (c.type === "shape" && Math.hypot(c.x2 - c.x1, c.y2 - c.y1) > 6) onAdd({ ...c });
    }
    schedule();
  };

  const onPointerLeave = () => {
    if (pressed.current) return;
    hover.current = null;
    schedule();
  };

  const cursorStyle =
    tool === "text" ? "text" : tool === "laser" || tool === "eraser" ? "none" : tool === "cursor" ? "default" : "crosshair";

  const fontSize = TEXT_SIZES[sizeIdx];

  return (
    <div className="pointer-events-none absolute left-0 top-0" style={{ width: STAGE_W, height: STAGE_H }}>
      <canvas
        ref={canvasRef}
        aria-label="Lapisan anotasi"
        style={{
          width: STAGE_W,
          height: STAGE_H,
          pointerEvents: tool === "cursor" ? "none" : "auto",
          touchAction: "none",
          cursor: cursorStyle,
        }}
        onMouseDown={(e) => e.preventDefault()}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={finish}
        onPointerCancel={finish}
        onPointerLeave={onPointerLeave}
      />
      {editing && (
        <input
          key={editing.key}
          ref={inputRef}
          autoFocus
          placeholder="ketik…"
          className="pointer-events-auto absolute rounded-lg border-2 border-dashed bg-white/80 px-2 font-display font-extrabold outline-none placeholder:text-slate-300"
          style={{
            left: editing.x - 10,
            top: editing.y - 6,
            fontSize,
            lineHeight: 1.25,
            color,
            borderColor: color,
            width: 260,
          }}
          onInput={(e) => {
            const v = e.currentTarget.value;
            e.currentTarget.style.width = `${Math.max(260, v.length * fontSize * 0.6 + 40)}px`;
          }}
          onKeyDown={(e) => {
            e.stopPropagation();
            if (e.key === "Enter") commitText(editing.key);
            if (e.key === "Escape") {
              editRef.current = null;
              setEditing(null);
            }
          }}
          onBlur={() => commitText(editing.key)}
        />
      )}
    </div>
  );
}
