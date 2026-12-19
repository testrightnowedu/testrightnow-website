import { useEffect, useState } from "react";
import { Timer, BookOpenCheck, CalendarCheck, MonitorCheck, ClipboardList, UserCheck } from "lucide-react";
import MockTestCard from "./MockTestCard";
import DailyChallengeCard from "./DailyChallengeCard";
import PyqLibrary from "./PyqLibrary";
import { DemoNotice } from "./shared";
import { listMockTests, listPyqItems, contentInfo } from "../../services/freeResourcesService";

const JUMP_LINKS = [
  { id: "quick-mocks", label: "Quick Mock Tests", icon: Timer },
  { id: "previous-year-questions", label: "Previous Year Questions", icon: BookOpenCheck },
  { id: "daily-challenge", label: "Daily Challenge", icon: CalendarCheck },
];

const FEATURES = [
  { icon: MonitorCheck, title: "Real exam interface", text: "Timer, question palette and mark-for-review, laid out like the CAT screen." },
  { icon: ClipboardList, title: "Instant evaluation", text: "CAT marking with negative marks, accuracy and question-wise solutions." },
  { icon: UserCheck, title: "No sign-up needed", text: "Open a test and start. Your result appears as soon as you submit." },
];

function SectionHeading({ eyebrow, title, text }) {
  return (
    <div className="max-w-2xl">
      <p className="text-[13px] font-semibold uppercase tracking-[0.14em] text-[#7542E8]">{eyebrow}</p>
      <h2 className="mt-2 text-[28px] sm:text-[34px] font-bold tracking-tight text-[#252E4B]">{title}</h2>
      {text && <p className="mt-3 text-[15.5px] leading-relaxed text-[#252E4B]/65">{text}</p>}
    </div>
  );
}

function EmptyState({ title, text }) {
  return (
    <div className="rounded-2xl border border-dashed border-slate-200 px-6 py-12 text-center">
      <p className="text-[15px] font-semibold text-[#252E4B]">{title}</p>
      <p className="mt-1 text-[14px] text-[#252E4B]/60">{text}</p>
    </div>
  );
}

function CardSkeleton() {
  return <div className="h-[290px] rounded-2xl bg-[#F7F8FC] animate-pulse" aria-hidden="true" />;
}

export default function FreeResourcesPage() {
  const [state, setState] = useState({ loading: true, error: null, mocks: [], daily: null, pyqs: [] });

  useEffect(() => {
    document.title = "Free CAT Mock Tests & Practice | TESTRIGHTNOW";
    let active = true;
    Promise.all([listMockTests({ kind: "quick" }), listMockTests({ kind: "daily" }), listPyqItems()])
      .then(([mocks, daily, pyqs]) => {
        if (!active) return;
        setState({ loading: false, error: null, mocks, daily: daily[0] || null, pyqs });
        const hashId = window.location.hash.slice(1);
        if (hashId) requestAnimationFrame(() => document.getElementById(hashId)?.scrollIntoView({ block: "start" }));
      })
      .catch(() => {
        if (active) setState((s) => ({ ...s, loading: false, error: "We couldn't load the free resources. Please refresh the page." }));
      });
    return () => {
      active = false;
    };
  }, []);

  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });

  return (
    <main className="pt-16 sm:pt-[74px]">
      {/* Hero */}
      <section className="border-b border-slate-100">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-12 sm:pt-20 sm:pb-16">
          <p className="text-[13px] font-semibold uppercase tracking-[0.16em] text-[#7542E8]">Free Resources</p>
          <h1 className="mt-4 max-w-3xl text-[40px] leading-[1.05] sm:text-[56px] lg:text-[64px] font-bold tracking-[-0.03em] text-[#252E4B]">
            Practice. Evaluate. Improve.
          </h1>
          <p className="mt-5 max-w-2xl text-[17px] sm:text-[19px] leading-relaxed text-[#252E4B]/70">
            Access free CAT previous-year questions and real exam-style practice tests. Start improving your preparation today.
          </p>
          <div className="mt-8 flex flex-wrap gap-2.5">
            {JUMP_LINKS.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                type="button"
                onClick={() => scrollTo(id)}
                className="inline-flex h-11 items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 text-[14px] font-semibold text-[#252E4B] transition-colors hover:border-[#7542E8] hover:text-[#7542E8]"
              >
                <Icon size={16} aria-hidden="true" /> {label}
              </button>
            ))}
          </div>

          <ul className="mt-12 grid gap-6 sm:grid-cols-3">
            {FEATURES.map(({ icon: Icon, title, text }) => (
              <li key={title} className="flex gap-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F5F3FF] text-[#7542E8]">
                  <Icon size={19} aria-hidden="true" />
                </span>
                <div>
                  <p className="text-[15px] font-semibold text-[#252E4B]">{title}</p>
                  <p className="mt-1 text-[14px] leading-relaxed text-[#252E4B]/60">{text}</p>
                </div>
              </li>
            ))}
          </ul>

          {contentInfo.isDemo && <DemoNotice className="mt-10 max-w-3xl">{contentInfo.notice}</DemoNotice>}
        </div>
      </section>

      {state.error && (
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 pt-10">
          <EmptyState title="Something went wrong" text={state.error} />
        </div>
      )}

      {/* A. Quick CAT Mock Tests */}
      <section id="quick-mocks" className="scroll-mt-24 py-16 sm:py-20">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Quick CAT Mock Tests"
            title="Short tests. Real exam conditions."
            text="Each test runs on a CAT-style screen with a countdown timer, question palette and CAT marking (+3 for correct, −1 for a wrong MCQ, no negative marks for TITA)."
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {state.loading
              ? [0, 1, 2].map((i) => <CardSkeleton key={i} />)
              : state.mocks.map((mock, i) => <MockTestCard key={mock.slug} mock={mock} featured={i === 0} />)}
          </div>
          {!state.loading && !state.error && state.mocks.length === 0 && (
            <EmptyState title="No quick tests published yet" text="New tests are added regularly. Check back soon." />
          )}
        </div>
      </section>

      {/* B. CAT Previous Year Questions */}
      <section id="previous-year-questions" className="scroll-mt-24 border-t border-slate-100 bg-white py-16 sm:py-20">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="CAT Previous Year Questions"
            title="Learn from the exam itself."
            text="Filter by year, slot, section and topic. Try each question first, then open the answer and the full solution."
          />
          {contentInfo.isDemo && (
            <DemoNotice className="mt-6 max-w-3xl">
              Preview only: the questions below are demonstration questions, and their year and slot labels exist only to show
              how the filters work. Actual previous-year questions will appear here once they are published.
            </DemoNotice>
          )}
          <div className="mt-8">
            {state.loading ? (
              <div className="h-48 rounded-2xl bg-[#F7F8FC] animate-pulse" aria-hidden="true" />
            ) : state.pyqs.length === 0 ? (
              <EmptyState title="No questions published yet" text="Previous-year questions will appear here soon." />
            ) : (
              <PyqLibrary items={state.pyqs} />
            )}
          </div>
        </div>
      </section>

      {/* C. Daily CAT Challenge */}
      <section id="daily-challenge" className="scroll-mt-24 border-t border-slate-100 bg-[#F7F8FC] py-16 sm:py-20">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Daily CAT Challenge"
            title="A few minutes, every day."
            text="A small timed set to keep your problem-solving sharp between full study sessions."
          />
          <div className="mt-10">
            {state.loading ? (
              <div className="h-56 rounded-2xl bg-white animate-pulse" aria-hidden="true" />
            ) : state.daily ? (
              <DailyChallengeCard challenge={state.daily} />
            ) : (
              <EmptyState title="No challenge today" text="Today's challenge hasn't been published yet. Check back later." />
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
