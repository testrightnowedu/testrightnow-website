import { useMemo, useState } from "react";
import { ChevronDown, RotateCcw, Eye, EyeOff, SearchX } from "lucide-react";
import { SectionBadge, DifficultyBadge, ContentText } from "./shared";
import { TYPE_LABELS, formatAnswer } from "./examConstants";

const ALL = "all";

function FilterSelect({ id, label, value, options, onChange }) {
  return (
    <div className="flex flex-col gap-1.5 min-w-0">
      <label htmlFor={id} className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[#252E4B]/55">
        {label}
      </label>
      <div className="relative">
        <select
          id={id}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="h-11 w-full appearance-none rounded-xl border border-slate-200 bg-white pl-3.5 pr-9 text-[14px] font-medium text-[#252E4B] outline-none transition-colors hover:border-slate-300 focus:border-[#7542E8] focus:ring-2 focus:ring-[#7542E8]/15"
        >
          <option value={ALL}>All</option>
          {options.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
        <ChevronDown size={16} className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[#252E4B]/50" aria-hidden="true" />
      </div>
    </div>
  );
}

export function PyqQuestionCard({ item, index }) {
  const [showSolution, setShowSolution] = useState(false);
  const [showPassage, setShowPassage] = useState(false);
  const correct = Array.isArray(item.answer) ? item.answer : [item.answer];

  return (
    <article className="rounded-2xl border border-slate-200/80 bg-white p-5 sm:p-6">
      <div className="flex flex-wrap items-center gap-2 text-[12.5px] text-[#252E4B]/60">
        <span className="font-semibold text-[#252E4B]">Q{index + 1}</span>
        <span aria-hidden="true">·</span>
        <span>Year {item.year} · Slot {item.slot}</span>
        <span aria-hidden="true">·</span>
        <span>{item.topic}</span>
        <span className="ml-auto flex items-center gap-2">
          <span className="inline-flex h-6 items-center rounded-md border border-dashed border-[#7542E8]/40 px-2 text-[11.5px] font-semibold text-[#7542E8]">
            Demo
          </span>
          <SectionBadge section={item.section} />
          <DifficultyBadge difficulty={item.difficulty} />
        </span>
      </div>

      {item.passage && (
        <div className="mt-4">
          <button
            type="button"
            onClick={() => setShowPassage((v) => !v)}
            className="text-[13px] font-semibold text-[#7542E8] hover:underline"
            aria-expanded={showPassage}
          >
            {showPassage ? "Hide" : "Show"} {item.section === "VARC" ? "passage" : "set data"}
          </button>
          {showPassage && (
            <ContentText
              text={item.passage}
              className="mt-3 rounded-xl bg-[#F7F8FC] p-4 text-[14px] leading-relaxed text-[#252E4B]/85"
            />
          )}
        </div>
      )}

      <ContentText text={item.text} className="mt-4 text-[15px] leading-relaxed text-[#252E4B]" />
      <p className="mt-2 text-[12px] font-medium text-[#252E4B]/50">{TYPE_LABELS[item.type]}</p>

      {item.options.length > 0 && (
        <ol className="mt-4 grid gap-2">
          {item.options.map((o) => {
            const isCorrect = showSolution && correct.includes(o.id);
            return (
              <li
                key={o.id}
                className={`flex items-start gap-3 rounded-xl border px-4 py-3 text-[14px] ${
                  isCorrect ? "border-emerald-300 bg-emerald-50/70" : "border-slate-200"
                }`}
              >
                <span className={`font-semibold ${isCorrect ? "text-emerald-700" : "text-[#252E4B]/60"}`}>{o.id}.</span>
                <span className="text-[#252E4B]">{o.text}</span>
              </li>
            );
          })}
        </ol>
      )}

      <button
        type="button"
        onClick={() => setShowSolution((v) => !v)}
        className="mt-5 inline-flex h-10 items-center gap-2 rounded-xl border border-slate-200 px-4 text-[13.5px] font-semibold text-[#252E4B] transition-colors hover:border-[#7542E8] hover:text-[#7542E8]"
        aria-expanded={showSolution}
      >
        {showSolution ? <EyeOff size={15} aria-hidden="true" /> : <Eye size={15} aria-hidden="true" />}
        {showSolution ? "Hide solution" : "Show answer & solution"}
      </button>

      {showSolution && (
        <div className="mt-4 rounded-xl bg-[#F7F8FC] p-4">
          <p className="text-[14px] font-semibold text-emerald-700">Answer: {formatAnswer(item, item.answer)}</p>
          <p className="mt-2 text-[14px] leading-relaxed text-[#252E4B]/80">{item.explanation}</p>
        </div>
      )}
    </article>
  );
}

const uniqueSorted = (values, desc = false) =>
  [...new Set(values)].sort((a, b) => (desc ? (a < b ? 1 : -1) : a < b ? -1 : 1));

export default function PyqLibrary({ items }) {
  const [filters, setFilters] = useState({ year: ALL, slot: ALL, section: ALL, topic: ALL });
  const set = (key) => (value) =>
    setFilters((f) => ({ ...f, [key]: value, ...(key === "section" ? { topic: ALL } : {}) }));

  const options = useMemo(() => {
    const topicSource = filters.section === ALL ? items : items.filter((i) => i.section === filters.section);
    return {
      year: uniqueSorted(items.map((i) => i.year), true).map((v) => ({ value: String(v), label: String(v) })),
      slot: uniqueSorted(items.map((i) => i.slot)).map((v) => ({ value: String(v), label: `Slot ${v}` })),
      section: ["VARC", "DILR", "QA"].filter((s) => items.some((i) => i.section === s)).map((v) => ({ value: v, label: v })),
      topic: uniqueSorted(topicSource.map((i) => i.topic)).map((v) => ({ value: v, label: v })),
    };
  }, [items, filters.section]);

  const filtered = items.filter(
    (i) =>
      (filters.year === ALL || String(i.year) === filters.year) &&
      (filters.slot === ALL || String(i.slot) === filters.slot) &&
      (filters.section === ALL || i.section === filters.section) &&
      (filters.topic === ALL || i.topic === filters.topic)
  );
  const isFiltered = Object.values(filters).some((v) => v !== ALL);

  return (
    <div>
      <div className="grid grid-cols-2 gap-3 rounded-2xl bg-[#F7F8FC] p-4 sm:p-5 md:grid-cols-[repeat(4,minmax(0,1fr))_auto] md:items-end">
        <FilterSelect id="pyq-year" label="Year" value={filters.year} options={options.year} onChange={set("year")} />
        <FilterSelect id="pyq-slot" label="Slot" value={filters.slot} options={options.slot} onChange={set("slot")} />
        <FilterSelect id="pyq-section" label="Section" value={filters.section} options={options.section} onChange={set("section")} />
        <FilterSelect id="pyq-topic" label="Topic" value={filters.topic} options={options.topic} onChange={set("topic")} />
        <button
          type="button"
          onClick={() => setFilters({ year: ALL, slot: ALL, section: ALL, topic: ALL })}
          disabled={!isFiltered}
          className="col-span-2 md:col-span-1 inline-flex h-11 items-center justify-center gap-1.5 rounded-xl px-4 text-[13.5px] font-semibold text-[#252E4B]/70 transition-colors hover:text-[#7542E8] disabled:opacity-40 disabled:hover:text-[#252E4B]/70"
        >
          <RotateCcw size={14} aria-hidden="true" /> Reset
        </button>
      </div>

      <p className="mt-5 text-[13px] text-[#252E4B]/55" aria-live="polite">
        Showing {filtered.length} of {items.length} questions
      </p>

      {filtered.length === 0 ? (
        <div className="mt-4 flex flex-col items-center rounded-2xl border border-dashed border-slate-200 px-6 py-12 text-center">
          <SearchX size={28} className="text-[#252E4B]/35" aria-hidden="true" />
          <p className="mt-3 text-[15px] font-semibold text-[#252E4B]">No questions match these filters</p>
          <p className="mt-1 text-[14px] text-[#252E4B]/60">Try another year, slot or topic.</p>
        </div>
      ) : (
        <div className="mt-4 grid gap-4">
          {filtered.map((item, i) => (
            <PyqQuestionCard key={item.itemId} item={item} index={i} />
          ))}
        </div>
      )}
    </div>
  );
}
