import { useMemo, useState } from "react";
import { ChevronDown, Eye, EyeOff, SearchX, X } from "lucide-react";
import { SectionBadge, DifficultyBadge, ContentText } from "./shared";
import { TYPE_LABELS, formatAnswer } from "./examConstants";

const ALL = "all";
const SECTIONS = ["VARC", "DILR", "QA"];

function FilterSelect({ id, label, value, options, onChange }) {
  return (
    <div className="relative">
      <label htmlFor={id} className="sr-only">
        {label}
      </label>
      <select
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={`h-9 appearance-none rounded-lg border bg-white pl-3 pr-8 text-[13px] font-medium outline-none transition-colors focus:border-[#7542E8] focus:ring-2 focus:ring-[#7542E8]/15 ${
          value === ALL ? "border-slate-200 text-[#252E4B]/70 hover:border-slate-300" : "border-[#7542E8]/50 text-[#7542E8]"
        }`}
      >
        <option value={ALL}>Any {label.toLowerCase()}</option>
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
      <ChevronDown size={14} className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-[#252E4B]/45" aria-hidden="true" />
    </div>
  );
}

export function PyqQuestionCard({ item, index, open, onToggle }) {
  const [showSolution, setShowSolution] = useState(false);
  const [showPassage, setShowPassage] = useState(false);
  const correct = Array.isArray(item.answer) ? item.answer : [item.answer];
  const panelId = `pyq-${item.itemId}`;

  return (
    <li className={`rounded-xl bg-white ring-1 transition-shadow ${open ? "ring-[#7542E8]/30 shadow-[0_8px_24px_rgba(37,46,75,0.06)]" : "ring-slate-200/70 hover:ring-slate-300"}`}>
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        aria-controls={panelId}
        className="flex w-full items-start gap-3 px-4 py-4 text-left sm:px-5"
      >
        <span className="mt-0.5 w-7 shrink-0 text-[13px] font-semibold text-[#252E4B]/45">Q{index + 1}</span>
        <span className="min-w-0 flex-1">
          <span className={`text-[14.5px] leading-snug text-[#252E4B] ${open ? "block" : "line-clamp-2"}`}>{item.text}</span>
          <span className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-[12px] text-[#252E4B]/50">
            <span className="font-semibold text-[#7542E8]">{item.section}</span>
            <span aria-hidden="true">·</span>
            <span>{item.topic}</span>
            <span aria-hidden="true">·</span>
            <span>
              {item.year} · Slot {item.slot}
            </span>
            <span className="rounded border border-dashed border-[#7542E8]/40 px-1.5 text-[10.5px] font-semibold uppercase tracking-wide text-[#7542E8]">
              Demo
            </span>
          </span>
        </span>
        <ChevronDown
          size={18}
          className={`mt-0.5 shrink-0 text-[#252E4B]/40 transition-transform ${open ? "rotate-180" : ""}`}
          aria-hidden="true"
        />
      </button>

      {open && (
        <div id={panelId} className="border-t border-slate-100 px-4 pb-5 pt-4 sm:px-5 sm:pl-[60px]">
          <div className="flex flex-wrap items-center gap-2">
            <SectionBadge section={item.section} />
            <DifficultyBadge difficulty={item.difficulty} />
            <span className="text-[12px] font-medium text-[#252E4B]/50">{TYPE_LABELS[item.type]}</span>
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
                <ContentText text={item.passage} className="mt-3 rounded-xl bg-[#F7F8FC] p-4 text-[14px] leading-relaxed text-[#252E4B]/85" />
              )}
            </div>
          )}

          {item.options.length > 0 && (
            <ol className="mt-4 grid gap-2 sm:grid-cols-2">
              {item.options.map((o) => {
                const isCorrect = showSolution && correct.includes(o.id);
                return (
                  <li
                    key={o.id}
                    className={`flex items-start gap-2.5 rounded-lg border px-3.5 py-2.5 text-[14px] ${
                      isCorrect ? "border-emerald-300 bg-emerald-50/70" : "border-slate-200"
                    }`}
                  >
                    <span className={`font-semibold ${isCorrect ? "text-emerald-700" : "text-[#252E4B]/50"}`}>{o.id}.</span>
                    <span className="text-[#252E4B]">{o.text}</span>
                  </li>
                );
              })}
            </ol>
          )}

          <button
            type="button"
            onClick={() => setShowSolution((v) => !v)}
            className="mt-4 inline-flex h-9 items-center gap-2 rounded-lg bg-[#F5F3FF] px-3.5 text-[13px] font-semibold text-[#7542E8] transition-colors hover:bg-[#EDE7FE]"
            aria-expanded={showSolution}
          >
            {showSolution ? <EyeOff size={15} aria-hidden="true" /> : <Eye size={15} aria-hidden="true" />}
            {showSolution ? "Hide solution" : "Show answer & solution"}
          </button>

          {showSolution && (
            <div className="mt-3 rounded-xl bg-[#F7F8FC] p-4">
              <p className="text-[14px] font-semibold text-emerald-700">Answer: {formatAnswer(item, item.answer)}</p>
              <p className="mt-2 text-[14px] leading-relaxed text-[#252E4B]/80">{item.explanation}</p>
            </div>
          )}
        </div>
      )}
    </li>
  );
}

const uniqueSorted = (values, desc = false) =>
  [...new Set(values)].sort((a, b) => (desc ? (a < b ? 1 : -1) : a < b ? -1 : 1));

const EMPTY_FILTERS = { year: ALL, slot: ALL, section: ALL, topic: ALL };

export default function PyqLibrary({ items }) {
  const [filters, setFilters] = useState(EMPTY_FILTERS);
  const [openId, setOpenId] = useState(null);
  const set = (key) => (value) =>
    setFilters((f) => ({ ...f, [key]: value, ...(key === "section" ? { topic: ALL } : {}) }));

  const options = useMemo(() => {
    const topicSource = filters.section === ALL ? items : items.filter((i) => i.section === filters.section);
    return {
      year: uniqueSorted(items.map((i) => i.year), true).map((v) => ({ value: String(v), label: String(v) })),
      slot: uniqueSorted(items.map((i) => i.slot)).map((v) => ({ value: String(v), label: `Slot ${v}` })),
      topic: uniqueSorted(topicSource.map((i) => i.topic)).map((v) => ({ value: v, label: v })),
    };
  }, [items, filters.section]);

  const sections = SECTIONS.filter((s) => items.some((i) => i.section === s));
  const filtered = items.filter(
    (i) =>
      (filters.year === ALL || String(i.year) === filters.year) &&
      (filters.slot === ALL || String(i.slot) === filters.slot) &&
      (filters.section === ALL || i.section === filters.section) &&
      (filters.topic === ALL || i.topic === filters.topic)
  );
  const isFiltered = Object.values(filters).some((v) => v !== ALL);

  const chip = (value, label) => {
    const active = filters.section === value;
    return (
      <button
        key={value}
        type="button"
        onClick={() => set("section")(value)}
        aria-pressed={active}
        className={`h-9 rounded-lg px-3.5 text-[13px] font-semibold transition-colors ${
          active ? "bg-[#7542E8] text-white" : "bg-white text-[#252E4B]/70 ring-1 ring-slate-200 hover:text-[#252E4B]"
        }`}
      >
        {label}
      </button>
    );
  };

  return (
    <div>
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Section">
          {chip(ALL, "All sections")}
          {sections.map((s) => chip(s, s))}
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <FilterSelect id="pyq-year" label="Year" value={filters.year} options={options.year} onChange={set("year")} />
          <FilterSelect id="pyq-slot" label="Slot" value={filters.slot} options={options.slot} onChange={set("slot")} />
          <FilterSelect id="pyq-topic" label="Topic" value={filters.topic} options={options.topic} onChange={set("topic")} />
          {isFiltered && (
            <button
              type="button"
              onClick={() => setFilters(EMPTY_FILTERS)}
              className="inline-flex h-9 items-center gap-1 rounded-lg px-2.5 text-[13px] font-semibold text-[#252E4B]/60 hover:text-[#7542E8]"
            >
              <X size={14} aria-hidden="true" /> Clear
            </button>
          )}
        </div>
      </div>

      <p className="mt-5 text-[13px] text-[#252E4B]/55" aria-live="polite">
        {filtered.length} of {items.length} questions · Try each one first, then open the solution.
      </p>

      {filtered.length === 0 ? (
        <div className="mt-3 flex flex-col items-center rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-12 text-center">
          <SearchX size={28} className="text-[#252E4B]/35" aria-hidden="true" />
          <p className="mt-3 text-[15px] font-semibold text-[#252E4B]">No questions match these filters</p>
          <p className="mt-1 text-[14px] text-[#252E4B]/60">Try another year, slot or topic.</p>
        </div>
      ) : (
        <ul className="mt-3 grid gap-2.5">
          {filtered.map((item, i) => (
            <PyqQuestionCard
              key={item.itemId}
              item={item}
              index={i}
              open={openId === item.itemId}
              onToggle={() => setOpenId((id) => (id === item.itemId ? null : item.itemId))}
            />
          ))}
        </ul>
      )}
    </div>
  );
}
