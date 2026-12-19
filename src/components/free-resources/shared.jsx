import { Info } from "lucide-react";

export function SectionBadge({ section }) {
  return (
    <span className="inline-flex items-center h-6 px-2.5 rounded-md bg-[#F5F3FF] text-[#7542E8] text-[12px] font-semibold tracking-wide">
      {section === "Mixed" ? "Mixed" : section}
    </span>
  );
}

const DIFFICULTY_STYLES = {
  Easy: "bg-emerald-50 text-emerald-700",
  Medium: "bg-amber-50 text-amber-700",
  Hard: "bg-rose-50 text-rose-700",
};

export function DifficultyBadge({ difficulty }) {
  return (
    <span
      className={`inline-flex items-center h-6 px-2.5 rounded-md text-[12px] font-semibold ${
        DIFFICULTY_STYLES[difficulty] || "bg-slate-100 text-slate-600"
      }`}
    >
      {difficulty}
    </span>
  );
}

export function DemoBadge({ className = "" }) {
  return (
    <span className={`inline-flex items-center h-6 px-2.5 rounded-md bg-slate-100 text-slate-600 text-[12px] font-semibold ${className}`}>
      Demo test
    </span>
  );
}

export function DemoNotice({ children, className = "", quiet = false }) {
  if (quiet) {
    return (
      <p role="note" className={`flex items-start gap-2 text-[12.5px] leading-relaxed text-[#252E4B]/45 ${className}`}>
        <Info size={14} className="mt-[3px] shrink-0" aria-hidden="true" />
        <span>{children}</span>
      </p>
    );
  }
  return (
    <div
      role="note"
      className={`flex items-start gap-2.5 rounded-xl border border-[#E4DCFB] bg-[#FBFAFF] px-4 py-3 text-[13px] leading-relaxed text-[#252E4B]/80 ${className}`}
    >
      <Info size={16} className="mt-0.5 shrink-0 text-[#7542E8]" aria-hidden="true" />
      <span>{children}</span>
    </div>
  );
}

/** Plain-text content with preserved line breaks. Content is rendered as text, never as HTML. */
export function ContentText({ text, className = "" }) {
  return <div className={`whitespace-pre-line ${className}`}>{text}</div>;
}
