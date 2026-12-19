import { useState } from "react";
import { CheckCircle2, Layers, Map, ListChecks } from "lucide-react";
import { GUIDED_STAGES } from "../../data/homepageData";
import { trackMarketingEvent, useSectionView } from "../../utils/analytics";

const GUIDED_VIEWS = [
  {
    id: "roadmap",
    label: "Guided Learning Roadmap",
    icon: Layers,
    image: "/images/app-screens/guided-learning-web.webp",
    alt: "TESTRIGHTNOW Guided Learning roadmap displaying sequential milestones and active focus",
    caption: "Follow a clear milestone progression from Getting Started through CAT Readiness with one-click Continue Learning.",
  },
  {
    id: "mastery-map",
    label: "My Mastery Map",
    icon: Map,
    image: "/images/app-screens/mastery-map-web.webp",
    alt: "TESTRIGHTNOW Mastery Map displaying preparation readiness, QA/DILR/VARC learning distribution, and Curriculum Explorer",
    caption: "Inspect your Preparation Readiness score, section coverage across QA, DILR & VARC, and topic-level mastery strength.",
  },
  {
    id: "session-activities",
    label: "Session & Activities",
    icon: ListChecks,
    image: "/images/app-screens/session-activities-web.webp",
    alt: "TESTRIGHTNOW Session Activities view displaying concepts, practice drills, and Day+2 spaced review",
    caption: "Every session breaks study time into concrete 5-to-15 minute activities covering concepts, drills, and spaced review checkpoints.",
  },
];

const HIERARCHY_STEPS = ["4 Stages", "Milestones & Missions", "Sessions", "Activities & Concepts", "Verified Completion"];

export default function GuidedLearningSection() {
  const [activeView, setActiveView] = useState(0);
  const sectionRef = useSectionView("feature_section_viewed", "Guided Learning", "Guided Learning & Mastery Map");
  const current = GUIDED_VIEWS[activeView];

  return (
    <section
      id="guided-learning"
      ref={sectionRef}
      className="scroll-mt-20 section-padding bg-[#F7F8FC] px-4 sm:px-6 lg:px-8 border-b border-slate-200/70"
    >
      <div className="max-w-[1240px] mx-auto">
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center">
          <span className="inline-block px-3.5 py-1.5 rounded-full bg-white border border-slate-200 text-[11.5px] font-bold uppercase tracking-wider text-[#7542E8]">
            Guided Learning &amp; Mastery Map
          </span>
          <h2 className="mt-4 text-[clamp(1.75rem,3.4vw,2.65rem)] font-black text-[#252E4B] tracking-[-0.02em] leading-[1.14]">
            Never Start Your Study Day{" "}
            <span className="text-[#7542E8]">Wondering What Comes Next.</span>
          </h2>
          <p className="mt-4 text-[15.5px] sm:text-[17px] text-[#475569] leading-[1.65]">
            Instead of deciding every morning which chapter or playlist to pick, follow an organized curriculum built from Foundation through CAT Readiness, where every session and concept is sequenced for you.
          </p>
        </div>

        {/* Clean Curriculum Hierarchy Strip */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-2 sm:gap-3">
          {HIERARCHY_STEPS.map((label, idx) => (
            <div key={label} className="flex items-center gap-2 sm:gap-3">
              <span className="px-3.5 py-1.5 rounded-xl bg-white border border-slate-200 text-[12.5px] font-bold text-[#252E4B] shadow-xs">
                {label}
              </span>
              {idx < HIERARCHY_STEPS.length - 1 && (
                <span aria-hidden="true" className="text-[#7542E8] font-bold text-sm">
                  →
                </span>
              )}
            </div>
          ))}
        </div>

        {/* Major Interactive Product Demonstration */}
        <div className="mt-10 bg-white rounded-3xl border border-slate-200/90 p-4 sm:p-8 shadow-[0_20px_50px_rgba(37,46,75,0.06)]">
          {/* View Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2 mb-6" role="tablist" aria-label="Guided Learning views">
            {GUIDED_VIEWS.map((view, idx) => {
              const Icon = view.icon;
              const isActive = idx === activeView;
              return (
                <button
                  key={view.id}
                  role="tab"
                  aria-selected={isActive}
                  type="button"
                  onClick={() => {
                    setActiveView(idx);
                    trackMarketingEvent("product_demo_interaction", "Guided Learning", view.label);
                  }}
                  className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-[13px] font-bold transition-all cursor-pointer ${
                    isActive
                      ? "bg-[#7542E8] text-white shadow-sm"
                      : "bg-[#F7F8FC] text-[#475569] hover:text-[#252E4B] border border-slate-200/80"
                  }`}
                >
                  <Icon size={15} aria-hidden="true" />
                  <span>{view.label}</span>
                </button>
              );
            })}
          </div>

          {/* Genuine Desktop Screenshot Frame */}
          <div className="rounded-2xl overflow-hidden border border-slate-200/90 bg-white shadow-md">
            <div className="h-9 bg-slate-50 border-b border-slate-200/70 px-4 flex items-center justify-between">
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="w-2.5 h-2.5 rounded-full bg-slate-300" />
                <span className="w-2.5 h-2.5 rounded-full bg-slate-300" />
                <span className="w-2.5 h-2.5 rounded-full bg-slate-300" />
              </div>
              <span className="text-[11.5px] font-semibold text-slate-500">
                {current.label} · Actual Student App
              </span>
              <div className="w-10" />
            </div>
            <div className="aspect-[16/8.2] sm:aspect-[16/7.8] bg-white flex items-center justify-center overflow-hidden">
              <img
                src={current.image}
                alt={current.alt}
                width="1200"
                height="580"
                loading="lazy"
                decoding="async"
                className="w-full h-full object-contain"
              />
            </div>
          </div>

          <p className="mt-4 text-center text-[13.5px] text-[#475569] max-w-2xl mx-auto leading-relaxed">
            {current.caption}
          </p>
        </div>

        {/* 4 Progressive Stages Grid */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {GUIDED_STAGES.map((item) => (
            <div
              key={item.stage}
              className="bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span
                    className="text-[11px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-lg"
                    style={{ backgroundColor: `${item.accent}14`, color: item.accent }}
                  >
                    {item.stage}
                  </span>
                  <CheckCircle2 size={16} style={{ color: item.accent }} aria-hidden="true" />
                </div>
                <h3 className="text-[17px] font-extrabold text-[#252E4B]">{item.name}</h3>
                <p className="text-[12px] font-semibold text-[#64748B] mt-0.5">{item.milestones}</p>
                <p className="mt-3 text-[13.5px] text-[#475569] leading-relaxed">{item.focus}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
