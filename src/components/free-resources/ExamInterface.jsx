import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Clock, LayoutGrid, X, ChevronLeft } from "lucide-react";
import logo from "../../assets/logo.png";
import ResponseInput from "./ResponseInput";
import QuestionPalette, { StatusLegend } from "./QuestionPalette";
import { ContentText } from "./shared";
import { getStatus, STATUS, TYPE_LABELS } from "./examConstants";
import { isAnswered, getQuestionMarks, formatClock } from "../../utils/mockScoring";

function useRemainingSeconds(endsAt) {
  const [remaining, setRemaining] = useState(() => (endsAt - Date.now()) / 1000);
  useEffect(() => {
    const tick = () => setRemaining((endsAt - Date.now()) / 1000);
    tick();
    const id = setInterval(tick, 500);
    return () => clearInterval(id);
  }, [endsAt]);
  return remaining;
}

function SubmitDialog({ counts, total, onCancel, onConfirm }) {
  const ref = useRef(null);
  useEffect(() => {
    ref.current?.focus();
    const onKey = (e) => e.key === "Escape" && onCancel();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onCancel]);

  const answered = counts.answered + counts.answeredMarked;
  const rows = [
    ["Total questions", total],
    ["Answered", answered],
    ["Not answered", counts.notAnswered],
    ["Marked for review (not answered)", counts.marked],
    ["Not visited", counts.notVisited],
  ];
  return (
    <div className="fixed inset-0 z-[110] flex items-end sm:items-center justify-center bg-[#252E4B]/50 p-0 sm:p-4" role="presentation">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="submit-title"
        tabIndex={-1}
        ref={ref}
        className="w-full sm:max-w-md rounded-t-2xl sm:rounded-2xl bg-white p-6 shadow-2xl outline-none"
      >
        <h2 id="submit-title" className="text-[19px] font-bold text-[#252E4B]">Submit the test?</h2>
        <p className="mt-1.5 text-[14px] text-[#252E4B]/65">You won't be able to change your answers after submitting.</p>
        <dl className="mt-5 divide-y divide-slate-100 rounded-xl border border-slate-200">
          {rows.map(([label, value]) => (
            <div key={label} className="flex items-center justify-between px-4 py-2.5 text-[14px]">
              <dt className="text-[#252E4B]/70">{label}</dt>
              <dd className="font-semibold text-[#252E4B]">{value}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-6 grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={onCancel}
            className="h-12 rounded-xl border border-slate-200 text-[14.5px] font-semibold text-[#252E4B] hover:bg-slate-50"
          >
            Back to test
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="h-12 rounded-xl bg-[#7542E8] text-[14.5px] font-bold text-white hover:bg-[#6331D8]"
          >
            Submit test
          </button>
        </div>
      </div>
    </div>
  );
}

/**
 * Full-screen CAT-style examination screen.
 * `session` holds everything needed to resume after a refresh: { endsAt, startedAt, responses, visited, marked, current, timeSpent }.
 */
export default function ExamInterface({ mock, questions, session, onPersist, onSubmit }) {
  const [current, setCurrent] = useState(session.current || 0);
  const [responses, setResponses] = useState(session.responses || {});
  const [visited, setVisited] = useState(() => ({ ...(session.visited || {}), [questions[session.current || 0].id]: true }));
  const [marked, setMarked] = useState(session.marked || {});
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [mobilePane, setMobilePane] = useState("question");
  const timeSpentRef = useRef({ ...(session.timeSpent || {}) });
  const lastSwitchRef = useRef(0);
  const submittedRef = useRef(false);
  const mainRef = useRef(null);

  const remaining = useRemainingSeconds(session.endsAt);
  const question = questions[current];
  const scheme = getQuestionMarks(question, mock.markingScheme);

  const flushTime = useCallback(() => {
    const now = Date.now();
    const qid = questions[current].id;
    timeSpentRef.current[qid] = (timeSpentRef.current[qid] || 0) + (now - lastSwitchRef.current) / 1000;
    lastSwitchRef.current = now;
  }, [current, questions]);

  // Persist progress so a refresh or brief network loss never loses answers.
  useEffect(() => {
    onPersist({ ...session, current, responses, visited, marked, timeSpent: timeSpentRef.current });
  }, [current, responses, visited, marked]); // eslint-disable-line react-hooks/exhaustive-deps

  const statuses = useMemo(
    () => questions.map((q) => getStatus({ visited: visited[q.id], marked: marked[q.id], answered: isAnswered(responses[q.id]) })),
    [questions, visited, marked, responses]
  );
  const counts = useMemo(() => {
    const c = Object.fromEntries(Object.keys(STATUS).map((k) => [k, 0]));
    statuses.forEach((s) => (c[s] += 1));
    return c;
  }, [statuses]);

  const doSubmit = useCallback(
    (auto) => {
      if (submittedRef.current) return;
      submittedRef.current = true;
      flushTime();
      onSubmit({ responses, timeSpent: timeSpentRef.current, autoSubmitted: auto });
    },
    [flushTime, onSubmit, responses]
  );

  // Automatic submission when time runs out.
  useEffect(() => {
    if (remaining <= 0) doSubmit(true);
  }, [remaining, doSubmit]);

  // Warn before leaving mid-test.
  useEffect(() => {
    lastSwitchRef.current = Date.now();
    const onBeforeUnload = (e) => {
      e.preventDefault();
      e.returnValue = "";
    };
    window.addEventListener("beforeunload", onBeforeUnload);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("beforeunload", onBeforeUnload);
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  const goTo = (index) => {
    if (index < 0 || index >= questions.length) return;
    flushTime();
    setCurrent(index);
    setVisited((v) => ({ ...v, [questions[index].id]: true }));
    setPaletteOpen(false);
    setMobilePane("question");
    mainRef.current?.scrollTo({ top: 0 });
  };

  const setResponse = (value) => setResponses((r) => ({ ...r, [question.id]: value }));
  const clearResponse = () =>
    setResponses((r) => {
      const next = { ...r };
      delete next[question.id];
      return next;
    });
  const saveAndNext = () => {
    setMarked((m) => ({ ...m, [question.id]: false }));
    if (current < questions.length - 1) goTo(current + 1);
  };
  const markAndNext = () => {
    setMarked((m) => ({ ...m, [question.id]: true }));
    if (current < questions.length - 1) goTo(current + 1);
  };

  const sections = [...new Set(questions.map((q) => q.section))];
  const lowTime = remaining <= 60;
  const isLast = current === questions.length - 1;

  const palettePanel = (
    <div className="flex h-full flex-col">
      <div className="border-b border-slate-200 p-4">
        <StatusLegend counts={counts} />
      </div>
      <div className="flex-1 overflow-y-auto p-4">
        <QuestionPalette questions={questions} statuses={statuses} currentIndex={current} onJump={goTo} />
      </div>
      <div className="border-t border-slate-200 p-4">
        <button
          type="button"
          onClick={() => {
            setPaletteOpen(false);
            setConfirmOpen(true);
          }}
          className="h-12 w-full rounded-xl bg-[#252E4B] text-[15px] font-bold text-white hover:bg-[#1B2238]"
        >
          Submit Test
        </button>
      </div>
    </div>
  );

  return (
    <div className="fixed inset-0 z-[100] flex flex-col bg-white text-[#252E4B]" role="application" aria-label={`${mock.title} examination`}>
      {/* Top bar */}
      <header className="flex h-14 shrink-0 items-center justify-between gap-3 bg-[#252E4B] px-3 sm:px-5 text-white">
        <div className="flex min-w-0 items-center gap-3">
          <img src={logo} alt="" className="hidden sm:block h-7 w-auto rounded bg-white px-1.5 py-1" width="112" height="28" />
          <p className="truncate text-[14px] sm:text-[15px] font-semibold">{mock.title}</p>
        </div>
        <div className="flex items-center gap-2">
          <div
            className={`flex items-center gap-2 rounded-lg px-3 py-1.5 tabular-nums ${lowTime ? "bg-[#E5484D]" : "bg-white/10"}`}
            role="timer"
            aria-live={lowTime ? "assertive" : "off"}
            aria-label={`Time left ${formatClock(remaining)}`}
          >
            <Clock size={15} aria-hidden="true" />
            <span className="hidden sm:inline text-[12.5px] text-white/75">Time Left</span>
            <span className="text-[16px] font-bold">{formatClock(remaining)}</span>
          </div>
          <button
            type="button"
            onClick={() => setPaletteOpen(true)}
            className="lg:hidden inline-flex h-9 items-center gap-1.5 rounded-lg bg-white/10 px-3 text-[13px] font-semibold"
            aria-label="Open question palette"
          >
            <LayoutGrid size={16} aria-hidden="true" /> {current + 1}/{questions.length}
          </button>
        </div>
      </header>

      {/* Section tabs */}
      <div className="flex h-11 shrink-0 items-center gap-1 overflow-x-auto border-b border-slate-200 bg-[#F7F8FC] px-3 sm:px-5">
        {sections.map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => goTo(questions.findIndex((q) => q.section === s))}
            className={`h-8 shrink-0 rounded-md px-3 text-[13px] font-semibold transition-colors ${
              question.section === s ? "bg-[#7542E8] text-white" : "text-[#252E4B]/70 hover:bg-white"
            }`}
          >
            {s}
          </button>
        ))}
        <span className="ml-auto shrink-0 pl-3 text-[12.5px] text-[#252E4B]/60">
          Marks: <span className="font-semibold text-emerald-700">+{scheme.marks}</span>
          {" · "}
          <span className="font-semibold text-rose-600">−{scheme.negativeMarks}</span>
        </span>
      </div>

      <div className="flex min-h-0 flex-1">
        {/* Main question area */}
        <main className="flex min-w-0 flex-1 flex-col">
          {question.passage && (
            <div className="flex shrink-0 border-b border-slate-200 lg:hidden" role="tablist" aria-label="Passage or question">
              {["passage", "question"].map((pane) => (
                <button
                  key={pane}
                  type="button"
                  role="tab"
                  aria-selected={mobilePane === pane}
                  onClick={() => setMobilePane(pane)}
                  className={`h-10 flex-1 text-[13.5px] font-semibold capitalize ${
                    mobilePane === pane ? "border-b-2 border-[#7542E8] text-[#7542E8]" : "text-[#252E4B]/60"
                  }`}
                >
                  {pane === "passage" ? (question.section === "VARC" ? "Passage" : "Set data") : "Question"}
                </button>
              ))}
            </div>
          )}

          <div ref={mainRef} className={`min-h-0 flex-1 overflow-y-auto ${question.passage ? "lg:grid lg:grid-cols-2 lg:overflow-hidden" : ""}`}>
            {question.passage && (
              <section
                aria-label={question.setTitle || "Passage"}
                className={`${mobilePane === "passage" ? "block" : "hidden"} lg:block lg:overflow-y-auto border-slate-200 lg:border-r p-5 sm:p-7`}
              >
                <p className="text-[12.5px] font-bold uppercase tracking-[0.08em] text-[#252E4B]/55">{question.setTitle}</p>
                <ContentText text={question.passage} className="mt-3 text-[15px] leading-[1.75] text-[#252E4B]/90" />
              </section>
            )}

            <section
              aria-label={`Question ${current + 1}`}
              className={`${question.passage && mobilePane !== "question" ? "hidden" : "block"} lg:block lg:overflow-y-auto p-5 sm:p-7`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
                <h2 className="text-[16px] font-bold">Question {current + 1}</h2>
                <span className="text-[12.5px] font-medium text-[#252E4B]/55">{TYPE_LABELS[question.type]}</span>
              </div>
              <ContentText text={question.text} className="mt-4 text-[15.5px] leading-[1.75]" />
              <div className="mt-6">
                <ResponseInput question={question} value={responses[question.id]} onChange={setResponse} />
              </div>
            </section>
          </div>

          {/* Action bar */}
          <div className="shrink-0 border-t border-slate-200 bg-white px-3 py-3 sm:px-5">
            <div className="grid grid-cols-2 gap-2 sm:flex sm:items-center sm:justify-between">
              <div className="col-span-2 grid grid-cols-2 gap-2 sm:flex">
                <button
                  type="button"
                  onClick={markAndNext}
                  className="h-11 rounded-lg border border-[#7542E8]/40 px-3 sm:px-4 text-[13px] sm:text-[13.5px] font-semibold text-[#7542E8] hover:bg-[#F5F3FF]"
                >
                  Mark for Review{isLast ? "" : " & Next"}
                </button>
                <button
                  type="button"
                  onClick={clearResponse}
                  className="h-11 rounded-lg border border-slate-200 px-3 sm:px-4 text-[13px] sm:text-[13.5px] font-semibold text-[#252E4B] hover:bg-slate-50"
                >
                  Clear Response
                </button>
              </div>
              <div className="col-span-2 grid grid-cols-2 gap-2 sm:flex">
                <button
                  type="button"
                  onClick={() => goTo(current - 1)}
                  disabled={current === 0}
                  className="inline-flex h-11 items-center justify-center gap-1 rounded-lg border border-slate-200 px-4 text-[13.5px] font-semibold text-[#252E4B] hover:bg-slate-50 disabled:opacity-40"
                >
                  <ChevronLeft size={16} aria-hidden="true" /> Previous
                </button>
                {isLast ? (
                  <button
                    type="button"
                    onClick={() => {
                      setMarked((m) => ({ ...m, [question.id]: false }));
                      setConfirmOpen(true);
                    }}
                    className="h-11 rounded-lg bg-[#252E4B] px-5 text-[13.5px] font-bold text-white hover:bg-[#1B2238]"
                  >
                    Save & Submit
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={saveAndNext}
                    className="h-11 rounded-lg bg-[#2F9E5B] px-5 text-[13.5px] font-bold text-white hover:bg-[#278A4E]"
                  >
                    Save & Next
                  </button>
                )}
              </div>
            </div>
          </div>
        </main>

        {/* Desktop palette */}
        <aside className="hidden w-[300px] shrink-0 border-l border-slate-200 bg-[#FBFBFD] lg:block">{palettePanel}</aside>
      </div>

      {/* Mobile palette drawer */}
      {paletteOpen && (
        <div className="fixed inset-0 z-[105] lg:hidden" role="dialog" aria-modal="true" aria-label="Question palette">
          <button type="button" className="absolute inset-0 bg-[#252E4B]/40" onClick={() => setPaletteOpen(false)} aria-label="Close palette" />
          <div className="absolute inset-y-0 right-0 flex w-[88%] max-w-[340px] flex-col bg-white shadow-2xl">
            <div className="flex h-14 items-center justify-between border-b border-slate-200 px-4">
              <p className="text-[15px] font-bold">Questions</p>
              <button type="button" onClick={() => setPaletteOpen(false)} className="p-2" aria-label="Close palette">
                <X size={20} />
              </button>
            </div>
            <div className="min-h-0 flex-1">{palettePanel}</div>
          </div>
        </div>
      )}

      {confirmOpen && (
        <SubmitDialog
          counts={counts}
          total={questions.length}
          onCancel={() => setConfirmOpen(false)}
          onConfirm={() => {
            setConfirmOpen(false);
            doSubmit(false);
          }}
        />
      )}
    </div>
  );
}
