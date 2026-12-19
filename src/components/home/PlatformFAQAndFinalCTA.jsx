import { useState } from "react";
import { Globe, Smartphone, TabletSmartphone, ChevronDown, ArrowRight, CheckCircle2, Clock } from "lucide-react";
import { FAQ_ITEMS } from "../../data/homepageData";
import { trackMarketingEvent } from "../../utils/analytics";

export default function PlatformFAQAndFinalCTA({ onStartFree, onExploreSystem }) {
  const [openFaq, setOpenFaq] = useState(0);

  const toggleFaq = (idx, question) => {
    const next = openFaq === idx ? null : idx;
    setOpenFaq(next);
    if (next !== null) {
      trackMarketingEvent("faq_opened", "FAQ", question);
    }
  };

  return (
    <>
      {/* SECTION 11 — PLATFORM AVAILABILITY */}
      <section className="section-padding bg-white px-4 sm:px-6 lg:px-8 border-b border-slate-100">
        <div className="max-w-[1160px] mx-auto">
          <div className="max-w-3xl mx-auto text-center">
            <span className="inline-block px-3.5 py-1.5 rounded-full bg-[#F5F3FF] border border-[#DDD6FE] text-[11.5px] font-bold uppercase tracking-wider text-[#7542E8]">
              Platform Availability
            </span>
            <h2 className="mt-4 text-[clamp(1.75rem,3.4vw,2.55rem)] font-black text-[#252E4B] tracking-[-0.02em] leading-[1.14]">
              One Account.{" "}
              <span className="text-[#7542E8]">Accessible Across Your Devices.</span>
            </h2>
            <p className="mt-4 text-[15.5px] sm:text-[17px] text-[#475569] leading-[1.65]">
              Start studying right now in your browser with automatic cloud sync for your Guided Learning roadmap, Mastery Map, streaks, and rewards.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-5">
            {/* Web App — Live Now */}
            <div className="rounded-2xl bg-[#F7F8FC] border-2 border-[#7542E8]/40 p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <div className="w-11 h-11 rounded-2xl bg-[#7542E8] text-white flex items-center justify-center">
                    <Globe size={20} aria-hidden="true" />
                  </div>
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-[11px] font-bold">
                    <CheckCircle2 size={12} aria-hidden="true" />
                    Live Now
                  </span>
                </div>
                <h3 className="text-[18px] font-extrabold text-[#252E4B]">Student Web App</h3>
                <p className="mt-2 text-[13.5px] text-[#475569] leading-relaxed">
                  Full-featured experience on Chrome, Safari, Edge, and Firefox across laptops, desktops, and mobile browsers at <strong>app.testrightnow.com</strong>.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onStartFree("Platform Web App")}
                className="mt-6 w-full h-11 rounded-xl bg-[#7542E8] hover:bg-[#6331D8] text-white text-[13.5px] font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
              >
                <span>Open Student Web App</span>
                <ArrowRight size={15} />
              </button>
            </div>

            {/* Android App — Honest Release Status */}
            <div className="rounded-2xl bg-[#F7F8FC] border border-slate-200/90 p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <div className="w-11 h-11 rounded-2xl bg-white border border-slate-200 text-[#252E4B] flex items-center justify-center">
                    <Smartphone size={20} aria-hidden="true" />
                  </div>
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-800 text-[11px] font-bold">
                    <Clock size={12} aria-hidden="true" />
                    Play Store Rollout Pending
                  </span>
                </div>
                <h3 className="text-[18px] font-extrabold text-[#252E4B]">Android Application</h3>
                <p className="mt-2 text-[13.5px] text-[#475569] leading-relaxed">
                  Our dedicated Android app (<code className="text-[12px] text-[#252E4B]">com.testrightnow.student</code>) is prepared for Google Play publication. Until public listing goes live, Android users get the full responsive experience directly in Chrome.
                </p>
              </div>
              <div className="mt-6 h-11 rounded-xl bg-white border border-slate-200 text-[#64748B] text-[13px] font-semibold flex items-center justify-center">
                Coming Soon on Google Play
              </div>
            </div>

            {/* iOS — Web App via Safari */}
            <div className="rounded-2xl bg-[#F7F8FC] border border-slate-200/90 p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <div className="w-11 h-11 rounded-2xl bg-white border border-slate-200 text-[#252E4B] flex items-center justify-center">
                    <TabletSmartphone size={20} aria-hidden="true" />
                  </div>
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#F5F3FF] border border-[#DDD6FE] text-[#7542E8] text-[11px] font-bold">
                    Mobile Web Ready
                  </span>
                </div>
                <h3 className="text-[18px] font-extrabold text-[#252E4B]">iPhone &amp; iPad (Safari)</h3>
                <p className="mt-2 text-[13.5px] text-[#475569] leading-relaxed">
                  No App Store installation required today. Sign in on Safari at <strong>app.testrightnow.com</strong> and tap <em>Add to Home Screen</em> for fast, app-like daily access synced with your desktop.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onStartFree("Platform iOS Web")}
                className="mt-6 w-full h-11 rounded-xl bg-white hover:bg-slate-100 border border-slate-200 text-[#252E4B] text-[13.5px] font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
              >
                <span>Launch on Safari</span>
                <ArrowRight size={15} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 12 — FAQS */}
      <section
        id="faqs"
        className="scroll-mt-20 section-padding bg-[#F7F8FC] px-4 sm:px-6 lg:px-8 border-b border-slate-200/70"
      >
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-10 sm:mb-12">
            <span className="inline-block px-3.5 py-1.5 rounded-full bg-white border border-slate-200 text-[11.5px] font-bold uppercase tracking-wider text-[#7542E8]">
              Frequently Asked Questions
            </span>
            <h2 className="mt-4 text-[clamp(1.75rem,3.4vw,2.55rem)] font-black text-[#252E4B] tracking-[-0.02em] leading-[1.14]">
              Clear Answers Before You Begin.
            </h2>
            <p className="mt-3 text-[15px] sm:text-[16px] text-[#475569]">
              Everything you should know about Guided Learning, CAT Explorer vs CAT Focuser, Personalized Self-Rewards, and daily access.
            </p>
          </div>

          <div className="space-y-3">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={item.q}
                  className={`rounded-2xl bg-white border transition-colors overflow-hidden ${
                    isOpen ? "border-[#7542E8]/50 shadow-sm" : "border-slate-200/80"
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => toggleFaq(idx, item.q)}
                    className="w-full px-5 py-4 sm:px-6 sm:py-5 text-left flex items-center justify-between gap-4 cursor-pointer"
                  >
                    <span className="text-[15px] sm:text-[16px] font-bold text-[#252E4B] leading-snug">
                      {item.q}
                    </span>
                    <span
                      className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 transition-transform duration-200 ${
                        isOpen ? "rotate-180 bg-[#F5F3FF] text-[#7542E8]" : "bg-[#F7F8FC] text-[#64748B]"
                      }`}
                    >
                      <ChevronDown size={17} aria-hidden="true" />
                    </span>
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 sm:px-6 sm:pb-6 pt-1 text-[14px] sm:text-[14.5px] text-[#475569] leading-[1.65] border-t border-slate-100">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 13 — FINAL CONVERSION SECTION */}
      <section className="section-padding bg-white px-4 sm:px-6 lg:px-8">
        <div className="max-w-[1160px] mx-auto">
          <div className="relative rounded-3xl bg-[#252E4B] px-6 py-12 sm:px-12 sm:py-16 lg:py-20 text-center text-white overflow-hidden shadow-[0_24px_60px_rgba(37,46,75,0.18)]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-32 left-1/2 -translate-x-1/2 w-[640px] h-[300px] rounded-full opacity-35 blur-3xl"
              style={{ background: "radial-gradient(circle, #7542E8 0%, transparent 70%)" }}
            />

            <div className="relative z-10 max-w-2xl mx-auto">
              <p className="text-[12px] font-bold uppercase tracking-widest text-[#C4B5FD] mb-3">
                CAT 2027 Preparation Starts Today
              </p>
              <h2 className="text-[clamp(1.85rem,3.8vw,2.9rem)] font-black text-white tracking-[-0.025em] leading-[1.12]">
                Stop Preparing Randomly. Start Knowing What To Do Next.
              </h2>
              <p className="mt-4 text-[16px] sm:text-[18px] text-slate-300 leading-relaxed">
                Your CAT preparation journey becomes clearer when every day has a direction.
              </p>

              <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3.5">
                <button
                  type="button"
                  onClick={() => onStartFree("Final CTA")}
                  className="h-12 sm:h-[52px] px-8 rounded-xl bg-[#7542E8] hover:bg-[#6331D8] text-white text-[15px] font-bold shadow-[0_10px_28px_rgba(117,66,232,0.38)] flex items-center justify-center gap-2 transition-all cursor-pointer"
                >
                  <span>Start Free</span>
                  <ArrowRight size={17} />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    trackMarketingEvent("final_cta_explore_clicked", "Final CTA", "Explore TESTRIGHTNOW");
                    onExploreSystem();
                  }}
                  className="h-12 sm:h-[52px] px-7 rounded-xl bg-white/10 hover:bg-white/15 border border-white/20 text-white text-[15px] font-semibold flex items-center justify-center transition-all cursor-pointer"
                >
                  Explore TESTRIGHTNOW
                </button>
              </div>

              <p className="mt-6 text-[12.5px] text-slate-400">
                Free CAT Explorer plan · Upgrade to CAT Focuser (₹1,000 one-time) only when ready
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
