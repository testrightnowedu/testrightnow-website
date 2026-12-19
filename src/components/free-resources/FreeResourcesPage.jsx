import { useEffect, useState } from "react";
import { Timer, BookOpenCheck, Check } from "lucide-react";
import MockTestCard from "./MockTestCard";
import DailyChallengeCard from "./DailyChallengeCard";
import PyqLibrary from "./PyqLibrary";
import { DemoNotice } from "./shared";
import { listMockTests, listPyqItems, contentInfo, freeResourcesFeatures } from "../../services/freeResourcesService";

const ALL_TABS = [
  { id: "quick-mocks", label: "Mock tests", short: "Mocks", icon: Timer },
  { id: "previous-year-questions", label: "Previous year questions", short: "PYQs", icon: BookOpenCheck, feature: "pyqLibrary" },
];
const TABS = ALL_TABS.filter((t) => !t.feature || freeResourcesFeatures[t.feature]);
const SHOW_PYQS = TABS.some((t) => t.id === "previous-year-questions");

const HIGHLIGHTS = ["CAT-style exam screen", "Instant scoring & solutions", "No sign-up needed"];

const tabFromHash = () => {
  const hash = window.location.hash.slice(1);
  return TABS.some((t) => t.id === hash) ? hash : TABS[0].id;
};

function EmptyState({ title, text }) {
  return (
    <div className="rounded-2xl border border-dashed border-slate-200 px-6 py-12 text-center">
      <p className="text-[15px] font-semibold text-[#252E4B]">{title}</p>
      <p className="mt-1 text-[14px] text-[#252E4B]/60">{text}</p>
    </div>
  );
}

export default function FreeResourcesPage() {
  const [state, setState] = useState({ loading: true, error: null, mocks: [], daily: null, pyqs: [] });
  const [tab, setTab] = useState(tabFromHash);

  useEffect(() => {
    document.title = "Free CAT Mock Tests & Practice | TESTRIGHTNOW";
    let active = true;
    Promise.all([listMockTests({ kind: "quick" }), listMockTests({ kind: "daily" }), SHOW_PYQS ? listPyqItems() : []])
      .then(([mocks, daily, pyqs]) => {
        if (active) setState({ loading: false, error: null, mocks, daily: daily[0] || null, pyqs });
      })
      .catch(() => {
        if (active) setState((s) => ({ ...s, loading: false, error: "We couldn't load the free resources. Please refresh the page." }));
      });
    const onHash = () => setTab(tabFromHash());
    window.addEventListener("hashchange", onHash);
    return () => {
      active = false;
      window.removeEventListener("hashchange", onHash);
    };
  }, []);

  const selectTab = (id) => {
    setTab(id);
    window.history.replaceState(null, "", `#${id}`);
  };

  return (
    <main className="pt-16 sm:pt-[74px] bg-[#F7F8FC] min-h-screen">
      {/* Hero */}
      <section className="bg-white border-b border-slate-100">
        <div className="max-w-[1080px] mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-10 sm:pt-16 sm:pb-12 text-center">
          <p className="text-[12.5px] font-semibold uppercase tracking-[0.16em] text-[#7542E8]">Free Resources</p>
          <h1 className="mt-3 text-[34px] leading-[1.1] sm:text-[46px] font-bold tracking-[-0.03em] text-[#252E4B]">
            Practice. Evaluate. Improve.
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-[16px] sm:text-[17px] leading-relaxed text-[#252E4B]/65">
            {SHOW_PYQS
              ? "Free CAT mock tests and previous-year questions, with a real exam-style interface."
              : "Free CAT-style mock tests with a real exam-style interface."}
          </p>
          <ul className="mt-6 flex flex-wrap justify-center gap-x-6 gap-y-2 text-[13.5px] font-medium text-[#252E4B]/70">
            {HIGHLIGHTS.map((h) => (
              <li key={h} className="flex items-center gap-1.5">
                <Check size={15} className="text-[#7542E8]" aria-hidden="true" /> {h}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <div className="max-w-[1080px] mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        {/* Daily challenge banner */}
        {state.loading ? (
          <div className="h-[92px] rounded-2xl bg-white animate-pulse" aria-hidden="true" />
        ) : (
          state.daily && <DailyChallengeCard challenge={state.daily} />
        )}

        {/* Tabs (shown only when there is more than one resource type) */}
        {TABS.length > 1 && (
        <div
          role="tablist"
          aria-label="Free resources"
          className="mt-8"
        >
          <div className="inline-flex w-full sm:w-auto rounded-xl bg-white p-1 shadow-[0_1px_2px_rgba(37,46,75,0.06)] ring-1 ring-slate-200/70">
            {TABS.map(({ id, label, short, icon: Icon }) => {
              const active = tab === id;
              return (
                <button
                  key={id}
                  id={`tab-${id}`}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  aria-controls={id}
                  onClick={() => selectTab(id)}
                  className={`flex flex-1 sm:flex-none h-10 items-center justify-center gap-2 rounded-lg px-4 text-[14px] font-semibold transition-colors ${
                    active ? "bg-[#252E4B] text-white" : "text-[#252E4B]/65 hover:text-[#252E4B]"
                  }`}
                >
                  <Icon size={16} aria-hidden="true" />
                  <span className="sm:hidden">{short}</span>
                  <span className="hidden sm:inline">{label}</span>
                </button>
              );
            })}
          </div>
        </div>
        )}

        {contentInfo.isDemo && <DemoNotice className={TABS.length > 1 ? "mt-4" : "mt-8"}>{contentInfo.notice}</DemoNotice>}

        {state.error ? (
          <div className="mt-6">
            <EmptyState title="Something went wrong" text={state.error} />
          </div>
        ) : tab === "quick-mocks" || !SHOW_PYQS ? (
          <section id="quick-mocks" role="tabpanel" aria-labelledby="tab-quick-mocks" className="mt-6">
            {!SHOW_PYQS && <h2 className="text-[20px] font-bold tracking-tight text-[#252E4B]">Quick mock tests</h2>}
            <p className={`${SHOW_PYQS ? "" : "mt-1 "}text-[14px] text-[#252E4B]/60`}>
              Timed tests with CAT marking: +3 correct, −1 wrong MCQ, no negative marks for TITA.
            </p>
            <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {state.loading
                ? [0, 1, 2].map((i) => <div key={i} className="h-[190px] rounded-2xl bg-white animate-pulse" aria-hidden="true" />)
                : state.mocks.map((mock) => <MockTestCard key={mock.slug} mock={mock} />)}
            </div>
            {!state.loading && state.mocks.length === 0 && (
              <EmptyState title="No quick tests published yet" text="New tests are added regularly. Check back soon." />
            )}
          </section>
        ) : (
          <section id="previous-year-questions" role="tabpanel" aria-labelledby="tab-previous-year-questions" className="mt-6">
            {state.loading ? (
              <div className="h-48 rounded-2xl bg-white animate-pulse" aria-hidden="true" />
            ) : state.pyqs.length === 0 ? (
              <EmptyState title="No questions published yet" text="Previous-year questions will appear here soon." />
            ) : (
              <PyqLibrary items={state.pyqs} />
            )}
          </section>
        )}
      </div>
    </main>
  );
}
