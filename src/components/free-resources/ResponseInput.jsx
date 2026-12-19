import { Delete } from "lucide-react";

const TITA_PATTERN = /^-?\d*\.?\d*$/;
const MAX_TITA_LENGTH = 12;

function OptionRow({ type, name, option, checked, onToggle }) {
  const inputType = type === "MSQ" ? "checkbox" : "radio";
  return (
    <label
      className={`flex cursor-pointer items-start gap-3.5 rounded-xl border px-4 py-3.5 text-[15px] leading-relaxed transition-colors ${
        checked ? "border-[#7542E8] bg-[#F5F3FF]" : "border-slate-200 hover:border-slate-300 hover:bg-[#FAFAFD]"
      }`}
    >
      <input
        type={inputType}
        name={name}
        checked={checked}
        onChange={onToggle}
        className="mt-1 h-4 w-4 shrink-0 accent-[#7542E8]"
      />
      <span className="font-semibold text-[#252E4B]/60">{option.id}.</span>
      <span className="text-[#252E4B]">{option.text}</span>
    </label>
  );
}

function TitaInput({ questionId, value, onChange }) {
  const current = value || "";
  const update = (next) => {
    if (next.length <= MAX_TITA_LENGTH && TITA_PATTERN.test(next)) onChange(next);
  };
  const keys = ["7", "8", "9", "4", "5", "6", "1", "2", "3", "0", ".", "-"];

  return (
    <div className="max-w-[320px]">
      <label htmlFor={`tita-${questionId}`} className="text-[13px] font-semibold text-[#252E4B]/65">
        Type your answer
      </label>
      <input
        id={`tita-${questionId}`}
        type="text"
        inputMode="decimal"
        autoComplete="off"
        value={current}
        onChange={(e) => update(e.target.value.trim())}
        className="mt-2 h-12 w-full rounded-xl border border-slate-300 px-4 text-[18px] font-semibold tracking-wide text-[#252E4B] outline-none focus:border-[#7542E8] focus:ring-2 focus:ring-[#7542E8]/15"
        placeholder="Enter a number"
      />
      <div className="mt-3 grid grid-cols-3 gap-2" aria-label="Numeric keypad">
        {keys.map((k) => (
          <button
            key={k}
            type="button"
            onClick={() => update(k === "-" ? (current.startsWith("-") ? current.slice(1) : `-${current}`) : current + k)}
            className="h-11 rounded-lg border border-slate-200 bg-[#F7F8FC] text-[16px] font-semibold text-[#252E4B] transition-colors hover:bg-[#EEF0F7] active:bg-[#E4E7F1]"
            aria-label={k === "-" ? "Toggle minus sign" : k === "." ? "Decimal point" : k}
          >
            {k}
          </button>
        ))}
        <button
          type="button"
          onClick={() => update(current.slice(0, -1))}
          className="col-span-2 inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white text-[14px] font-semibold text-[#252E4B] hover:bg-slate-50"
        >
          <Delete size={16} aria-hidden="true" /> Backspace
        </button>
        <button
          type="button"
          onClick={() => onChange("")}
          className="h-11 rounded-lg border border-slate-200 bg-white text-[14px] font-semibold text-[#252E4B] hover:bg-slate-50"
        >
          Clear All
        </button>
      </div>
    </div>
  );
}

export default function ResponseInput({ question, value, onChange }) {
  if (question.type === "TITA") {
    return <TitaInput questionId={question.id} value={value} onChange={onChange} />;
  }

  const selected = question.type === "MSQ" ? (Array.isArray(value) ? value : []) : value;
  const toggle = (id) => {
    if (question.type === "MSQ") {
      const next = selected.includes(id) ? selected.filter((x) => x !== id) : [...selected, id];
      onChange(next.sort());
    } else {
      onChange(id);
    }
  };

  return (
    <fieldset>
      <legend className="sr-only">{question.type === "MSQ" ? "Select all correct options" : "Select one option"}</legend>
      <div className="grid gap-2.5" role={question.type === "MSQ" ? "group" : "radiogroup"}>
        {question.options.map((o) => (
          <OptionRow
            key={o.id}
            type={question.type}
            name={`q-${question.id}`}
            option={o}
            checked={question.type === "MSQ" ? selected.includes(o.id) : selected === o.id}
            onToggle={() => toggle(o.id)}
          />
        ))}
      </div>
    </fieldset>
  );
}
