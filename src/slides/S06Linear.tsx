import { CircleCheck, CircleX, Superscript, TriangleAlert } from "lucide-react";
import { ConceptTabs } from "../components/ConceptTabs";
import { M } from "../components/M";
import { Reveal } from "../deck/Reveal";
import { cn } from "../utils/cn";
import type { SlideProps } from "../deck/types";

function Row({ expr, chip, bad }: { expr: string; chip: string; bad?: boolean }) {
  return (
    <div className="flex items-center justify-between gap-3 rounded-2xl bg-white px-5 py-2 shadow-md">
      <span className="text-[2.1rem] leading-none text-slate-800">
        <M pow={bad ? "bad" : undefined}>{expr}</M>
      </span>
      <span
        className={cn(
          "whitespace-nowrap rounded-full px-3.5 py-1 font-display text-base font-bold",
          bad ? "bg-rose-100 text-rose-700" : "bg-emerald-100 text-emerald-700",
        )}
      >
        {chip}
      </span>
    </div>
  );
}

const POWERS = [
  { m: "x^1", note: "pangkat 1", sub: "Dituliskan cukup x", tone: "border-emerald-400 bg-emerald-50 text-emerald-700", tag: "LINEAR", tagCls: "bg-emerald-500" },
  { m: "x^2", note: "pangkat 2", sub: "kuadrat", tone: "border-rose-300 bg-rose-50 text-rose-700", tag: "bukan linear", tagCls: "bg-rose-500" },
  { m: "x^3", note: "pangkat 3", sub: "kubik", tone: "border-rose-300 bg-rose-50 text-rose-700", tag: "bukan linear", tagCls: "bg-rose-500" },
];

export function S06Linear({ goTo, step }: SlideProps) {
  return (
    <div className="flex h-full flex-col gap-2.5">
      <ConceptTabs active={2} goTo={goTo} />

      {/* 0 · penjelasan */}
      <div className="flex items-start gap-4 rounded-[1.75rem] bg-white p-4 shadow-lg ring-1 ring-pink-100">
        <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-pink-500 text-white">
          <Superscript size={30} />
        </span>
        <div>
          <h2 className="font-display text-[1.75rem] font-extrabold leading-tight text-slate-900">
            Apa arti <span className="text-pink-600">“linear”</span>?
          </h2>
          <p className="mt-0.5 text-[1.1rem] font-semibold leading-snug text-slate-600">
            <b className="text-pink-600">Linear</b> artinya huruf variabelnya hanya <b>berpangkat 1</b> (pangkat tertinggi =
            1). Pangkat 1 biasanya <b>tidak ditulis</b>, jadi <M>x</M> sama dengan <M>x^1</M>. Begitu ada pangkat{" "}
            <b>2</b> (kuadrat), <b>3</b> (kubik), atau lebih, pertidaksamaannya sudah <b>bukan linear</b>. Jadi yang
            diperiksa hanyalah <b>pangkat</b> pada hurufnya.
          </p>
        </div>
      </div>

      {/* 1 · perhatikan pangkat */}
      <Reveal show={step >= 1}>
        <div className="grid grid-cols-3 gap-4">
          {POWERS.map((p) => (
            <div key={p.m} className={cn("flex items-center gap-4 rounded-2xl border-4 px-4 py-1.5", p.tone)}>
              <span className="text-[2.6rem] leading-none text-slate-800">
                <M pow={p.m === "x^1" ? "ok" : "bad"}>{p.m}</M>
              </span>
              <div className="leading-tight">
                <p className="font-display text-xl font-extrabold">{p.note}</p>
                <p className="text-sm font-semibold text-slate-500">{p.sub}</p>
                <span className={cn("mt-1 inline-block rounded-full px-2.5 py-0.5 text-xs font-extrabold uppercase text-white", p.tagCls)}>
                  {p.tag}
                </span>
              </div>
            </div>
          ))}
        </div>
      </Reveal>

      <div className="grid min-h-0 flex-1 grid-cols-2 gap-5">
        {/* hijau */}
        <Reveal show={step >= 2} className="h-full">
          <div className="flex h-full flex-col rounded-[1.75rem] border-[6px] border-emerald-400 bg-emerald-50 p-3.5">
            <span className="flex w-fit items-center gap-2 rounded-full bg-emerald-500 px-5 py-1.5 font-display text-2xl font-extrabold text-white">
              <CircleCheck size={26} /> Linear
            </span>
            <div className="mt-2.5 space-y-2">
              <Row expr="x + 4 > 10" chip="pangkat 1" />
              <Row expr="3x − 2 ≤ 7" chip="pangkat 1" />
              <Row expr="2a + 5 ≥ 11" chip="pangkat 1" />
            </div>
          </div>
        </Reveal>

        {/* merah */}
        <Reveal show={step >= 3} className="h-full">
          <div className="flex h-full flex-col rounded-[1.75rem] border-[6px] border-rose-400 bg-rose-50 p-3.5">
            <span className="flex w-fit items-center gap-2 rounded-full bg-rose-500 px-5 py-1.5 font-display text-2xl font-extrabold text-white">
              <CircleX size={26} /> Bukan Linear
            </span>
            <div className="mt-2.5 space-y-2">
              <Row expr="x^2 + 4 > 10" chip="pangkat 2" bad />
              <Row expr="x^3 ≥ 8" chip="pangkat 3" bad />
              <Row expr="2x^2 − 3 < 5" chip="pangkat 2" bad />
            </div>
          </div>
        </Reveal>
      </div>

      {/* 4 · awas */}
      <Reveal show={step >= 4}>
        <div className="flex items-center gap-4 rounded-3xl bg-pink-500 px-6 py-2.5 text-white shadow-xl shadow-pink-200">
          <TriangleAlert size={34} className="shrink-0 text-yellow-100" />
          <p className="font-display text-[1.3rem] font-semibold leading-snug">
            <b>Awas:</b> kalau ada beberapa suku, lihat pangkat yang <b>tertinggi</b>. Contoh{" "}
            <span className="rounded-lg bg-white/25 px-2">
              <M>{"x^2 + 3x − 2 > 0"}</M>
            </span>{" "}
            → pangkat tertingginya 2, jadi <b>bukan</b> linear.
          </p>
        </div>
      </Reveal>
    </div>
  );
}
