import { useEffect, useState } from "react";
import type { ReactNode } from "react";
import { CircleCheck, CircleX, PartyPopper } from "lucide-react";
import { BridgeScene } from "../components/BridgeScene";
import { Confetti } from "../components/Confetti";
import { M } from "../components/M";
import { NumberLine } from "../components/NumberLine";
import { Collapse } from "../deck/Collapse";
import type { SlideProps } from "../deck/types";
import { cn } from "../utils/cn";
import { StoryCard } from "./StoryCard";
import { STATEMENTS, useAnswers } from "./quiz";
import { Verdict } from "./Verdict";

/**
 * Alur tahap (klik / →):
 *   0         ketiga pernyataan
 *   1  –  6   pernyataan 1 saja: tanya angka batas → jawab (=) → "tidak lebih dari" (<) → gabung (≤) → kesimpulan
 *   7  – 16   pernyataan 2 saja: MEMODELKAN pelan-pelan (misalkan x → berat peti → berat total → batas),
 *             lalu menyelesaikan (kurangi, bagi), cek 9 peti, kesimpulan
 *   17 – 20   pernyataan 3 saja: gambar A, gambar B, kesimpulan + truk menyeberang
 *   21        rekap semua pernyataan beserta kunci
 */
type Focus = 0 | 1 | 2 | 3 | 4;

function derive(step: number): { focus: Focus; sub: number } {
  if (step === 0) return { focus: 0, sub: 0 };
  if (step <= 6) return { focus: 1, sub: step - 1 };
  if (step <= 16) return { focus: 2, sub: step - 7 };
  if (step <= 20) return { focus: 3, sub: step - 17 };
  return { focus: 4, sub: 0 };
}

/** sub-tahap ketika BENAR/SALAH diumumkan, per pernyataan */
const VERDICT_AT: Record<number, number> = { 1: 5, 2: 9, 3: 3 };

/* ---------- baris pernyataan ---------- */
function ClassChip({ cls, truth, judged }: { cls: boolean; truth: boolean; judged: boolean }) {
  const ok = cls === truth;
  return (
    <span
      className={cn(
        "flex items-center gap-1.5 whitespace-nowrap rounded-full px-3 py-1 font-display text-sm font-bold",
        !judged && "bg-slate-100 text-slate-500",
        judged && ok && "bg-emerald-100 text-emerald-700",
        judged && !ok && "bg-rose-100 text-rose-700",
      )}
    >
      {judged && (ok ? <CircleCheck size={16} /> : <CircleX size={16} />)}
      Kelas: {cls ? "Benar" : "Salah"}
    </span>
  );
}

function StatementRow({ i, focus, sub, cls }: { i: number; focus: Focus; sub: number; cls: boolean | null }) {
  const s = STATEMENTS[i];
  const focused = focus === i + 1;
  const recap = focus === 4;
  const verdictShown = recap || (focused && sub >= VERDICT_AT[focus]);

  return (
    <div
      className={cn(
        "rounded-[1.5rem] bg-white p-4 shadow-lg ring-2 transition-all duration-500",
        verdictShown ? (s.truth ? "ring-emerald-300" : "ring-rose-300") : focused ? "ring-indigo-300" : "ring-slate-200",
      )}
    >
      <div className="flex items-start gap-4">
        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-slate-800 font-display text-xl font-extrabold text-white">
          {i + 1}
        </span>
        <div className="min-w-0 flex-1">
          <p className="font-display text-[1.3rem] font-semibold leading-snug text-slate-700">{s.text}</p>
          {recap && (
            <p className="mt-1.5 font-display text-[1.05rem] font-semibold leading-snug text-slate-500">{s.reason}</p>
          )}
        </div>
        <div className="flex shrink-0 flex-col items-end gap-1.5">
          {verdictShown && (
            <span className="animate-pop">
              <Verdict truth={s.truth} />
            </span>
          )}
          {cls !== null && <ClassChip cls={cls} truth={s.truth} judged={verdictShown} />}
        </div>
      </div>
    </div>
  );
}

/* ---------- potongan umum ---------- */
function Conclusion({ n, truth, show, children }: { n: number; truth: boolean; show: boolean; children: ReactNode }) {
  return (
    <Collapse open={show}>
      <div
        className={cn(
          "rounded-2xl px-5 py-3 font-display text-[1.25rem] font-semibold leading-snug ring-2",
          truth ? "bg-emerald-50 text-emerald-900 ring-emerald-300" : "bg-rose-50 text-rose-900 ring-rose-300",
        )}
      >
        <b className={truth ? "text-emerald-700" : "text-rose-700"}>
          Pernyataan {n} {truth ? "BENAR" : "SALAH"}.
        </b>{" "}
        {children}
      </div>
    </Collapse>
  );
}

function NumBadge({ n }: { n: number }) {
  return (
    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-orange-500 font-display text-lg font-extrabold text-white">
      {n}
    </span>
  );
}

function Pill({ cls, children }: { cls: string; children: ReactNode }) {
  return (
    <span
      className={cn(
        "grid h-16 min-w-[84px] shrink-0 place-items-center rounded-2xl px-4 font-math text-[2.6rem] font-bold leading-none text-white shadow-md",
        cls,
      )}
    >
      {children}
    </span>
  );
}

function Mini({ cls, children }: { cls: string; children: ReactNode }) {
  return (
    <span className={cn("grid h-12 w-12 place-items-center rounded-xl font-math text-3xl font-bold leading-none text-white", cls)}>
      {children}
    </span>
  );
}

/* ---------- pernyataan 1: angka batas boleh? → "=", "tidak lebih dari" → "<", gabung → "≤" ---------- */
function Row({ n, show, pill, children }: { n: number; show: boolean; pill: ReactNode; children: ReactNode }) {
  return (
    <Collapse open={show}>
      <div className="pb-3">
        <div className="flex items-center gap-4 rounded-2xl bg-white p-3.5 shadow ring-1 ring-slate-200">
          <NumBadge n={n} />
          <div className="min-w-0 flex-1 font-display text-[1.2rem] font-semibold leading-snug text-slate-600">{children}</div>
          {pill}
        </div>
      </div>
    </Collapse>
  );
}

function Bahas1({ sub }: { sub: number }) {
  return (
    <div className="flex flex-col">
      <Row n={1} show={sub >= 1} pill={<Pill cls="bg-amber-500">1.000 ?</Pill>}>
        <b className="text-orange-600">Tanya angka batasnya.</b> Soal berkata{" "}
        <b className="rounded-lg bg-rose-100 px-1.5 text-rose-700">“tidak boleh lebih dari 1.000 kg”</b>. Apakah nilai{" "}
        <b>1.000 kg</b> boleh?
      </Row>
      <Row n={2} show={sub >= 2} pill={<Pill cls="bg-emerald-500">=</Pill>}>
        <b className="text-emerald-700">Boleh!</b> Beban pas 1.000 kg jembatan masih kuat → berarti ada tanda{" "}
        <M>=</M> (sama dengan).
      </Row>
      <Row n={3} show={sub >= 3} pill={<Pill cls="bg-sky-500">{"<"}</Pill>}>
        <b className="text-orange-600">Arti “tidak lebih dari”</b> adalah <b>kurang dari</b>, dan tandanya adalah{" "}
        <M>{"<"}</M>.
      </Row>
      <Row
        n={4}
        show={sub >= 4}
        pill={
          <span className="flex shrink-0 items-center gap-1.5 font-math text-3xl font-bold text-slate-400">
            <Mini cls="bg-sky-500">{"<"}</Mini>+<Mini cls="bg-emerald-500">=</Mini>→<Mini cls="bg-amber-500">≤</Mini>
          </span>
        }
      >
        <b className="text-orange-600">Gabungkan.</b> Tanda <M>{"<"}</M> ditambah tanda <M>=</M>, sehingga simbolnya adalah{" "}
        <M className="rounded-lg bg-amber-100 px-2 text-[1.7rem] text-amber-700">≤</M>.
      </Row>
      <Conclusion n={1} truth show={sub >= 5}>
        Simbol yang tepat memang <M>≤</M> (kurang dari atau sama dengan).
      </Conclusion>
    </div>
  );
}

/* ---------- pernyataan 2: MEMODELKAN dulu, baru menyelesaikan ---------- */
function Frame({
  n,
  title,
  show,
  aside,
  children,
}: {
  n: number;
  title: ReactNode;
  show: boolean;
  aside?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <Collapse open={show}>
      <div className="pb-2.5">
        <div className="rounded-2xl bg-white p-3 shadow ring-1 ring-slate-200">
          <div className="flex items-center gap-3">
            <NumBadge n={n} />
            <p className="min-w-0 flex-1 font-display text-[1.15rem] font-semibold leading-snug text-slate-700">{title}</p>
            {aside}
          </div>
          {children && <div className="mt-2">{children}</div>}
        </div>
      </div>
    </Collapse>
  );
}

function Eq({ label, text, cls }: { label: string; text: string; cls: string }) {
  return (
    <div className="flex flex-col items-center gap-1">
      <span className={cn("min-w-[88px] rounded-xl border-4 px-3 py-0.5 text-center text-[2rem] leading-tight", cls)}>
        <M>{text}</M>
      </span>
      <span className="font-display text-sm font-bold text-slate-500">{label}</span>
    </div>
  );
}

const Op = ({ t }: { t: string }) => <span className="pt-1 font-math text-3xl font-bold text-slate-400">{t}</span>;

function PatternCell({ title, expr, accent, show = true }: { title: string; expr: string; accent?: boolean; show?: boolean }) {
  return (
    <div
      className={cn(
        "rounded-xl px-2 py-1.5 text-center ring-2 transition-all duration-500",
        accent ? "bg-amber-100 ring-amber-400" : "bg-slate-50 ring-slate-200",
        show ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0",
      )}
    >
      <p className="font-display text-sm font-bold text-slate-500">{title}</p>
      <p className={cn("text-[1.2rem] leading-tight", accent ? "text-amber-800" : "text-slate-800")}>
        <M>{expr}</M>
      </p>
    </div>
  );
}

function CalcRow({ expr, note, strong }: { expr: string; note: string; strong?: boolean }) {
  return (
    <div className="flex items-center gap-3 pb-2">
      <span
        className={cn(
          "w-[230px] shrink-0 whitespace-nowrap rounded-xl px-3 py-1 text-[1.7rem] leading-tight",
          strong ? "bg-emerald-500 text-white" : "bg-slate-100 text-slate-800",
        )}
      >
        <M>{expr}</M>
      </span>
      <span className="font-display text-[1.05rem] font-semibold leading-tight text-slate-500">{note}</span>
    </div>
  );
}

function Bahas2({ sub }: { sub: number }) {
  return (
    <div className="flex flex-col">
      {/* ===== A. MEMODELKAN (langkah 1–4) ===== */}
      <Collapse open={sub >= 1 && sub <= 5}>
        <div className="flex flex-col">
          <Frame
            n={1}
            show={sub >= 1}
            title={
              <>
                <b className="text-orange-600">Misalkan yang ditanyakan.</b> Yang belum diketahui adalah{" "}
                <b>banyak peti buah</b>, kita tulis dengan huruf <M hi>x</M>.
              </>
            }
          />
          <Frame
            n={2}
            show={sub >= 2}
            title={
              <>
                <b className="text-orange-600">Berat semua peti.</b> Satu peti beratnya <b>50 kg</b>. Coba hitung dulu:
              </>
            }
          >
            <div className="grid grid-cols-4 gap-2">
              <PatternCell title="1 peti" expr="50 × 1 = 50" />
              <PatternCell title="2 peti" expr="50 × 2 = 100" />
              <PatternCell title="3 peti" expr="50 × 3 = 150" />
              <PatternCell title="x peti" expr="50 × x = 50x" accent show={sub >= 3} />
            </div>
          </Frame>
          <Frame
            n={3}
            show={sub >= 4}
            title={
              <>
                <b className="text-orange-600">Berat total</b> yang lewat jembatan = berat mobil + berat semua peti.
              </>
            }
          >
            <div className="flex items-start justify-center gap-3">
              <Eq label="mobil + Pak Roni" text="600" cls="border-sky-400 bg-sky-100 text-sky-800" />
              <Op t="+" />
              <Eq label="semua peti" text="50x" cls="border-amber-400 bg-amber-100 text-amber-800" />
              <Op t="=" />
              <Eq label="berat total" text="600 + 50x" cls="border-indigo-400 bg-indigo-100 text-indigo-800" />
            </div>
          </Frame>
          <Frame
            n={4}
            show={sub >= 5}
            title={
              <>
                <b className="text-orange-600">Pakai batasnya:</b> “tidak boleh lebih dari 1.000 kg” → berat total{" "}
                <M>≤</M> 1.000.
              </>
            }
          >
            <div className="flex items-start justify-center gap-3">
              <Eq label="berat total" text="600 + 50x" cls="border-indigo-400 bg-indigo-100 text-indigo-800" />
              <Eq label="“tidak lebih dari”" text="≤" cls="border-pink-400 bg-pink-100 text-pink-800" />
              <Eq label="batas jembatan" text="1.000" cls="border-rose-400 bg-rose-100 text-rose-800" />
            </div>
          </Frame>
        </div>
      </Collapse>

      {/* ===== B. MENYELESAIKAN ===== */}
      <Collapse open={sub >= 6}>
        <div className="pb-2.5">
          <div className="flex items-center gap-4 rounded-2xl bg-rose-50 px-4 py-2 ring-1 ring-rose-200">
            <span className="font-display text-sm font-extrabold uppercase tracking-wider text-rose-500">
              Model matematika
            </span>
            <span className="text-[1.9rem] leading-tight text-rose-900">
              <M>600 + 50x ≤ 1.000</M>
            </span>
          </div>
        </div>
      </Collapse>
      <Collapse open={sub >= 6}>
        <div className="pb-2.5">
          <div className="rounded-2xl bg-white px-3 pt-3 shadow ring-1 ring-slate-200">
            <Collapse open={sub >= 6}>
              <CalcRow expr="50x ≤ 400" note="kedua ruas dikurangi 600  (1.000 − 600 = 400)" />
            </Collapse>
            <Collapse open={sub >= 7}>
              <CalcRow expr="x ≤ 8" note="kedua ruas dibagi 50  (400 : 50 = 8) → paling banyak 8 peti" strong />
            </Collapse>
          </div>
        </div>
      </Collapse>

      {/* ===== C. MEMERIKSA PERNYATAAN ===== */}
      <Collapse open={sub >= 8}>
        <div className="pb-2.5">
          <div className="rounded-2xl bg-rose-50 px-5 py-3 font-display text-[1.2rem] font-semibold leading-snug text-rose-900 ring-1 ring-rose-200">
            <b>Cek 9 peti:</b> <M>{"600 + 50 × 9 = 1.050"}</M> kg <M>{">"}</M> 1.000 kg → jembatan tidak kuat (peti ke-9
            berwarna merah di gambar).
          </div>
        </div>
      </Collapse>
      <Conclusion n={2} truth={false} show={sub >= 9}>
        Maksimal hanya <b>8 peti</b> (<M>x ≤ 8</M>), bukan 9.
      </Conclusion>
    </div>
  );
}

/* ---------- pernyataan 3: garis bilangan ---------- */
function LineCard({ k, sub, mode, correct, show }: { k: string; sub: number; mode: "lt" | "le"; correct: boolean; show: boolean }) {
  const judged = sub >= 3;
  return (
    <Collapse open={show}>
      <div className="pb-3">
        <div
          className={cn(
            "rounded-2xl border-4 bg-white pb-1 pt-2 shadow transition-all duration-500",
            !judged && "border-slate-200",
            judged && correct && "border-emerald-500",
            judged && !correct && "border-slate-100 opacity-50",
          )}
        >
          <div className="flex items-center justify-between px-4">
            <span className="font-display text-lg font-extrabold text-slate-800">
              Gambar {k}{" "}
              <span className="text-base font-bold text-slate-400">
                · {correct ? "bulat penuh (●)" : "bulat bolong (○)"} di angka 8
              </span>
            </span>
            {judged && correct && <Verdict truth />}
          </div>
          <NumberLine className="w-full" min={4} max={12} pivot={8} mode={mode} />
        </div>
      </div>
    </Collapse>
  );
}

function Bahas3({ sub }: { sub: number }) {
  return (
    <div className="flex flex-col">
      <LineCard k="A" sub={sub} mode="lt" correct={false} show={sub >= 1} />
      <LineCard k="B" sub={sub} mode="le" correct show={sub >= 2} />
      <Conclusion n={3} truth show={sub >= 3}>
        Ada tanda sama dengan (<M>≤</M>) → bulatan <b>penuh</b>; “kurang dari” → panah ke <b>kiri</b>. Itu Gambar B.
      </Conclusion>
    </div>
  );
}

/* ---------- slide ---------- */
export function S10Bahas({ step }: SlideProps) {
  const { focus, sub } = derive(step);
  const answers = useAnswers();
  const [done, setDone] = useState(false);
  const crossing = focus === 3 && sub >= 3;

  useEffect(() => {
    if (!crossing) setDone(false);
  }, [crossing]);

  let boxes = 4;
  let limit = Infinity;
  let label = "Mobil + Pak Roni: 600 kg";
  if (focus === 2 && sub >= 4 && sub <= 7) label = "Total: 600 + 50x kg";
  if (focus === 2 && sub >= 8) {
    boxes = 9;
    limit = 8;
    label = "600 + 50 × 9 = 1.050 kg";
  }
  if (focus === 3 || focus === 4) {
    boxes = 8;
    limit = 8;
    label = "600 + 50 × 8 = 1.000 kg";
  }

  return (
    <div className="grid h-full grid-cols-[470px_1fr] grid-rows-[minmax(0,1fr)] gap-6">
      {/* soal tetap tampil */}
      <div className="flex min-h-0 flex-col gap-4">
        <StoryCard tag="Pembahasan" />
        <BridgeScene
          width={470}
          height={230}
          truckW={240}
          boxes={boxes}
          boxSize={30}
          limit={limit}
          label={label}
          idleLeft={115}
          crossRun={crossing ? 1 : 0}
          onCrossed={() => setDone(true)}
          compact
        >
          {done && (
            <>
              <Confetti />
              <div className="absolute inset-x-3 top-1/2 z-20 flex -translate-y-1/2 animate-banner items-center justify-center gap-2 rounded-2xl bg-emerald-600 px-3 py-2.5 font-display text-xl font-extrabold text-white shadow-2xl">
                <PartyPopper size={26} /> Truk lewat dengan aman!
              </div>
            </>
          )}
        </BridgeScene>
      </div>

      {/* pernyataan + pembahasan */}
      <div className="flex min-h-0 flex-col">
        <div className="flex flex-col">
          {STATEMENTS.map((_, i) => (
            <Collapse key={i} open={focus === 0 || focus === 4 || focus === i + 1}>
              <div className="pb-3">
                <StatementRow i={i} focus={focus} sub={sub} cls={answers[i]} />
              </div>
            </Collapse>
          ))}
        </div>

        <div className="min-h-0 flex-1">
          {focus === 0 && (
            <p className="mt-6 text-center font-display text-2xl font-bold text-slate-300">
              Klik untuk membahas pernyataan 1
            </p>
          )}
          {focus === 1 && <Bahas1 sub={sub} />}
          {focus === 2 && <Bahas2 sub={sub} />}
          {focus === 3 && <Bahas3 sub={sub} />}
        </div>
      </div>
    </div>
  );
}
