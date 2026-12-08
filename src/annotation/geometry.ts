import type { Item } from "./types";

/** Menggambar satu item anotasi ke kanvas (koordinat logis 1280×720). */
export function drawItem(ctx: CanvasRenderingContext2D, it: Item) {
  ctx.save();
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  if (it.type === "stroke") {
    ctx.globalAlpha = it.alpha;
    ctx.strokeStyle = it.color;
    ctx.lineWidth = it.size;
    const p = it.pts;
    ctx.beginPath();
    ctx.moveTo(p[0][0], p[0][1]);
    if (p.length === 1) {
      ctx.lineTo(p[0][0] + 0.01, p[0][1]);
    } else {
      for (let i = 1; i < p.length - 1; i++) {
        const mx = (p[i][0] + p[i + 1][0]) / 2;
        const my = (p[i][1] + p[i + 1][1]) / 2;
        ctx.quadraticCurveTo(p[i][0], p[i][1], mx, my);
      }
      const last = p[p.length - 1];
      ctx.lineTo(last[0], last[1]);
    }
    ctx.stroke();
  } else if (it.type === "shape") {
    ctx.strokeStyle = it.color;
    ctx.fillStyle = it.color;
    ctx.lineWidth = it.size;
    const { x1, y1, x2, y2 } = it;
    if (it.kind === "line" || it.kind === "arrow") {
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();
      if (it.kind === "arrow") {
        const ang = Math.atan2(y2 - y1, x2 - x1);
        const head = Math.max(18, it.size * 3.6);
        ctx.beginPath();
        ctx.moveTo(x2, y2);
        ctx.lineTo(x2 - head * Math.cos(ang - Math.PI / 6), y2 - head * Math.sin(ang - Math.PI / 6));
        ctx.moveTo(x2, y2);
        ctx.lineTo(x2 - head * Math.cos(ang + Math.PI / 6), y2 - head * Math.sin(ang + Math.PI / 6));
        ctx.stroke();
      }
    } else if (it.kind === "rect") {
      ctx.beginPath();
      ctx.roundRect(Math.min(x1, x2), Math.min(y1, y2), Math.abs(x2 - x1), Math.abs(y2 - y1), 6);
      ctx.stroke();
    } else {
      ctx.beginPath();
      ctx.ellipse((x1 + x2) / 2, (y1 + y2) / 2, Math.abs(x2 - x1) / 2, Math.abs(y2 - y1) / 2, 0, 0, Math.PI * 2);
      ctx.stroke();
    }
  } else {
    ctx.font = `800 ${it.size}px "Baloo 2", "Nunito", sans-serif`;
    ctx.textBaseline = "top";
    ctx.lineWidth = Math.max(5, it.size * 0.16);
    ctx.strokeStyle = "rgba(255,255,255,.9)";
    ctx.strokeText(it.text, it.x, it.y);
    ctx.fillStyle = it.color;
    ctx.fillText(it.text, it.x, it.y);
  }
  ctx.restore();
}

function distSeg(px: number, py: number, x1: number, y1: number, x2: number, y2: number) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len2 = dx * dx + dy * dy;
  let t = len2 === 0 ? 0 : ((px - x1) * dx + (py - y1) * dy) / len2;
  t = Math.max(0, Math.min(1, t));
  return Math.hypot(px - (x1 + t * dx), py - (y1 + t * dy));
}

/** Apakah titik (x,y) menyentuh item dalam radius r? Dipakai penghapus. */
export function hitItem(it: Item, x: number, y: number, r: number): boolean {
  if (it.type === "stroke") {
    const tol = r + it.size / 2;
    const p = it.pts;
    if (p.length === 1) return Math.hypot(x - p[0][0], y - p[0][1]) <= tol;
    for (let i = 0; i < p.length - 1; i++) {
      if (distSeg(x, y, p[i][0], p[i][1], p[i + 1][0], p[i + 1][1]) <= tol) return true;
    }
    return false;
  }
  if (it.type === "shape") {
    const tol = r + it.size / 2;
    const { x1, y1, x2, y2 } = it;
    if (it.kind === "line" || it.kind === "arrow") return distSeg(x, y, x1, y1, x2, y2) <= tol;
    if (it.kind === "rect") {
      const l = Math.min(x1, x2);
      const rr = Math.max(x1, x2);
      const t = Math.min(y1, y2);
      const b = Math.max(y1, y2);
      return (
        distSeg(x, y, l, t, rr, t) <= tol ||
        distSeg(x, y, rr, t, rr, b) <= tol ||
        distSeg(x, y, rr, b, l, b) <= tol ||
        distSeg(x, y, l, b, l, t) <= tol
      );
    }
    const cx = (x1 + x2) / 2;
    const cy = (y1 + y2) / 2;
    const rx = Math.max(Math.abs(x2 - x1) / 2, 1);
    const ry = Math.max(Math.abs(y2 - y1) / 2, 1);
    const v = Math.sqrt(((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2);
    return Math.abs(v - 1) * Math.min(rx, ry) <= tol;
  }
  const w = it.text.length * it.size * 0.58;
  const h = it.size * 1.3;
  return x >= it.x - r && x <= it.x + w + r && y >= it.y - r && y <= it.y + h + r;
}
