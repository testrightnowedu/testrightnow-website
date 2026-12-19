import { Check, Minus, ArrowRight, ShieldCheck } from "lucide-react";
import { PLAN_COMPARISON_ROWS } from "../../data/homepageData";
import { trackMarketingEvent, useSectionView } from "../../utils/analytics";

export default function PricingSection({ onStartFree, onGetFocuser }) {
  const sectionRef = useSectionView("pricing_section_viewed", "Pricing", "Pricing & Plan Comparison");

  const handleExplorerClick = () => {
    trackMarketingEvent("pricing_interaction", "Pricing", "CAT Explorer - Start Free");
    onStartFree("Pricing Explorer");
  };

  const handleFocuserClick = () => {
    trackMarketingEvent("pricing_interaction", "Pricing", "CAT Focuser - Get CAT Focuser");
    if (onGetFocuser) {
      onGetFocuser("Pricing Focuser");
    } else {
      onStartFree("Pricing Focuser");
    }
  };

  return (
    <section
      id="pricing"
      ref={sectionRef}
      className="scroll-mt-20 section-padding bg-[#F7F8FC] px-4 sm:px-6 lg:px-8 border-b border-slate-200/70"
    >
      <div className="max-w-[1160px] mx-auto">
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center">
          <span className="inline-block px-3.5 py-1.5 rounded-full bg-white border border-slate-200 text-[11.5px] font-bold uppercase tracking-wider text-[#7542E8]">
            Transparent Pricing
          </span>
          <h2 className="mt-4 text-[clamp(1.75rem,3.4vw,2.65rem)] font-black text-[#252E4B] tracking-[-0.02em] leading-[1.14]">
            Start Free. Upgrade Only When
            <br className="hidden sm:inline" />{" "}
            <span className="text-[#7542E8]">It Fits Your Preparation.</span>
          </h2>
          <p className="mt-4 text-[15.5px] sm:text-[17px] text-[#475569] leading-[1.65]">
            Simple, honest pricing for CAT 2027. No monthly subscriptions, no artificial countdown timers, no crossed-out fake discounts, and no hidden fees.
          </p>
        </div>

        {/* Two Plan Cards */}
        <div className="mt-11 grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 max-w-4xl mx-auto">
          {/* Plan 1: CAT Explorer */}
          <div className="bg-white rounded-3xl border border-slate-200/90 p-7 sm:p-8 flex flex-col justify-between shadow-sm">
            <div>
              <div className="flex items-center justify-between gap-2 mb-4">
                <span className="px-3 py-1 rounded-full bg-[#F7F8FC] border border-slate-200 text-[11.5px] font-bold text-[#252E4B]">
                  Free Starter Plan
                </span>
              </div>
              <h3 className="text-[24px] font-black text-[#252E4B] tracking-tight">CAT Explorer</h3>
              <p className="mt-2 text-[14px] text-[#475569] leading-relaxed">
                Explore the guided workflow, complete foundational missions, and verify how TESTRIGHTNOW fits your daily routine before paying anything.
              </p>

              <div className="my-6 pb-6 border-b border-slate-100 flex items-baseline gap-2">
                <span className="text-[42px] font-black text-[#252E4B] tracking-tight">FREE</span>
                <span className="text-[14px] font-semibold text-[#64748B]">(₹0 · No card required)</span>
              </div>

              <ul className="space-y-3 text-[14px] text-[#252E4B]/90">
                <li className="flex items-start gap-2.5">
                  <Check size={17} className="text-emerald-600 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>Foundational missions &amp; Guided Learning experience</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check size={17} className="text-emerald-600 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>Selected sectional tests &amp; daily practice quota</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check size={17} className="text-emerald-600 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>Basic performance analytics overview &amp; recent history</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check size={17} className="text-emerald-600 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>1 retest per test &amp; Self-Rewards experience</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check size={17} className="text-emerald-600 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>Full Web App access across desktop &amp; mobile</span>
                </li>
              </ul>
            </div>

            <button
              type="button"
              onClick={handleExplorerClick}
              className="mt-8 w-full h-12 rounded-xl bg-[#F7F8FC] hover:bg-slate-200/70 border border-slate-200 text-[#252E4B] text-[14.5px] font-bold flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <span>Start Free</span>
              <ArrowRight size={16} />
            </button>
          </div>

          {/* Plan 2: CAT Focuser */}
          <div className="bg-white rounded-3xl border-2 border-[#7542E8] p-7 sm:p-8 flex flex-col justify-between shadow-[0_20px_50px_rgba(117,66,232,0.12)] relative">
            <div className="flex items-center justify-between gap-2 mb-4">
              <span className="px-3 py-1 rounded-full bg-[#F5F3FF] border border-[#DDD6FE] text-[11.5px] font-bold text-[#7542E8]">
                Complete CAT 2027 Access
              </span>
              <span className="text-[11px] font-extrabold uppercase tracking-wider text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-full">
                One-Time Fee
              </span>
            </div>

            <div>
              <h3 className="text-[24px] font-black text-[#252E4B] tracking-tight">CAT Focuser</h3>
              <p className="mt-2 text-[14px] text-[#475569] leading-relaxed">
                Unlock the complete structured CAT preparation system with all stages, full mock tests, intelligent revision, unlimited practice, and deep insights.
              </p>

              <div className="my-6 pb-6 border-b border-slate-100 flex items-baseline gap-2.5">
                <span className="text-[42px] font-black text-[#7542E8] tracking-tight">₹1,000</span>
                <span className="text-[14px] font-semibold text-[#475569]">One-time payment</span>
              </div>

              <ul className="space-y-3 text-[14px] text-[#252E4B]">
                <li className="flex items-start gap-2.5">
                  <Check size={17} className="text-[#7542E8] shrink-0 mt-0.5" aria-hidden="true" />
                  <span><strong>All Missions &amp; Milestones</strong> across Foundation, Intermediate, Advanced &amp; CAT Readiness</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check size={17} className="text-[#7542E8] shrink-0 mt-0.5" aria-hidden="true" />
                  <span><strong>Full-Length CAT Mock Tests</strong>, Sectional Tests &amp; Revision Tests</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check size={17} className="text-[#7542E8] shrink-0 mt-0.5" aria-hidden="true" />
                  <span><strong>Unlimited</strong> daily practice questions, daily tests &amp; retests</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check size={17} className="text-[#7542E8] shrink-0 mt-0.5" aria-hidden="true" />
                  <span><strong>Advanced Reports</strong>, Performance Insights, Study Planner &amp; full analytics history</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check size={17} className="text-[#7542E8] shrink-0 mt-0.5" aria-hidden="true" />
                  <span><strong>Complete Momentum Hub</strong> &amp; Personalized Self-Rewards (Scratch &amp; Win)</span>
                </li>
              </ul>
            </div>

            <div className="mt-8 space-y-2.5">
              <button
                type="button"
                onClick={handleFocuserClick}
                className="w-full h-12 rounded-xl bg-[#7542E8] hover:bg-[#6331D8] text-white text-[14.5px] font-bold shadow-[0_8px_22px_rgba(117,66,232,0.28)] flex items-center justify-center gap-2 transition-all cursor-pointer"
              >
                <span>Get CAT Focuser</span>
                <ArrowRight size={16} />
              </button>
              <p className="text-[11.5px] text-center text-[#64748B]">
                Instant in-app activation via Razorpay for your CAT 2027 preparation cycle.
              </p>
            </div>
          </div>
        </div>

        {/* Detailed Feature Comparison Table */}
        <div className="mt-12 bg-white rounded-3xl border border-slate-200/90 p-5 sm:p-8 shadow-sm">
          <div className="mb-6">
            <h3 className="text-[19px] sm:text-[21px] font-extrabold text-[#252E4B]">
              Feature-by-Feature Plan Comparison
            </h3>
            <p className="text-[13.5px] text-[#64748B] mt-1">
              Exact entitlements enforced in the TESTRIGHTNOW Student App.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[560px]">
              <thead>
                <tr className="border-b border-slate-200 text-[12px] uppercase tracking-wider text-[#64748B]">
                  <th className="py-3.5 pr-4 font-bold">Capability</th>
                  <th className="py-3.5 px-4 font-bold text-center w-[28%]">CAT Explorer (Free)</th>
                  <th className="py-3.5 pl-4 font-bold text-center text-[#7542E8] w-[32%]">CAT Focuser (₹1,000)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-[13.5px]">
                {PLAN_COMPARISON_ROWS.map((row) => (
                  <tr key={row.feature} className="hover:bg-[#F7F8FC]/70 transition-colors">
                    <td className="py-3.5 pr-4 font-semibold text-[#252E4B]">{row.feature}</td>
                    <td className="py-3.5 px-4 text-center">
                      {row.explorerIncluded === false ? (
                        <span className="inline-flex items-center gap-1 text-slate-400">
                          <Minus size={14} aria-hidden="true" />
                          <span>{row.explorer}</span>
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 text-[#475569] font-medium">
                          <Check size={15} className="text-emerald-600 shrink-0" aria-hidden="true" />
                          <span>{row.explorer}</span>
                        </span>
                      )}
                    </td>
                    <td className="py-3.5 pl-4 text-center">
                      <span className="inline-flex items-center gap-1.5 font-semibold text-[#252E4B]">
                        <Check size={15} className="text-[#7542E8] shrink-0" aria-hidden="true" />
                        <span>{row.focuser}</span>
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Transparent Payment Guarantee Bar */}
          <div className="mt-6 pt-5 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-[12.5px] text-[#475569]">
            <div className="flex items-center gap-2">
              <ShieldCheck size={17} className="text-[#7542E8] shrink-0" aria-hidden="true" />
              <span>
                <strong>What happens after purchasing:</strong> CAT Focuser activates immediately on your account via Razorpay. Zero recurring billing.
              </span>
            </div>
            <span className="text-[#64748B] font-medium shrink-0">
              UPI · Cards · Netbanking
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
