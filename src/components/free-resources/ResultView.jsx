import { useState } from "react";
import { Link } from "react-router-dom";
import { RotateCcw, ArrowRight, ChevronDown } from "lucide-react";
import { ContentText, DemoNotice } from "./shared";
import { formatAnswer } from "./examConstants";
import { formatDuration } from "../../utils/mockScoring";
import { navigateToStudentApp } from "../../utils/analytics";

const FILTERS = [
  { key: "all", label: "All" },
  { key: "correct", label: "Correct" },
  { key: "incorrect", label: "Incorrect" },
  { key: "unanswered", label: "Skipped" },
];

const STATUS_STYLE = {
  correct: { label: "Correct", dot: "bg-emerald-500" },
  incorrect: { label: "Incorrect", dot: "bg-rose-500" },
  unanswered: { label: "Skipped", dot: "bg-slate-300" },
};

function firstLine(text = "") {
  return text.split("\n").find((l) => l.trim()) || "";
}

function SolutionRow({ item, index }) {
  const [open, setOpen] = useState(false);
  const style = STATUS_STYLE[item.status];
  const correctIds = Array.isArray(item.answer) ? item.answer : [item.answer];
  const responseIds = Array.isArray(item.response) ? item.response : [item.response];
  const marks = item.marks > 0 ? `+${item.marks}` : `${item.marks}`;

  return (
    <li>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-start gap-4 px-5 py-5 text-left transition-colors hover:bg-[#FCFCFE] sm:px-7"
        aria-expanded={open}
      >
        <span className="w-6 shrink-0 pt-px text-[14px] font-semibold tabular-nums text-[#252E4B]/40">{index + 1}</span>
        <span className="min-w-0 flex-1">
          <span className="block truncate text-[15px] text-[#252E4B]">{firstLine(item.text)}</span>
          <span className="mt-1.5 flex flex-wrap items-center gap-x-2 text-[12.5px] text-[#252E4B]/50">
            <span className="inline-flex items-center gap-1.5">
              <span className={`h-1.5 w-1.5 rounded-full ${style.dot}`} aria-hidden="true" />
              {style.label}
            </span>
            <span aria-hidden="true">·</span>
            <span>{item.section}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{marks}</span>
          </span>
        </span>
        <ChevronDown size={18} className={`mt-0.5 shrink-0 text-[#252E4B]/35 transition-transform ${open ? "rotate-180" : ""}`} aria-hidden="true" />
      </button>

      {open && (
        <div className="px-5 pb-7 sm:pl-[68px] sm:pr-7">
          {item.passage && (
            <details className="mb-5 rounded-2xl bg-[#FAFAFC] px-5 py-4">
              <summary className="cursor-pointer text-[13.5px] font-medium text-[#7542E8]">{item.setTitle || "Show passage"}</summary>
              <ContentText text={item.passage} className="mt-3 text-[14.5px] leading-relaxed text-[#252E4B]/80" />
            </details>
          )}
          <ContentText text={item.text} className="text-[15.5px] leading-[1.7] text-[#252E4B]" />

          {item.options.length > 0 ? (
            <ol className="mt-5 grid gap-2">
              {item.options.map((o) => {
                const isCorrect = correctIds.includes(o.id);
                const isChosen = responseIds.includes(o.id);
                return (
                  <li
                    key={o.id}
                    className={`flex items-start gap-3 rounded-2xl border px-4 py-3 text-[14.5px] ${
                      isCorrect ? "border-emerald-300 bg-emerald-50/60" : isChosen ? "border-rose-300 bg-rose-50/60" : "border-slate-200"
                    }`}
                  >
                    <span className="font-medium text-[#252E4B]/35">{o.id}</span>
                    <span className="flex-1 text-[#252E4B]">{o.text}</span>
                    {isChosen && (
                      <span className={`shrink-0 text-[12px] font-medium ${isCorrect ? "text-emerald-700" : "text-rose-600"}`}>Your answer</span>
                    )}
                  </li>
                );
              })}
            </ol>
          ) : (
            <p className="mt-5 text-[14.5px] text-[#252E4B]/70">
              Your answer: <span className="font-semibold text-[#252E4B]">{formatAnswer(item, item.response)}</span>
              <span className="mx-2 text-[#252E4B]/30">·</span>
              Correct answer: <span className="font-semibold text-emerald-700">{formatAnswer(item, item.answer)}</span>
            </p>
          )}

          <div className="mt-6 border-l-2 border-[#7542E8]/40 pl-4">
            <p className="text-[14.5px] leading-relaxed text-[#252E4B]/80">{item.explanation}</p>
            <p className="mt-2 text-[12.5px] text-[#252E4B]/45">Time spent: {formatDuration(item.timeSpentSeconds)}</p>
          </div>
        </div>
      )}
    </li>
  );
}

export default function ResultView({ mock, outcome, isDemo, demoNotice, onRetake }) {
  const { result, solutions } = outcome;
  const [filter, setFilter] = useState("all");
  const visible = solutions.filter((s) => filter === "all" || s.status === filter);
  const sectionEntries = Object.entries(result.sections);
  const pct = result.maxScore > 0 ? Math.max(0, Math.min(100, (result.score / result.maxScore) * 100)) : 0;

  const stats = [
    { label: "Correct", value: result.correct, tone: "text-emerald-600" },
    { label: "Incorrect", value: result.incorrect, tone: "text-rose-600" },
    { label: "Unanswered", value: result.unanswered },
    { label: "Accuracy", value: `${result.accuracy}%` },
    { label: "Time taken", value: formatDuration(result.timeTakenSeconds) },
  ];

  return (
    <main className="pt-16 sm:pt-[74px] bg-white min-h-screen">
      <div className="max-w-[760px] mx-auto px-5 sm:px-6 py-12 sm:py-20">
        {/* Score */}
        <section aria-label="Score summary">
          <p className="text-[13px] font-semibold uppercase tracking-[0.14em] text-[#7542E8]">{mock.title}</p>
          <p className="mt-6 text-[15px] text-[#252E4B]/55">Your score</p>
          <p className="mt-1 text-[72px] sm:text-[88px] font-bold leading-none tracking-[-0.04em] text-[#252E4B] tabular-nums">
            {result.score}
            <span className="ml-2 text-[28px] sm:text-[32px] font-medium tracking-normal text-[#252E4B]/30">/ {result.maxScore}</span>
          </p>
          <div
            className="mt-6 h-1.5 w-full overflow-hidden rounded-full bg-slate-100"
            role="progressbar"
            aria-valuemin={0}
            aria-valuemax={result.maxScore}
            aria-valuenow={result.score}
            aria-label="Score"
          >
            <div className="h-full rounded-full bg-[#7542E8]" style={{ width: `${pct}%` }} />
          </div>
          {outcome.autoSubmitted && (
            <p className="mt-4 text-[14px] text-[#252E4B]/55">Time ran out, so your test was submitted automatically.</p>
          )}

          <dl className="mt-12 grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-5">
            {stats.map((s) => (
              <div key={s.label}>
                <dt className="text-[13px] text-[#252E4B]/50">{s.label}</dt>
                <dd className={`mt-1 text-[24px] font-semibold tracking-tight tabular-nums ${s.tone || "text-[#252E4B]"}`}>{s.value}</dd>
              </div>
            ))}
          </dl>
        </section>

        {sectionEntries.length > 1 && (
          <section aria-labelledby="by-section" className="mt-16">
            <h2 id="by-section" className="text-[16px] font-semibold text-[#252E4B]">By section</h2>
            <ul className="mt-5 space-y-6">
              {sectionEntries.map(([section, s]) => {
                const w = s.maxScore > 0 ? Math.max(0, Math.min(100, (s.score / s.maxScore) * 100)) : 0;
                return (
                  <li key={section}>
                    <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                      <span className="text-[15px] font-medium text-[#252E4B]">{section}</span>
                      <span className="text-[13.5px] tabular-nums text-[#252E4B]/55">
                        <span className="font-semibold text-[#252E4B]">
                          {s.score} / {s.maxScore}
                        </span>
                        {" · "}
                        {s.correct} correct · {s.accuracy}% accuracy
                      </span>
                    </div>
                    <div className="mt-2.5 h-1 w-full overflow-hidden rounded-full bg-slate-100">
                      <div className="h-full rounded-full bg-[#252E4B]" style={{ width: `${w}%` }} />
                    </div>
                  </li>
                );
              })}
            </ul>
          </section>
        )}

        <div className="mt-14 flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
          <button
            type="button"
            onClick={onRetake}
            className="inline-flex h-12 items-center gap-2 rounded-full border border-slate-200 px-6 text-[15px] font-medium text-[#252E4B] transition-colors hover:border-[#7542E8] hover:text-[#7542E8]"
          >
            <RotateCcw size={16} aria-hidden="true" /> Retake test
          </button>
          <Link to="/free-resources#quick-mocks" className="inline-flex items-center gap-1.5 text-[15px] font-medium text-[#7542E8] hover:text-[#6331D8]">
            More free tests <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>

        {/* Solutions */}
        <section aria-labelledby="solutions-title" className="mt-20">
          <h2 id="solutions-title" className="text-[24px] font-bold tracking-tight text-[#252E4B]">Solutions</h2>
          <div className="mt-5 flex gap-1.5 sm:gap-2 overflow-x-auto pb-1" role="tablist" aria-label="Filter solutions">
            {FILTERS.map((f) => {
              const count = f.key === "all" ? solutions.length : solutions.filter((s) => s.status === f.key).length;
              const active = filter === f.key;
              return (
                <button
                  key={f.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(f.key)}
                  className={`h-9 shrink-0 rounded-full px-3 sm:px-4 text-[13.5px] font-medium transition-colors ${
                    active ? "bg-[#252E4B] text-white" : "bg-slate-100 text-[#252E4B]/65 hover:bg-slate-200/70"
                  }`}
                >
                  {f.label} <span className={active ? "text-white/60" : "text-[#252E4B]/40"}>{count}</span>
                </button>
              );
            })}
          </div>

          {visible.length > 0 ? (
            <ol className="mt-6 divide-y divide-slate-100 overflow-hidden rounded-3xl border border-slate-200">
              {visible.map((item) => (
                <SolutionRow key={item.id} item={item} index={solutions.indexOf(item)} />
              ))}
            </ol>
          ) : (
            <p className="mt-6 rounded-3xl border border-dashed border-slate-200 px-6 py-12 text-center text-[14px] text-[#252E4B]/55">
              No questions in this category.
            </p>
          )}
        </section>

        {/* Conversion CTA */}
        <section className="mt-20 rounded-3xl bg-[#252E4B] px-6 py-12 text-center text-white sm:px-12 sm:py-14">
          <h2 className="mx-auto max-w-md text-[24px] sm:text-[28px] font-bold leading-tight tracking-tight">Ready for a smarter CAT preparation journey?</h2>
          <p className="mx-auto mt-3 max-w-md text-[15px] leading-relaxed text-white/65">
            Explore Mission CAT 2027 and prepare with a clear daily plan built by IIM alumni.
          </p>
          <button
            type="button"
            onClick={() => navigateToStudentApp("Free Mock Result", { intent: "start_free" })}
            className="mt-8 inline-flex h-12 items-center justify-center gap-2 rounded-full bg-white px-7 text-[15px] font-semibold text-[#252E4B] transition-colors hover:bg-white/90"
          >
            Explore Mission CAT 2027 <ArrowRight size={16} aria-hidden="true" />
          </button>
        </section>

        {isDemo && <DemoNotice quiet className="mt-10 justify-center text-center">{demoNotice}</DemoNotice>}
      </div>
    </main>
  );
}
