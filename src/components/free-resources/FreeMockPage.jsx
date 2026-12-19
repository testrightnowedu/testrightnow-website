import { useCallback, useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowRight, ArrowLeft, Loader2 } from "lucide-react";
import ExamInterface from "./ExamInterface";
import ResultView from "./ResultView";
import { DemoNotice } from "./shared";
import { SECTION_LABELS } from "./examConstants";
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

function beforeYouStart(mock) {
  const scheme = mock.markingScheme;
  const hasMsq = mock.questionTypes.includes("MSQ");
  return [
    `+${scheme.correct} for a correct answer, −${scheme.incorrectMcq} for a wrong ${hasMsq ? "MCQ or multiple-select" : "MCQ"} answer, no negative marks for TITA.`,
    "The timer starts when you begin and the test submits itself at zero.",
    "Use the question palette to jump between questions or mark them for review.",
  ];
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
  const minutes = Math.round(mock.durationSeconds / 60);
  return (
    <main className="pt-16 sm:pt-[74px] bg-white min-h-screen">
      <div className="max-w-[640px] mx-auto px-5 sm:px-6 py-12 sm:py-20">
        <Link to="/free-resources" className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[#252E4B]/55 hover:text-[#7542E8]">
          <ArrowLeft size={15} aria-hidden="true" /> Free Resources
        </Link>

        <p className="mt-10 text-[13px] font-semibold uppercase tracking-[0.14em] text-[#7542E8]">
          {contentInfo.isDemo ? "Demo test · " : ""}
          {SECTION_LABELS[mock.section] || mock.section}
        </p>
        <h1 className="mt-3 text-[36px] sm:text-[48px] font-bold leading-[1.08] tracking-[-0.025em] text-[#252E4B]">{mock.title}</h1>
        <p className="mt-4 text-[17px] leading-relaxed text-[#252E4B]/60">{mock.description}</p>

        <dl className="mt-10 grid grid-cols-3 divide-x divide-slate-200 border-y border-slate-200 py-5">
          {[
            ["Duration", `${minutes} min`],
            ["Questions", mock.questionCount],
            ["Level", mock.difficulty],
          ].map(([label, value]) => (
            <div key={label} className="px-3 text-center">
              <dt className="text-[12.5px] text-[#252E4B]/50">{label}</dt>
              <dd className="mt-1 text-[18px] font-semibold text-[#252E4B]">{value}</dd>
            </div>
          ))}
        </dl>

        <h2 className="mt-10 text-[16px] font-semibold text-[#252E4B]">Before you start</h2>
        <ul className="mt-4 space-y-3 text-[15px] leading-relaxed text-[#252E4B]/70">
          {beforeYouStart(mock).map((text) => (
            <li key={text} className="flex gap-3">
              <span className="mt-[10px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#7542E8]/60" aria-hidden="true" />
              <span>{text}</span>
            </li>
          ))}
        </ul>

        {error && (
          <p className="mt-8 rounded-xl bg-rose-50 px-4 py-3 text-[14px] text-rose-700" role="alert">
            {error}
          </p>
        )}

        <button
          type="button"
          onClick={start}
          disabled={phase === "starting"}
          className="mt-10 inline-flex h-14 w-full items-center justify-center gap-2 rounded-full bg-[#7542E8] text-[16px] font-semibold text-white shadow-[0_8px_24px_rgba(117,66,232,0.22)] transition-colors hover:bg-[#6331D8] disabled:opacity-70"
        >
          {phase === "starting" ? <Loader2 size={18} className="animate-spin" aria-hidden="true" /> : null}
          Start Test
        </button>
        <p className="mt-3 text-center text-[13px] text-[#252E4B]/50">Free · No sign-up needed</p>

        {contentInfo.isDemo && <DemoNotice quiet className="mt-12">{contentInfo.notice}</DemoNotice>}
      </div>
    </main>
  );
}
