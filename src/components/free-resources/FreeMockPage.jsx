import { useCallback, useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Clock, ListChecks, ArrowRight, ArrowLeft, Loader2 } from "lucide-react";
import ExamInterface from "./ExamInterface";
import ResultView from "./ResultView";
import { DemoNotice, SectionBadge, DifficultyBadge } from "./shared";
import { SECTION_LABELS, TYPE_LABELS } from "./examConstants";
import { getMockTest, getAttemptQuestions, submitAttempt, contentInfo } from "../../services/freeResourcesService";

const storageKey = (slug) => `trn_free_mock:${slug}`;

function readSaved(slug) {
  try {
    const raw = sessionStorage.getItem(storageKey(slug));
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function writeSaved(slug, value) {
  try {
    if (value) sessionStorage.setItem(storageKey(slug), JSON.stringify(value));
    else sessionStorage.removeItem(storageKey(slug));
  } catch {
    // Storage unavailable (private mode): the test still works, it just won't survive a refresh.
  }
}

function Instructions({ mock }) {
  const scheme = mock.markingScheme;
  const items = [
    `The test has ${mock.questionCount} questions and lasts ${Math.round(mock.durationSeconds / 60)} minutes. The timer in the top-right corner counts down, and the test is submitted automatically when it reaches zero.`,
    `Marking: +${scheme.correct} for each correct answer. −${scheme.incorrectMcq} for a wrong single-correct answer${
      mock.questionTypes.includes("MSQ") ? `, −${scheme.incorrectMsq} for a wrong multiple-select answer` : ""
    }, and no negative marks for numerical (TITA) answers. Unanswered questions score zero.`,
    "Use the question palette to move between questions. Its colours show which questions you have answered, left unanswered, not visited, or marked for review.",
    "Questions marked for review that also have an answer are evaluated.",
    "For reading passages and data sets, the passage stays on the left and the question on the right. On a phone, switch between them with the tabs.",
  ];
  return (
    <ol className="mt-4 space-y-3 text-[14.5px] leading-relaxed text-[#252E4B]/80">
      {items.map((text, i) => (
        <li key={i} className="flex gap-3">
          <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#F5F3FF] text-[12px] font-bold text-[#7542E8]">
            {i + 1}
          </span>
          <span>{text}</span>
        </li>
      ))}
    </ol>
  );
}

export default function FreeMockPage() {
  const { slug } = useParams();
  const [mock, setMock] = useState(undefined); // undefined = loading, null = not found
  const [phase, setPhase] = useState("intro"); // intro | starting | exam | submitting | result
  const [questions, setQuestions] = useState([]);
  const [session, setSession] = useState(null);
  const [outcome, setOutcome] = useState(null);
  const [error, setError] = useState(null);
  const [mountNo, setMountNo] = useState(0);

  const finish = useCallback(
    async ({ responses, timeSpent, autoSubmitted }, activeSession) => {
      setPhase("submitting");
      try {
        const timeTakenSeconds = Math.min(
          (Date.now() - activeSession.startedAt) / 1000,
          (activeSession.endsAt - activeSession.startedAt) / 1000
        );
        const res = await submitAttempt({ slug, responses, timeSpent, timeTakenSeconds });
        const nextOutcome = { ...res, autoSubmitted };
        writeSaved(slug, { phase: "result", outcome: nextOutcome });
        setOutcome(nextOutcome);
        setPhase("result");
        window.scrollTo(0, 0);
      } catch {
        // Keep the saved attempt so the student can retry without losing answers.
        setError("We couldn't submit your test. Check your connection and try again.");
        const saved = readSaved(slug);
        if (saved?.phase === "exam" && saved.session) setSession(saved.session);
        setMountNo((n) => n + 1);
        setPhase("exam");
      }
    },
    [slug]
  );

  useEffect(() => {
    let active = true;
    getMockTest(slug)
      .then(async (m) => {
        if (!active) return;
        setMock(m);
        if (!m) return;
        document.title = `${m.title} | Free CAT Practice | TESTRIGHTNOW`;
        const saved = readSaved(slug);
        if (saved?.phase === "result") {
          setOutcome(saved.outcome);
          setPhase("result");
        } else if (saved?.phase === "exam" && saved.session) {
          const qs = await getAttemptQuestions(slug);
          if (!active) return;
          setQuestions(qs);
          setSession(saved.session);
          if (Date.now() >= saved.session.endsAt) {
            finish({ responses: saved.session.responses || {}, timeSpent: saved.session.timeSpent || {}, autoSubmitted: true }, saved.session);
          } else {
            setPhase("exam");
          }
        } else {
          setPhase("intro");
        }
      })
      .catch(() => active && setMock(null));
    return () => {
      active = false;
    };
  }, [slug, finish]);

  const start = async () => {
    setPhase("starting");
    setError(null);
    try {
      const qs = await getAttemptQuestions(slug);
      const now = Date.now();
      const newSession = { startedAt: now, endsAt: now + mock.durationSeconds * 1000, current: 0, responses: {}, visited: {}, marked: {}, timeSpent: {} };
      writeSaved(slug, { phase: "exam", session: newSession });
      setQuestions(qs);
      setSession(newSession);
      setOutcome(null);
      setPhase("exam");
    } catch {
      setError("We couldn't start the test. Please try again.");
      setPhase("intro");
    }
  };

  const persist = useCallback(
    (next) => {
      writeSaved(slug, { phase: "exam", session: next });
    },
    [slug]
  );

  const retake = () => {
    writeSaved(slug, null);
    setOutcome(null);
    setSession(null);
    setPhase("intro");
    window.scrollTo(0, 0);
  };

  if (mock === undefined) {
    return (
      <main className="flex min-h-screen items-center justify-center pt-24">
        <Loader2 size={28} className="animate-spin text-[#7542E8]" aria-label="Loading test" />
      </main>
    );
  }

  if (mock === null) {
    return (
      <main className="pt-16 sm:pt-[74px]">
        <div className="max-w-[720px] mx-auto px-4 sm:px-6 py-24 text-center">
          <h1 className="text-[28px] font-bold text-[#252E4B]">This test isn't available</h1>
          <p className="mt-3 text-[15.5px] text-[#252E4B]/65">The link may be incorrect, or the test may have been removed.</p>
          <Link
            to="/free-resources"
            className="mt-8 inline-flex h-12 items-center gap-2 rounded-xl bg-[#7542E8] px-6 text-[15px] font-bold text-white hover:bg-[#6331D8]"
          >
            Browse free tests <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </main>
    );
  }

  if ((phase === "exam" || phase === "submitting") && session && questions.length) {
    return (
      <>
        <ExamInterface
          key={`${session.startedAt}-${mountNo}`}
          mock={mock}
          questions={questions}
          session={session}
          onPersist={persist}
          onSubmit={(payload) => finish(payload, session)}
        />
        {phase === "submitting" && (
          <div className="fixed inset-0 z-[120] flex items-center justify-center bg-white/80" role="status">
            <div className="flex items-center gap-3 text-[15px] font-semibold text-[#252E4B]">
              <Loader2 size={22} className="animate-spin text-[#7542E8]" aria-hidden="true" /> Evaluating your answers…
            </div>
          </div>
        )}
        {error && phase === "exam" && (
          <div className="fixed bottom-24 left-1/2 z-[120] -translate-x-1/2 rounded-xl bg-[#252E4B] px-4 py-3 text-[14px] text-white shadow-xl" role="alert">
            {error}
          </div>
        )}
      </>
    );
  }

  if (phase === "result" && outcome) {
    return <ResultView mock={mock} outcome={outcome} isDemo={contentInfo.isDemo} demoNotice={contentInfo.notice} onRetake={retake} />;
  }

  // Intro / instructions
  return (
    <main className="pt-16 sm:pt-[74px] bg-[#F7F8FC] min-h-screen">
      <div className="max-w-[860px] mx-auto px-4 sm:px-6 py-10 sm:py-14">
        <Link to="/free-resources" className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#252E4B]/65 hover:text-[#7542E8]">
          <ArrowLeft size={15} aria-hidden="true" /> Free Resources
        </Link>

        <div className="mt-6 rounded-2xl border border-slate-200/80 bg-white p-6 sm:p-9">
          <div className="flex flex-wrap items-center gap-2">
            <SectionBadge section={mock.section} />
            <DifficultyBadge difficulty={mock.difficulty} />
          </div>
          <h1 className="mt-4 text-[30px] sm:text-[38px] font-bold tracking-tight text-[#252E4B]">{mock.title}</h1>
          <p className="mt-3 text-[16px] leading-relaxed text-[#252E4B]/70">{mock.description}</p>

          <dl className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-3">
            {[
              { label: "Duration", value: `${Math.round(mock.durationSeconds / 60)} minutes`, icon: Clock },
              { label: "Questions", value: mock.questionCount, icon: ListChecks },
              { label: "Section", value: SECTION_LABELS[mock.section] || mock.section },
              { label: "Question types", value: mock.questionTypes.map((t) => TYPE_LABELS[t].split(" (")[0]).join(", ") },
            ].map(({ label, value, icon: Icon }) => (
              <div key={label} className="rounded-xl bg-[#F7F8FC] px-4 py-3">
                <dt className="text-[12.5px] text-[#252E4B]/55">{label}</dt>
                <dd className="mt-0.5 flex items-center gap-1.5 text-[14.5px] font-semibold text-[#252E4B]">
                  {Icon && <Icon size={14} aria-hidden="true" />} {value}
                </dd>
              </div>
            ))}
          </dl>

          <h2 className="mt-8 text-[17px] font-bold text-[#252E4B]">Instructions</h2>
          <Instructions mock={mock} />

          {contentInfo.isDemo && <DemoNotice className="mt-6">{contentInfo.notice}</DemoNotice>}

          {error && (
            <p className="mt-6 rounded-xl bg-rose-50 px-4 py-3 text-[14px] text-rose-700" role="alert">
              {error}
            </p>
          )}

          <div className="mt-8 flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-[13px] text-[#252E4B]/55">No sign-up needed. The timer starts when you click Start Test.</p>
            <button
              type="button"
              onClick={start}
              disabled={phase === "starting"}
              className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-[#7542E8] px-7 text-[15px] font-bold text-white shadow-[0_6px_18px_rgba(117,66,232,0.24)] hover:bg-[#6331D8] disabled:opacity-70"
            >
              {phase === "starting" ? <Loader2 size={17} className="animate-spin" aria-hidden="true" /> : null}
              Start Test
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}
