/** Shared constants and helpers for the Free Resources components. */

export const SECTION_LABELS = {
  QA: "Quantitative Ability",
  VARC: "Verbal Ability & RC",
  DILR: "DI & Logical Reasoning",
  Mixed: "All sections",
};

export const TYPE_LABELS = {
  MCQ: "Single correct",
  MSQ: "Multiple select",
  TITA: "Numerical (TITA)",
};

export const STATUS = {
  notVisited: { label: "Not Visited", className: "bg-white text-[#252E4B] border border-slate-300 rounded-md" },
  notAnswered: { label: "Not Answered", className: "bg-[#E5484D] text-white rounded-t-xl rounded-b-md" },
  answered: { label: "Answered", className: "bg-[#2F9E5B] text-white rounded-b-xl rounded-t-md" },
  marked: { label: "Marked for Review", className: "bg-[#7542E8] text-white rounded-full" },
  answeredMarked: {
    label: "Answered & Marked for Review (will be evaluated)",
    className: "bg-[#7542E8] text-white rounded-full ring-2 ring-offset-1 ring-[#2F9E5B]",
  },
};

export function getStatus(state) {
  if (!state.visited) return "notVisited";
  if (state.marked) return state.answered ? "answeredMarked" : "marked";
  return state.answered ? "answered" : "notAnswered";
}

export function formatAnswer(question, value) {
  if (value === null || value === undefined || (Array.isArray(value) && value.length === 0) || value === "") {
    return "Not answered";
  }
  if (Array.isArray(value)) return value.join(", ");
  return String(value);
}
