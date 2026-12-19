import { BookOpenCheck, RefreshCw, SlidersHorizontal, LineChart, CheckCircle2 } from "lucide-react";
import { useSectionView } from "../../utils/analytics";

const SECTIONS = [
  {
    code: "QA",
    title: "Quantitative Aptitude",
    detail: "Arithmetic, Algebra, Number System, Geometry & Modern Math sequenced by exam weightage.",
  },
  {
    code: "VARC",
    title: "Verbal Ability & RC",
    detail: "Reading Comprehension passages, Para-Jumbles, Odd Sentence Out & Summary drills.",
  },
  {
    code: "DILR",
    title: "Data Interpretation & LR",
    detail: "Tables, Charts, Arrangements, Games & Tournaments, and multi-condition logical sets.",
  },
];

const CAPABILITIES = [
  {
    icon: SlidersHorizontal,
    title: "Level → Topic → Subtopic → Activity",
    description: "Navigate effortlessly to any section or subtopic whenever you want targeted practice beyond your daily session.",
  },
  {
    icon: BookOpenCheck,
    title: "Clear Explanations After Every Question",
    description: "Review step-by-step solutions immediately so mistakes become conceptual breakthroughs instead of repeated errors.",
  },
  {
    icon: RefreshCw,
    title: "Intelligent Spaced Revision",
    description: "Scheduled revision prompts bring older concepts back into your study flow before memory decay sets in.",
  },
  {
    icon: LineChart,
    title: "Accuracy, Time & Mock Diagnostics",
    description: "Inspect sectional balance, time distribution, top strengths, and focus areas after every mock test.",
  },
];

export default function PracticeRevisionSection() {
  const sectionRef = useSectionView("feature_section_viewed", "Practice & Revision", "Smart Practice & Mock Analysis");

  return (
    <section
      id="practice-revision"
      ref={sectionRef}
      className="scroll-mt-20 section-padding bg-white px-4 sm:px-6 lg:px-8 border-b border-slate-100"
    >
      <div className="max-w-[1240px] mx-auto">
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center">
          <span className="inline-block px-3.5 py-1.5 rounded-full bg-[#F5F3FF] border border-[#DDD6FE] text-[11.5px] font-bold uppercase tracking-wider text-[#7542E8]">
            Smart Practice &amp; Intelligent Revision
          </span>
          <h2 className="mt-4 text-[clamp(1.75rem,3.4vw,2.65rem)] font-black text-[#252E4B] tracking-[-0.02em] leading-[1.14]">
            Don&apos;t Just Practise More.{" "}
            <span className="text-[#7542E8]">Practise With a Purpose.</span>
          </h2>
          <p className="mt-4 text-[15.5px] sm:text-[17px] text-[#475569] leading-[1.65]">
            Combine structured concept practice across QA, VARC, and DILR with automated revision and clear mock diagnostics so every hour moves your preparation forward.
          </p>
        </div>

        {/* QA / VARC / DILR Strip */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-4">
          {SECTIONS.map((sec) => (
            <div
              key={sec.code}
              className="rounded-2xl bg-[#F7F8FC] border border-slate-200/80 p-5 flex items-start gap-4"
            >
              <div className="w-12 h-12 rounded-xl bg-[#252E4B] text-white text-[13px] font-black flex items-center justify-center shrink-0">
                {sec.code}
              </div>
              <div>
                <h3 className="text-[15.5px] font-bold text-[#252E4B]">{sec.title}</h3>
                <p className="mt-1 text-[13px] text-[#475569] leading-relaxed">{sec.detail}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Dual Product Showcase: Timed Test Interface + Deep Mock Analytics */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left: Capabilities List */}
          <div className="lg:col-span-5 space-y-4">
            {CAPABILITIES.map((cap) => {
              const Icon = cap.icon;
              return (
                <div
                  key={cap.title}
                  className="rounded-2xl border border-slate-200/80 bg-white p-5 hover:border-[#DDD6FE] transition-colors"
                >
                  <div className="flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-[#F5F3FF] text-[#7542E8] flex items-center justify-center shrink-0">
                      <Icon size={18} aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="text-[15px] font-bold text-[#252E4B]">{cap.title}</h3>
                      <p className="mt-1 text-[13.5px] text-[#475569] leading-relaxed">
                        {cap.description}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}

            <div className="flex items-center gap-2.5 px-4 py-3 rounded-xl bg-[#F7F8FC] border border-slate-200/70 text-[12.5px] text-[#475569]">
              <CheckCircle2 size={16} className="text-emerald-600 shrink-0" aria-hidden="true" />
              <span>Focused on verifiable accuracy and time habits, never unrealistic percentile promises.</span>
            </div>
          </div>

          {/* Right: Genuine Practice & Mock Analysis Visuals */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-12 gap-5 items-center">
            {/* Desktop Timed Practice / Mock Player */}
            <div className="sm:col-span-7 rounded-2xl bg-[#F7F8FC] border border-slate-200/90 p-3.5 shadow-sm">
              <div className="rounded-xl overflow-hidden border border-slate-200 bg-white">
                <div className="h-7 bg-slate-50 border-b border-slate-200/70 px-3 flex items-center justify-between">
                  <span className="text-[10.5px] font-bold text-[#252E4B]">Timed Practice &amp; Mock Player</span>
                  <span className="text-[10px] font-semibold text-[#7542E8]">CAT Interface</span>
                </div>
                <div className="aspect-[16/9.5] bg-white flex items-center justify-center overflow-hidden">
                  <img
                    src="/images/app-screens/mock-test-web.webp"
                    alt="TESTRIGHTNOW timed MCQ practice interface with question palette and countdown timer"
                    width="1024"
                    height="485"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-contain"
                  />
                </div>
              </div>
              <p className="mt-2.5 text-[12px] text-[#64748B] px-1">
                Clean exam-style question palette, live timer, mark-for-review, and distraction-free solving.
              </p>
            </div>

            {/* Mobile Mock Analysis Visual */}
            <div className="sm:col-span-5 flex flex-col items-center">
              <div className="w-full max-w-[260px] rounded-2xl overflow-hidden border border-slate-200/90 bg-white shadow-md">
                <div className="aspect-[9/16] bg-[#F7F8FC] overflow-hidden">
                  <img
                    src="/images/app-screens/android-analytics.webp"
                    alt="TESTRIGHTNOW Mock Test Analytics showing sectional performance, time analysis, and weak topics"
                    width="600"
                    height="1334"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              </div>
              <p className="mt-2.5 text-[12px] text-[#64748B] text-center">
                Sectional performance, time split &amp; weak-area diagnostics.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
