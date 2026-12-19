import { useState } from "react";
import { Coffee, Headphones, Leaf, HeartPulse, Sparkles, Gift, RotateCcw, ShieldCheck, ArrowRight } from "lucide-react";
import { SELF_REWARD_CATEGORIES, SCRATCH_WIN_FLOW_STEPS } from "../../data/homepageData";
import { trackMarketingEvent, useSectionView } from "../../utils/analytics";

const CATEGORY_ICONS = {
  food_drinks: Coffee,
  entertainment: Headphones,
  relaxation: Leaf,
  wellness: HeartPulse,
  experience: Sparkles,
};

export default function SelfRewardsSection({ onStartFree }) {
  const [activeStepIdx, setActiveStepIdx] = useState(1); // Start on Scratch & Win screen for immediate visual hook
  const [selectedCatIdx, setSelectedCatIdx] = useState(0);
  const [isCardScratched, setIsCardScratched] = useState(false);

  const sectionRef = useSectionView("rewards_section_viewed", "Self-Rewards", "Scratch & Win Section");
  const activeStep = SCRATCH_WIN_FLOW_STEPS[activeStepIdx];
  const selectedCategory = SELF_REWARD_CATEGORIES[selectedCatIdx];
  const SelectedCatIcon = CATEGORY_ICONS[selectedCategory.id] || Sparkles;

  const handleSelectStep = (idx, title) => {
    setActiveStepIdx(idx);
    trackMarketingEvent("product_demo_interaction", "Self-Rewards Flow", title);
  };

  const handleSelectCategory = (idx, name) => {
    setSelectedCatIdx(idx);
    setIsCardScratched(false);
    trackMarketingEvent("rewards_category_clicked", "Self-Rewards", name);
  };

  const handleRevealDemo = () => {
    setIsCardScratched(true);
    trackMarketingEvent("rewards_scratch_demo_revealed", "Self-Rewards", selectedCategory.name);
  };

  return (
    <section
      id="self-rewards"
      ref={sectionRef}
      className="scroll-mt-20 section-padding bg-white px-4 sm:px-6 lg:px-8 border-b border-slate-100 overflow-x-clip"
    >
      <div className="max-w-[1240px] mx-auto">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#F5F3FF] border border-[#DDD6FE] text-[11.5px] font-bold uppercase tracking-wider text-[#7542E8]">
            <Gift size={13} aria-hidden="true" />
            <span>Personalized Self-Rewards · Scratch &amp; Win</span>
          </span>
          <h2 className="mt-4 text-[clamp(1.85rem,3.6vw,2.8rem)] font-black text-[#252E4B] tracking-[-0.025em] leading-[1.12]">
            Every Meaningful Effort Deserves
            <br className="hidden sm:inline" />{" "}
            <span className="text-[#7542E8]">a Little Celebration.</span>
          </h2>
          <p className="mt-4 text-[15.5px] sm:text-[17px] text-[#475569] leading-[1.65]">
            Build consistency by celebrating your progress. Complete meaningful learning goals, earn personalized reward opportunities and reveal something you genuinely enjoy.
          </p>
        </div>

        {/* Main Interactive Showcase: Actual 5-Screen App Flow */}
        <div className="mt-12 rounded-3xl bg-[#F7F8FC] border border-slate-200/80 p-5 sm:p-8 lg:p-10 shadow-[0_20px_60px_rgba(37,46,75,0.06)]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left: Interactive 5-Step Flow Selector */}
            <div className="lg:col-span-6 space-y-2.5" role="tablist" aria-label="Scratch and Win flow steps">
              <div className="mb-4">
                <p className="text-[12px] font-bold uppercase tracking-wider text-[#7542E8]">
                  How Scratch &amp; Win Works Inside the App
                </p>
                <p className="text-[13.5px] text-[#64748B] mt-1">
                  Tap any stage to inspect the actual Student App screen.
                </p>
              </div>

              {SCRATCH_WIN_FLOW_STEPS.map((item, idx) => {
                const isActive = idx === activeStepIdx;
                return (
                  <button
                    key={item.step}
                    role="tab"
                    aria-selected={isActive}
                    type="button"
                    onClick={() => handleSelectStep(idx, item.title)}
                    className={`w-full text-left rounded-2xl p-4 transition-all flex items-start gap-3.5 cursor-pointer border ${
                      isActive
                        ? "bg-white border-[#7542E8] shadow-[0_8px_24px_rgba(117,66,232,0.10)]"
                        : "bg-white/60 border-slate-200/70 hover:bg-white hover:border-slate-300"
                    }`}
                  >
                    <div
                      className={`w-8 h-8 rounded-xl flex items-center justify-center text-[12px] font-black shrink-0 ${
                        isActive ? "bg-[#7542E8] text-white" : "bg-[#F5F3FF] text-[#7542E8]"
                      }`}
                    >
                      {item.step}
                    </div>
                    <div>
                      <h3
                        className={`text-[15px] font-bold ${
                          isActive ? "text-[#7542E8]" : "text-[#252E4B]"
                        }`}
                      >
                        {item.title}
                      </h3>
                      <p className="mt-1 text-[13px] text-[#475569] leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Right: Genuine Student App Phone Frame + Quick Interactive Scratch Preview */}
            <div className="lg:col-span-6 flex flex-col items-center">
              <div className="w-[260px] sm:w-[295px] rounded-[34px] border-[7px] border-[#252E4B] bg-[#252E4B] shadow-[0_24px_60px_rgba(37,46,75,0.22)] overflow-hidden">
                <div className="bg-[#252E4B] py-1.5 flex justify-center">
                  <div className="w-16 h-1.5 rounded-full bg-slate-700" />
                </div>
                <div className="aspect-[600/1252] bg-white overflow-hidden">
                  <img
                    src={activeStep.image}
                    alt={`TESTRIGHTNOW Student App: ${activeStep.screenLabel}`}
                    width="600"
                    height="1252"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              </div>

              <div className="mt-4 text-center">
                <span className="inline-block px-3 py-1 rounded-full bg-white border border-slate-200 text-[12px] font-bold text-[#252E4B]">
                  Actual App Screen: {activeStep.screenLabel}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Five Canonical Reward Categories + Interactive Mini Scratch Preview */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left: 5 Reward Categories Colour System */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              <h3 className="text-[20px] sm:text-[23px] font-extrabold text-[#252E4B] tracking-tight">
                Five Personalized Categories, Tailored in Your Profile
              </h3>
              <p className="mt-2 text-[14.5px] text-[#475569] leading-relaxed">
                Pick the categories and everyday joys that actually recharge you, from chai, coffee, and pizza to music, movies, gaming, walks, and hobbies. You can update preferences or add custom breaks anytime.
              </p>

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {SELF_REWARD_CATEGORIES.map((cat, idx) => {
                  const Icon = CATEGORY_ICONS[cat.id] || Sparkles;
                  const isSelected = idx === selectedCatIdx;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => handleSelectCategory(idx, cat.name)}
                      className={`text-left rounded-2xl p-4 transition-all cursor-pointer border-2 ${
                        isSelected ? "shadow-md scale-[1.01]" : "hover:shadow-sm"
                      }`}
                      style={{
                        backgroundColor: cat.softBg,
                        borderColor: isSelected ? cat.primary : cat.border,
                      }}
                    >
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <div className="flex items-center gap-2.5">
                          <div
                            className="w-8 h-8 rounded-xl flex items-center justify-center text-white shrink-0"
                            style={{ backgroundColor: cat.primary }}
                          >
                            <Icon size={16} aria-hidden="true" />
                          </div>
                          <span className="text-[14.5px] font-extrabold" style={{ color: cat.deepText }}>
                            {cat.name}
                          </span>
                        </div>
                        <span
                          className="text-[10.5px] font-bold px-2 py-0.5 rounded-full bg-white/80"
                          style={{ color: cat.deepText }}
                        >
                          {cat.themeLabel}
                        </span>
                      </div>
                      <div className="flex flex-wrap gap-1.5 mt-2">
                        {cat.examples.map((ex) => (
                          <span
                            key={ex}
                            className="text-[11.5px] font-medium px-2 py-0.5 rounded-md bg-white/80 text-[#252E4B]"
                          >
                            {ex}
                          </span>
                        ))}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right: Interactive Mini Scratch Card Preview */}
          <div className="lg:col-span-5 flex flex-col justify-between rounded-3xl bg-[#F7F8FC] border border-slate-200/90 p-6 sm:p-7">
            <div>
              <div className="flex items-center justify-between gap-2 mb-4">
                <span className="text-[11.5px] font-bold uppercase tracking-wider text-[#64748B]">
                  Interactive Preview
                </span>
                {isCardScratched && (
                  <button
                    type="button"
                    onClick={() => setIsCardScratched(false)}
                    className="inline-flex items-center gap-1 text-[12px] font-bold text-[#7542E8] hover:underline cursor-pointer"
                  >
                    <RotateCcw size={13} />
                    <span>Reset Card</span>
                  </button>
                )}
              </div>

              {/* Category-Matched Scratch Card */}
              <div
                className="relative rounded-2xl overflow-hidden min-h-[235px] flex flex-col items-center justify-center p-6 text-center transition-all border-2"
                style={{
                  backgroundColor: isCardScratched ? selectedCategory.softBg : selectedCategory.primary,
                  borderColor: isCardScratched ? selectedCategory.border : selectedCategory.primary,
                }}
              >
                {!isCardScratched ? (
                  <>
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 opacity-20 pointer-events-none"
                      style={{
                        backgroundImage:
                          "radial-gradient(circle, rgba(255,255,255,0.85) 1.5px, transparent 1.5px)",
                        backgroundSize: "18px 18px",
                      }}
                    />
                    <div className="relative z-10 flex flex-col items-center">
                      <div className="w-14 h-14 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center text-white mb-3">
                        <Gift size={26} />
                      </div>
                      <span className="text-[11px] font-extrabold uppercase tracking-widest text-white/90">
                        {selectedCategory.name}
                      </span>
                      <h4 className="mt-1 text-[20px] font-black text-white">
                        Scratch to Reveal
                      </h4>
                      <p className="mt-1 text-[13px] text-white/85">
                        Your personalized break is waiting
                      </p>
                      <button
                        type="button"
                        onClick={handleRevealDemo}
                        className="mt-5 px-5 py-2.5 rounded-xl bg-[#252E4B] hover:bg-[#12172A] text-white text-[13px] font-bold shadow-md transition-all cursor-pointer"
                      >
                        Tap to Reveal Sample
                      </button>
                    </div>
                  </>
                ) : (
                  <div className="relative z-10 flex flex-col items-center">
                    <div
                      className="w-14 h-14 rounded-2xl flex items-center justify-center text-white mb-3 shadow-sm"
                      style={{ backgroundColor: selectedCategory.primary }}
                    >
                      <SelectedCatIcon size={26} />
                    </div>
                    <span
                      className="text-[11px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-white"
                      style={{ color: selectedCategory.deepText }}
                    >
                      {selectedCategory.name} · Earned Break
                    </span>
                    <h4 className="mt-2.5 text-[19px] font-black text-[#252E4B]">
                      {selectedCategory.sampleReward}
                    </h4>
                    <p className="mt-1.5 text-[12.5px] text-[#475569] max-w-xs">
                      Take your break guilt-free or save it in My Rewards, then return refreshed for your next session.
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Transparency & Accuracy Note */}
            <div className="mt-5 space-y-4">
              <div className="rounded-xl bg-white border border-slate-200/80 p-3.5 flex items-start gap-2.5">
                <ShieldCheck size={16} className="text-[#7542E8] shrink-0 mt-0.5" aria-hidden="true" />
                <p className="text-[12px] text-[#475569] leading-relaxed">
                  <strong>Honest self-rewards, never gimmicks:</strong> Scratch &amp; Win unlocks personalized study-break suggestions tied to verified learning achievements under platform eligibility rules. They are not cash prizes, lotteries, or monetary giveaways.
                </p>
              </div>

              <button
                type="button"
                onClick={() => onStartFree("Self Rewards Section")}
                className="w-full h-11 rounded-xl bg-[#7542E8] hover:bg-[#6331D8] text-white text-[14px] font-bold flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <span>Start Free &amp; Customize Your Rewards</span>
                <ArrowRight size={15} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
