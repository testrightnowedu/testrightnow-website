import { useState } from "react";
import { ArrowRight, CheckCircle2, GraduationCap, PlayCircle, Sparkles } from "lucide-react";
import { HERO_APP_VIEWS } from "../../data/homepageData";
import { trackMarketingEvent } from "../../utils/analytics";

const HERO_PILLARS = [
  "Daily Study Planner",
  "Guided Learning",
  "Smart Practice",
  "Intelligent Revision",
  "Mock Analysis",
  "Personalized Self-Rewards",
];

export default function HeroSection({ onStartFree, onSeeHowItWorks }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const currentView = HERO_APP_VIEWS[activeIndex];

  const handleTabSelect = (idx, label) => {
    setActiveIndex(idx);
    trackMarketingEvent("product_demo_interaction", "Hero Showcase", label);
  };

  return (
    <section className="relative bg-white pt-24 pb-14 sm:pt-28 sm:pb-20 lg:pt-32 lg:pb-24 px-4 sm:px-6 lg:px-8 border-b border-slate-100 overflow-x-clip">
      {/* Subtle Apple-like ambient wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[960px] h-[420px] rounded-full opacity-55 blur-3xl"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(117, 66, 232, 0.09) 0%, rgba(247, 248, 252, 0) 70%)",
        }}
      />

      <div className="relative z-10 max-w-[1240px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column — Copy & CTAs (Always first on mobile!) */}
          <div className="lg:col-span-6 text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F5F3FF] border border-[#DDD6FE] mb-5">
              <Sparkles size={13} className="text-[#7542E8]" aria-hidden="true" />
              <span className="text-[11.5px] font-bold tracking-wide uppercase text-[#7542E8]">
                CAT 2027 Guided Preparation System
              </span>
            </div>

            <h1 className="text-[clamp(2rem,4.4vw,3.35rem)] font-black text-[#252E4B] leading-[1.08] tracking-[-0.025em]">
              Stop Wondering What To Study Next.
            </h1>

            <p className="mt-3 text-[clamp(1.05rem,1.9vw,1.35rem)] font-bold text-[#7542E8] tracking-[-0.01em]">
              Your CAT Preparation. Planned. Guided. Rewarded.
            </p>

            <p className="mt-4 text-[15.5px] sm:text-[17px] text-[#475569] leading-[1.65] max-w-[540px]">
              A structured CAT preparation system that tells you what to learn, what to practise, when to revise and how to improve, every single day.
            </p>

            {/* 6 Core Capabilities */}
            <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 gap-x-4 gap-y-2.5 max-w-[540px]">
              {HERO_PILLARS.map((item) => (
                <div key={item} className="flex items-center gap-2">
                  <CheckCircle2 size={15} className="text-[#7542E8] shrink-0" aria-hidden="true" />
                  <span className="text-[13px] font-semibold text-[#252E4B]">{item}</span>
                </div>
              ))}
            </div>

            {/* CTAs */}
            <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
              <button
                type="button"
                onClick={() => onStartFree("Hero")}
                className="h-12 sm:h-[52px] px-7 rounded-xl bg-[#7542E8] hover:bg-[#6331D8] text-white text-[15px] font-bold shadow-[0_8px_24px_rgba(117,66,232,0.28)] hover:shadow-[0_10px_28px_rgba(117,66,232,0.36)] active:scale-[0.98] transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Start Free</span>
                <ArrowRight size={17} />
              </button>

              <button
                type="button"
                onClick={() => {
                  trackMarketingEvent("hero_secondary_cta_clicked", "Hero", "See How It Works");
                  onSeeHowItWorks();
                }}
                className="h-12 sm:h-[52px] px-6 rounded-xl bg-white hover:bg-[#F7F8FC] border border-slate-200 text-[#252E4B] text-[15px] font-semibold transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <PlayCircle size={18} className="text-[#7542E8]" />
                <span>See How It Works</span>
              </button>
            </div>

            {/* Founder Credibility Callout */}
            <div className="mt-7 pt-5 border-t border-slate-100">
              <div className="inline-flex flex-wrap items-center gap-3 px-4 py-2.5 rounded-2xl bg-[#F7F8FC] border border-slate-200/90">
                <div className="w-8 h-8 rounded-xl bg-[#252E4B] text-white flex items-center justify-center shrink-0">
                  <GraduationCap size={16} aria-hidden="true" />
                </div>
                <div className="text-left">
                  <p className="text-[13px] font-extrabold text-[#252E4B] leading-tight">
                    Built by IIM Indore &amp; IIM Ahmedabad Alumni
                  </p>
                  <p className="text-[11.5px] font-medium text-[#64748B] mt-0.5">
                    First-attempt CAT success without paid coaching · Start free with CAT Explorer
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column — Genuine Student App Interactive Showcase */}
          <div className="lg:col-span-6 w-full">
            <div className="rounded-3xl bg-[#F7F8FC] border border-slate-200/80 p-3 sm:p-4 shadow-[0_20px_60px_rgba(37,46,75,0.08)]">
              {/* Interactive Screen Switcher Pills */}
              <div
                role="tablist"
                aria-label="Preview Student App screens"
                className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-3"
              >
                {HERO_APP_VIEWS.map((view, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={view.id}
                      role="tab"
                      aria-selected={isActive}
                      type="button"
                      onClick={() => handleTabSelect(idx, view.label)}
                      className={`px-3.5 py-2 rounded-xl text-[12.5px] font-bold whitespace-nowrap transition-all cursor-pointer ${
                        isActive
                          ? "bg-[#7542E8] text-white shadow-sm"
                          : "bg-white text-[#475569] hover:text-[#252E4B] border border-slate-200/80"
                      }`}
                    >
                      {view.label}
                    </button>
                  );
                })}
              </div>

              {/* Browser Window Frame + Genuine Desktop Screenshot */}
              <div className="relative">
                <div className="rounded-2xl overflow-hidden bg-white border border-slate-200/90 shadow-md">
                  {/* Minimal Window Chrome */}
                  <div className="h-8 bg-slate-50 border-b border-slate-200/70 px-3.5 flex items-center justify-between">
                    <div className="flex items-center gap-1.5" aria-hidden="true">
                      <span className="w-2.5 h-2.5 rounded-full bg-slate-300" />
                      <span className="w-2.5 h-2.5 rounded-full bg-slate-300" />
                      <span className="w-2.5 h-2.5 rounded-full bg-slate-300" />
                    </div>
                    <span className="text-[11px] font-semibold text-slate-500">
                      app.testrightnow.com · {currentView.label}
                    </span>
                    <div className="w-10" />
                  </div>

                  {/* Fixed aspect container prevents CLS */}
                  <div className="relative bg-white aspect-[16/10] sm:aspect-[16/9.5] flex items-center justify-center overflow-hidden">
                    <img
                      src={currentView.desktopImage}
                      alt={currentView.alt}
                      width="1200"
                      height="675"
                      loading="eager"
                      fetchPriority={activeIndex === 0 ? "high" : "auto"}
                      decoding="async"
                      className="w-full h-full object-contain bg-white"
                    />
                  </div>
                </div>

                {/* Floating Genuine Mobile Preview Inset (Desktop / Tablet only so mobile stays crisp & uncluttered) */}
                <div className="hidden sm:block absolute -bottom-4 -right-3 w-[124px] md:w-[140px] rounded-[20px] border-[4px] border-[#252E4B] bg-[#252E4B] shadow-[0_18px_40px_rgba(37,46,75,0.28)] overflow-hidden">
                  <div className="aspect-[9/19] bg-white overflow-hidden">
                    <img
                      src={currentView.mobileImage}
                      alt={`Mobile view of ${currentView.label}`}
                      width="280"
                      height="590"
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                </div>
              </div>

              {/* Caption */}
              <p className="mt-4 sm:pr-36 text-[12.5px] sm:text-[13px] text-[#475569] leading-relaxed">
                {currentView.caption}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
