import { CircleCheck, CircleX, Lightbulb, Variable } from "lucide-react";
import { ConceptTabs } from "../components/ConceptTabs";
import { M } from "../components/M";
import { Reveal } from "../deck/Reveal";
import { cn } from "../utils/cn";
import type { SlideProps } from "../deck/types";

function Row({ expr, hi, chip, bad }: { expr: string; hi: boolean; chip: string; bad?: boolean }) {
  return (
    <div className="flex items-center justify-between gap-3 rounded-2xl bg-white px-5 py-2 shadow-md">
      <span className="text-[2.1rem] leading-none text-slate-800">
        <M hi={hi}>{expr}</M>
      </span>
      <span
        className={cn(
          "whitespace-nowrap rounded-full px-3.5 py-1 font-display text-base font-bold transition-opacity duration-500",
          hi ? "opacity-100" : "opacity-0",
          bad ? "bg-rose-100 text-rose-700" : "bg-emerald-100 text-emerald-700",
        )}
      >
        {chip}
      </span>
    </div>
  );
}

export function S05Variable({ goTo, step }: SlideProps) {
  return (
    <div className="flex h-full flex-col gap-2.5">
      <ConceptTabs active={1} goTo={goTo} />

      {/* 0 · penjelasan */}
      <div className="flex items-start gap-4 rounded-[1.75rem] bg-white p-4 shadow-lg ring-1 ring-amber-100">
        <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-amber-500 text-white">
          <Variable size={30} />
        </span>
        <div>
          <h2 className="font-display text-[1.75rem] font-extrabold leading-tight text-slate-900">
            Apa arti <span className="text-amber-500">“satu variabel”</span>?
          </h2>
          <p className="mt-0.5 text-[1.1rem] font-semibold leading-snug text-slate-600">
            <b className="text-amber-600">Variabel</b> adalah huruf (misalnya <M>x</M>, <M>y</M>, <M>a</M>, <M>b</M>) yang
            mewakili bilangan yang <b>belum diketahui</b>. <b className="text-amber-600">Satu variabel</b> berarti dalam
            kalimat itu hanya ada <b>satu jenis huruf</b>. Hurufnya boleh muncul berkali-kali, asalkan jenisnya tetap sama.
          </p>
        </div>
      </div>

      <div className="grid min-h-0 flex-1 grid-cols-2 gap-5">
        {/* hijau */}
        <Reveal show={step >= 1} className="h-full">
          <div className="flex h-full flex-col rounded-[1.75rem] border-[6px] border-emerald-400 bg-emerald-50 p-3.5">
            <span className="flex w-fit items-center gap-2 rounded-full bg-emerald-500 px-5 py-1.5 font-display text-2xl font-extrabold text-white">
              <CircleCheck size={26} /> Satu Variabel
            </span>
            <div className="mt-2.5 space-y-2">
              <Row expr="x < 5" hi={step >= 2} chip="1 jenis · x" />
              <Row expr="2a + 3 ≥ 10" hi={step >= 2} chip="1 jenis · a" />
              <Row expr="3x − 2 < x + 8" hi={step >= 2} chip="1 jenis · x (2×)" />
            </div>
          </div>
        </Reveal>

        {/* merah */}
        <Reveal show={step >= 3} className="h-full">
          <div className="flex h-full flex-col rounded-[1.75rem] border-[6px] border-rose-400 bg-rose-50 p-3.5">
            <span className="flex w-fit items-center gap-2 rounded-full bg-rose-500 px-5 py-1.5 font-display text-2xl font-extrabold text-white">
              <CircleX size={26} /> Bukan Satu Variabel
            </span>
            <div className="mt-2.5 space-y-2">
              <Row expr="x + y < 5" hi={step >= 4} chip="2 jenis · x, y" bad />
              <Row expr="2a + b ≥ 10" hi={step >= 4} chip="2 jenis · a, b" bad />
              <Row expr="p + q − r > 9" hi={step >= 4} chip="3 jenis · p, q, r" bad />
            </div>
          </div>
        </Reveal>
      </div>

      {/* 5 · cara cepat */}
      <Reveal show={step >= 5}>
        <div className="flex items-center gap-4 rounded-3xl bg-amber-500 px-6 py-2.5 text-white shadow-xl shadow-amber-200">
          <Lightbulb size={34} className="shrink-0 text-yellow-100" />
          <p className="font-display text-[1.3rem] font-semibold leading-snug">
            <b>Cara cepat mengecek:</b> hitung ada berapa <b>jenis huruf</b>. Satu jenis → <b>satu variabel</b>. Dua jenis
            atau lebih → <b>bukan</b> satu variabel.
          </p>
        </div>
      </Reveal>
    </div>
  );
}
