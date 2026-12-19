import { STATUS } from "./examConstants";

export function StatusLegend({ counts }) {
  return (
    <ul className="grid grid-cols-2 gap-x-3 gap-y-3 text-[12.5px] text-[#252E4B]/65">
      {Object.entries(STATUS).map(([key, s]) => (
        <li key={key} className={`flex items-center gap-2 ${key === "answeredMarked" ? "col-span-2" : ""}`}>
          <span className={`inline-flex h-7 w-7 shrink-0 items-center justify-center text-[12px] font-bold ${s.className}`}>
            {counts[key]}
          </span>
          <span className="leading-tight">{s.label}</span>
        </li>
      ))}
    </ul>
  );
}

/** Question palette grouped by section, mirroring the CAT layout. */
export default function QuestionPalette({ questions, statuses, currentIndex, onJump }) {
  const groups = [];
  questions.forEach((q, i) => {
    const last = groups[groups.length - 1];
    if (last && last.section === q.section) last.items.push(i);
    else groups.push({ section: q.section, items: [i] });
  });

  return (
    <nav aria-label="Question palette" className="space-y-5">
      {groups.map((g, gi) => (
        <div key={`${g.section}-${gi}`}>
          <p className="mb-2.5 text-[11.5px] font-semibold uppercase tracking-[0.12em] text-[#252E4B]/45">{g.section}</p>
          <div className="grid grid-cols-5 gap-2">
            {g.items.map((i) => {
              const status = statuses[i];
              return (
                <button
                  key={questions[i].id}
                  type="button"
                  onClick={() => onJump(i)}
                  aria-label={`Question ${i + 1}, ${STATUS[status].label}`}
                  aria-current={i === currentIndex ? "step" : undefined}
                  className={`h-10 text-[13px] font-bold transition-transform hover:scale-105 ${STATUS[status].className} ${
                    i === currentIndex ? "outline outline-2 outline-offset-2 outline-[#252E4B]" : ""
                  }`}
                >
                  {i + 1}
                </button>
              );
            })}
          </div>
        </div>
      ))}
    </nav>
  );
}
