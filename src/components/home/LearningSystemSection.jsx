import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { LEARNING_SYSTEM_STAGES } from "../../data/homepageData";
import { trackMarketingEvent, useSectionView } from "../../utils/analytics";

export default function LearningSystemSection({ onStartFree }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const sectionRef = useSectionView("feature_section_viewed", "Learning System", "7-Stage Pathway");
  const activeStage = LEARNING_SYSTEM_STAGES[activeIdx];

  const handleSelect = (idx, title) => {
    setActiveIdx(idx);
    trackMarketingEvent("learning_system_stage_clicked", "Learning System", title);
  };

  return (
    <section
      id="how-it-works"
      ref={sectionRef}
      className="scroll-mt-20 section-padding bg-white px-4 sm:px-6 lg:px-8 border-b border-slate-100"
    >
      <div className="max-w-[1240px] mx-auto">
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center">
          <span className="inline-block px-3.5 py-1.5 rounded-full bg-[#F5F3FF] border border-[#DDD6FE] text-[11.5px] font-bold uppercase tracking-wider text-[#7542E8]">
            The TESTRIGHTNOW Learning System
          </span>
          <h2 className="mt-4 text-[clamp(1.75rem,3.4vw,2.65rem)] font-black text-[#252E4B] tracking-[-0.02em] leading-[1.14]">
            Know What To Study.{" "}
            <span className="text-[#7542E8]">Every Single Day.</span>
          </h2>
          <p className="mt-4 text-[15.5px] sm:text-[17px] text-[#475569] leading-[1.65]">
            Seven connected stages working together so your daily effort compounds into measurable CAT readiness.
          </p>
        </div>

        {/* Connected Pathway Layout */}
        <div className="mt-11 sm:mt-14 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left: 7-Stage Vertical Connected Pathway */}
          <div className="lg:col-span-5 relative">
            {/* Vertical connector line */}
            <div
              aria-hidden="true"
              className="hidden sm:block absolute left-[23px] top-6 bottom-6 w-[2px] bg-slate-200/90"
            />

            <div className="space-y-2.5" role="tablist" aria-label="7 stages of the TESTRIGHTNOW learning system">
              {LEARNING_SYSTEM_STAGES.map((stage, idx) => {
                const isActive = idx === activeIdx;
                return (
                  <button
                    key={stage.step}
                    role="tab"
                    aria-selected={isActive}
                    type="button"
                    onClick={() => handleSelect(idx, stage.title)}
                    className={`relative w-full text-left rounded-2xl p-4 sm:pl-4 sm:pr-5 transition-all flex items-start gap-4 cursor-pointer border ${
                      isActive
                        ? "bg-[#F5F3FF] border-[#7542E8]/40 shadow-[0_8px_24px_rgba(117,66,232,0.08)]"
                        : "bg-white border-slate-200/70 hover:bg-[#F7F8FC] hover:border-slate-300"
                    }`}
                  >
                    <div
                      className={`relative z-10 w-9 h-9 rounded-xl flex items-center justify-center text-[12px] font-black shrink-0 transition-colors ${
                        isActive
                          ? "bg-[#7542E8] text-white shadow-sm"
                          : "bg-[#F7F8FC] text-[#252E4B] border border-slate-200"
                      }`}
                    >
                      {stage.step}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <h3
                          className={`text-[15px] font-bold leading-snug ${
                            isActive ? "text-[#7542E8]" : "text-[#252E4B]"
                          }`}
                        >
                          {stage.title}
                        </h3>
                        <span className="text-[11px] font-semibold text-slate-400 shrink-0 hidden sm:inline">
                          {stage.shortLabel}
                        </span>
                      </div>
                      <p className="mt-1 text-[13px] text-[#475569] leading-relaxed">
                        {stage.benefit}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Live Genuine App Visual for Selected Stage */}
          <div className="lg:col-span-7 lg:sticky lg:top-24">
            <div className="rounded-3xl bg-[#F7F8FC] border border-slate-200/80 p-5 sm:p-8 shadow-[0_16px_48px_rgba(37,46,75,0.06)]">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#7542E8]">
                    Step {activeStage.step} of 07 · {activeStage.shortLabel}
                  </span>
                  <h3 className="text-[20px] sm:text-[24px] font-extrabold text-[#252E4B] tracking-tight mt-0.5">
                    {activeStage.title}
                  </h3>
                </div>
                <span className="px-3 py-1 rounded-full bg-white border border-slate-200 text-[11.5px] font-semibold text-[#475569]">
                  Actual Student App Screen
                </span>
              </div>

              {/* Screenshot Stage */}
              <div className="flex items-center justify-center">
                {activeStage.imageType === "mobile" ? (
                  <div className="w-[240px] sm:w-[270px] rounded-[30px] border-[6px] border-[#252E4B] bg-[#252E4B] shadow-2xl overflow-hidden">
                    <div className="aspect-[9/19] bg-white overflow-hidden">
                      <img
                        src={activeStage.image}
                        alt={activeStage.alt}
                        width="540"
                        height="1140"
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover object-top"
                      />
                    </div>
                  </div>
                ) : (
                  <div className="w-full rounded-2xl overflow-hidden bg-white border border-slate-200/90 shadow-lg">
                    <div className="h-8 bg-slate-50 border-b border-slate-200/70 px-3.5 flex items-center justify-between">
                      <div className="flex items-center gap-1.5" aria-hidden="true">
                        <span className="w-2.5 h-2.5 rounded-full bg-slate-300" />
                        <span className="w-2.5 h-2.5 rounded-full bg-slate-300" />
                        <span className="w-2.5 h-2.5 rounded-full bg-slate-300" />
                      </div>
                      <span className="text-[11px] font-semibold text-slate-500">
                        TESTRIGHTNOW Student App
                      </span>
                      <div className="w-8" />
                    </div>
                    <div className="aspect-[16/10] bg-white flex items-center justify-center overflow-hidden">
                      <img
                        src={activeStage.image}
                        alt={activeStage.alt}
                        width="1200"
                        height="750"
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-contain"
                      />
                    </div>
                  </div>
                )}
              </div>

              <div className="mt-6 pt-5 border-t border-slate-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <p className="text-[13.5px] text-[#475569] leading-relaxed max-w-md">
                  {activeStage.benefit}
                </p>
                <button
                  type="button"
                  onClick={() => onStartFree("Learning System")}
                  className="shrink-0 inline-flex items-center justify-center gap-2 h-11 px-5 rounded-xl bg-[#7542E8] hover:bg-[#6331D8] text-white text-[13.5px] font-bold shadow-sm transition-all cursor-pointer"
                >
                  <span>Start Free</span>
                  <ArrowRight size={15} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
