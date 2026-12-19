import { useState } from "react";
import { Link } from "react-router-dom";
import { CheckCircle2, XCircle, MinusCircle, Target, Clock, RotateCcw, ArrowRight, ChevronDown } from "lucide-react";
import { ContentText, SectionBadge, DemoNotice } from "./shared";
import { TYPE_LABELS, formatAnswer } from "./examConstants";
import { formatDuration } from "../../utils/mockScoring";
import { navigateToStudentApp } from "../../utils/analytics";

const FILTERS = [
  { key: "all", label: "All" },
  { key: "correct", label: "Correct" },
  { key: "incorrect", label: "Incorrect" },
  { key: "unanswered", label: "Unanswered" },
];

const STATUS_STYLE = {
  correct: { icon: CheckCircle2, label: "Correct", className: "text-emerald-700 bg-emerald-50" },
  incorrect: { icon: XCircle, label: "Incorrect", className: "text-rose-700 bg-rose-50" },
  unanswered: { icon: MinusCircle, label: "Not answered", className: "text-slate-600 bg-slate-100" },
};

function Stat({ icon: Icon, label, value, tone = "text-[#252E4B]" }) {
  return (
    <div className="rounded-2xl border border-slate-200/80 bg-white p-4 sm:p-5">
      <p className="flex items-center gap-1.5 text-[12.5px] font-medium text-[#252E4B]/55">
        <Icon size={14} aria-hidden="true" /> {label}
      </p>
      <p className={`mt-1.5 text-[24px] sm:text-[26px] font-bold tracking-tight ${tone}`}>{value}</p>
    </div>
  );
}

function SolutionCard({ item, index }) {
  const [open, setOpen] = useState(item.status !== "correct");
  const style = STATUS_STYLE[item.status];
  const Icon = style.icon;
  const correctIds = Array.isArray(item.answer) ? item.answer : [item.answer];
  const responseIds = Array.isArray(item.response) ? item.response : [item.response];

  return (
    <article className="rounded-2xl border border-slate-200/80 bg-white">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center gap-3 px-5 py-4 text-left"
        aria-expanded={open}
      >
        <span className="text-[14px] font-bold text-[#252E4B]">Q{index + 1}</span>
        <span className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[12px] font-semibold ${style.className}`}>
          <Icon size={13} aria-hidden="true" /> {style.label}
        </span>
        <SectionBadge section={item.section} />
        <span className="hidden sm:inline text-[12.5px] text-[#252E4B]/55">{item.topic}</span>
        <span className="ml-auto text-[13px] font-semibold tabular-nums text-[#252E4B]/70">
          {item.marks > 0 ? `+${item.marks}` : item.marks}
        </span>
        <ChevronDown size={17} className={`text-[#252E4B]/50 transition-transform ${open ? "rotate-180" : ""}`} aria-hidden="true" />
      </button>

      {open && (
        <div className="border-t border-slate-100 px-5 pb-5 pt-4">
          {item.passage && (
            <details className="mb-4 rounded-xl bg-[#F7F8FC] p-4">
              <summary className="cursor-pointer text-[13px] font-semibold text-[#7542E8]">{item.setTitle}</summary>
              <ContentText text={item.passage} className="mt-3 text-[14px] leading-relaxed text-[#252E4B]/85" />
            </details>
          )}
          <ContentText text={item.text} className="text-[15px] leading-relaxed text-[#252E4B]" />
          <p className="mt-2 text-[12px] font-medium text-[#252E4B]/50">{TYPE_LABELS[item.type]}</p>

          {item.options.length > 0 && (
            <ol className="mt-4 grid gap-2">
              {item.options.map((o) => {
                const isCorrect = correctIds.includes(o.id);
                const isChosen = responseIds.includes(o.id);
                return (
                  <li
                    key={o.id}
                    className={`flex items-start gap-3 rounded-xl border px-4 py-3 text-[14px] ${
                      isCorrect
                        ? "border-emerald-300 bg-emerald-50/70"
                        : isChosen
                          ? "border-rose-300 bg-rose-50/70"
                          : "border-slate-200"
                    }`}
                  >
                    <span className="font-semibold text-[#252E4B]/60">{o.id}.</span>
                    <span className="flex-1 text-[#252E4B]">{o.text}</span>
                    {isChosen && <span className="text-[12px] font-semibold text-[#252E4B]/60">Your answer</span>}
                  </li>
                );
              })}
            </ol>
          )}

          <dl className="mt-4 grid gap-2 sm:grid-cols-3 text-[13.5px]">
            <div className="rounded-xl bg-[#F7F8FC] px-4 py-3">
              <dt className="text-[#252E4B]/55">Your answer</dt>
              <dd className="mt-0.5 font-semibold">{formatAnswer(item, item.response)}</dd>
            </div>
            <div className="rounded-xl bg-emerald-50/70 px-4 py-3">
              <dt className="text-[#252E4B]/55">Correct answer</dt>
              <dd className="mt-0.5 font-semibold text-emerald-700">{formatAnswer(item, item.answer)}</dd>
            </div>
            <div className="rounded-xl bg-[#F7F8FC] px-4 py-3">
              <dt className="text-[#252E4B]/55">Time spent</dt>
              <dd className="mt-0.5 font-semibold">{formatDuration(item.timeSpentSeconds)}</dd>
            </div>
          </dl>

          <div className="mt-4">
            <p className="text-[13px] font-bold uppercase tracking-[0.08em] text-[#252E4B]/55">Explanation</p>
            <p className="mt-1.5 text-[14.5px] leading-relaxed text-[#252E4B]/85">{item.explanation}</p>
          </div>
        </div>
      )}
    </article>
  );
}

export default function ResultView({ mock, outcome, isDemo, demoNotice, onRetake }) {
  const { result, solutions } = outcome;
  const [filter, setFilter] = useState("all");
  const visible = solutions.filter((s) => filter === "all" || s.status === filter);
  const sectionEntries = Object.entries(result.sections);

  return (
    <main className="pt-16 sm:pt-[74px] bg-[#F7F8FC] min-h-screen">
      <div className="max-w-[980px] mx-auto px-4 sm:px-6 py-10 sm:py-14">
        <p className="text-[13px] font-semibold uppercase tracking-[0.14em] text-[#7542E8]">Result</p>
        <h1 className="mt-2 text-[30px] sm:text-[38px] font-bold tracking-tight text-[#252E4B]">{mock.title}</h1>
        {outcome.autoSubmitted && (
          <p className="mt-2 text-[14px] text-[#252E4B]/65">Time ran out, so your test was submitted automatically.</p>
        )}

        {/* Score summary */}
        <section aria-label="Score summary" className="mt-8 rounded-2xl bg-white border border-slate-200/80 p-6 sm:p-8">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-[13.5px] font-medium text-[#252E4B]/55">Total score</p>
              <p className="mt-1 text-[48px] sm:text-[56px] font-bold leading-none tracking-tight text-[#252E4B]">
                {result.score}
                <span className="text-[22px] sm:text-[26px] font-semibold text-[#252E4B]/40"> / {result.maxScore}</span>
              </p>
            </div>
            <p className="max-w-xs text-[13px] leading-relaxed text-[#252E4B]/55">
              CAT marking: +3 for a correct answer, −1 for a wrong MCQ or multiple-select answer, no negative marks for TITA.
            </p>
          </div>
          <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-5">
            <Stat icon={CheckCircle2} label="Correct" value={result.correct} tone="text-emerald-700" />
            <Stat icon={XCircle} label="Incorrect" value={result.incorrect} tone="text-rose-600" />
            <Stat icon={MinusCircle} label="Unanswered" value={result.unanswered} />
            <Stat icon={Target} label="Accuracy" value={`${result.accuracy}%`} />
            <div className="col-span-2 md:col-span-1">
              <Stat icon={Clock} label="Time taken" value={formatDuration(result.timeTakenSeconds)} />
            </div>
          </div>

          {sectionEntries.length > 1 && (
            <div className="mt-6 overflow-x-auto">
              <table className="w-full min-w-[480px] text-left text-[14px]">
                <caption className="sr-only">Section-wise performance</caption>
                <thead>
                  <tr className="border-b border-slate-200 text-[12.5px] text-[#252E4B]/55">
                    <th className="py-2 font-medium">Section</th>
                    <th className="py-2 font-medium">Score</th>
                    <th className="py-2 font-medium">Correct</th>
                    <th className="py-2 font-medium">Incorrect</th>
                    <th className="py-2 font-medium">Unanswered</th>
                    <th className="py-2 font-medium">Accuracy</th>
                  </tr>
                </thead>
                <tbody>
                  {sectionEntries.map(([section, s]) => (
                    <tr key={section} className="border-b border-slate-100 last:border-0">
                      <td className="py-2.5 font-semibold">{section}</td>
                      <td className="py-2.5 tabular-nums">{s.score} / {s.maxScore}</td>
                      <td className="py-2.5 tabular-nums">{s.correct}</td>
                      <td className="py-2.5 tabular-nums">{s.incorrect}</td>
                      <td className="py-2.5 tabular-nums">{s.unanswered}</td>
                      <td className="py-2.5 tabular-nums">{s.accuracy}%</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          <div className="mt-6 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={onRetake}
              className="inline-flex h-11 items-center gap-2 rounded-xl border border-slate-200 px-4 text-[14px] font-semibold text-[#252E4B] hover:border-[#7542E8] hover:text-[#7542E8]"
            >
              <RotateCcw size={15} aria-hidden="true" /> Retake test
            </button>
            <Link
              to="/free-resources#quick-mocks"
              className="inline-flex h-11 items-center gap-2 rounded-xl border border-slate-200 px-4 text-[14px] font-semibold text-[#252E4B] hover:border-[#7542E8] hover:text-[#7542E8]"
            >
              More free tests <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>
        </section>

        {/* Conversion CTA */}
        <section className="mt-6 rounded-2xl bg-[#252E4B] p-6 sm:p-8 text-white">
          <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
            <div className="max-w-xl">
              <h2 className="text-[22px] sm:text-[26px] font-bold tracking-tight">Ready for a smarter CAT preparation journey?</h2>
              <p className="mt-2 text-[15px] leading-relaxed text-white/70">
                Explore Mission CAT 2027 and prepare with a clear daily plan built by IIM alumni.
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigateToStudentApp("Free Mock Result", { intent: "start_free" })}
              className="inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-xl bg-[#7542E8] px-6 text-[15px] font-bold text-white hover:bg-[#6331D8]"
            >
              Explore Mission CAT 2027 <ArrowRight size={16} aria-hidden="true" />
            </button>
          </div>
        </section>

        {/* Solutions */}
        <section aria-labelledby="solutions-title" className="mt-10">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <h2 id="solutions-title" className="text-[22px] font-bold tracking-tight text-[#252E4B]">Solutions</h2>
            <div className="flex gap-1 rounded-xl bg-white p-1 border border-slate-200 overflow-x-auto" role="tablist" aria-label="Filter solutions">
              {FILTERS.map((f) => {
                const count = f.key === "all" ? solutions.length : solutions.filter((s) => s.status === f.key).length;
                return (
                  <button
                    key={f.key}
                    type="button"
                    role="tab"
                    aria-selected={filter === f.key}
                    onClick={() => setFilter(f.key)}
                    className={`h-9 shrink-0 rounded-lg px-3 text-[13px] font-semibold ${
                      filter === f.key ? "bg-[#252E4B] text-white" : "text-[#252E4B]/70 hover:bg-[#F7F8FC]"
                    }`}
                  >
                    {f.label} ({count})
                  </button>
                );
              })}
            </div>
          </div>
          {isDemo && <DemoNotice className="mt-4">{demoNotice}</DemoNotice>}
          <div className="mt-4 grid gap-3">
            {visible.map((item) => (
              <SolutionCard key={item.id} item={item} index={solutions.indexOf(item)} />
            ))}
            {visible.length === 0 && (
              <p className="rounded-2xl border border-dashed border-slate-200 bg-white px-6 py-10 text-center text-[14px] text-[#252E4B]/60">
                No questions in this category.
              </p>
            )}
          </div>
        </section>
      </div>
    </main>
  );
}
