import { Flame, TrendingUp, Target, CheckCircle2, Award, CalendarCheck } from "lucide-react";
import { useSectionView } from "../../utils/analytics";

const MOMENTUM_METRICS = [
  {
    icon: TrendingUp,
    title: "Preparation Momentum Score",
    description: "A unified 0–100 indicator reflecting your real consistency, learning progress, and practice accuracy.",
  },
  {
    icon: Flame,
    title: "Current Streak & Consistency",
    description: "Track uninterrupted study days and weekly consistency trends without obsessing over raw hours.",
  },
  {
    icon: Target,
    title: "Next Learning Goals",
    description: "Always see your immediate weekly target and how close you are to unlocking your next reward.",
  },
  {
    icon: CalendarCheck,
    title: "Weekly Highlights",
    description: "Automatic plain-English summaries of streak milestones, momentum gains, and accuracy trends.",
  },
  {
    icon: CheckCircle2,
    title: "Completed Activities & Roadmap %",
    description: "Watch completed concepts, practice drills, and milestone readiness advance together in real time.",
  },
  {
    icon: Award,
    title: "Unified Progress & Rewards Hub",
    description: "Your momentum metrics and pending Scratch & Win cards live in one calm, motivating screen.",
  },
];

export default function MomentumSection() {
  const sectionRef = useSectionView("feature_section_viewed", "Momentum Tracking", "Progress & Rewards Dashboard");

  return (
    <section
      id="momentum"
      ref={sectionRef}
      className="scroll-mt-20 section-padding bg-[#F7F8FC] px-4 sm:px-6 lg:px-8 border-b border-slate-200/70"
    >
      <div className="max-w-[1240px] mx-auto">
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center">
          <span className="inline-block px-3.5 py-1.5 rounded-full bg-white border border-slate-200 text-[11.5px] font-bold uppercase tracking-wider text-[#7542E8]">
            Momentum &amp; Progress Tracking
          </span>
          <h2 className="mt-4 text-[clamp(1.75rem,3.4vw,2.65rem)] font-black text-[#252E4B] tracking-[-0.02em] leading-[1.14]">
            See Your Preparation Progress.{" "}
            <span className="text-[#7542E8]">Not Just Your Study Hours.</span>
          </h2>
          <p className="mt-4 text-[15.5px] sm:text-[17px] text-[#475569] leading-[1.65]">
            Sitting with books for six hours doesn&apos;t always mean progress. Our unified Progress &amp; Rewards dashboard shows real momentum, streaks, weekly highlights, and your next concrete target.
          </p>
        </div>

        {/* Genuine Unified Progress & Rewards Screenshots + Feature Grid */}
        <div className="mt-11 sm:mt-14 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left: Actual Desktop + Mobile Progress & Rewards Screenshots */}
          <div className="lg:col-span-7">
            <div className="relative rounded-3xl bg-white border border-slate-200/90 p-3.5 sm:p-5 shadow-[0_20px_50px_rgba(37,46,75,0.07)]">
              <div className="rounded-2xl overflow-hidden border border-slate-200/80 bg-white">
                <div className="h-8 bg-slate-50 border-b border-slate-200/70 px-3.5 flex items-center justify-between">
                  <div className="flex items-center gap-1.5" aria-hidden="true">
                    <span className="w-2.5 h-2.5 rounded-full bg-slate-300" />
                    <span className="w-2.5 h-2.5 rounded-full bg-slate-300" />
                    <span className="w-2.5 h-2.5 rounded-full bg-slate-300" />
                  </div>
                  <span className="text-[11px] font-semibold text-slate-500">
                    Your Progress &amp; Rewards · Student App
                  </span>
                  <div className="w-8" />
                </div>
                <div className="aspect-[4/3] bg-white overflow-hidden">
                  <img
                    src="/images/app-screens/progress-rewards-desktop.webp"
                    alt="TESTRIGHTNOW Unified Progress and Rewards dashboard showing Strong Momentum 76/100, 9-day streak, weekly highlights, next goals, and Scratch and Win Hub"
                    width="1200"
                    height="900"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-contain bg-white"
                  />
                </div>
              </div>

              {/* Mobile Inset on Tablet/Desktop */}
              <div className="hidden sm:block absolute -bottom-5 -right-3 w-[142px] md:w-[158px] rounded-[22px] border-[4px] border-[#252E4B] bg-[#252E4B] shadow-[0_18px_40px_rgba(37,46,75,0.28)] overflow-hidden">
                <div className="aspect-[9/19] bg-white overflow-hidden">
                  <img
                    src="/images/app-screens/progress-rewards-mobile.webp"
                    alt="Mobile Progress and Rewards view showing Learning Momentum ring and weekly target progress"
                    width="600"
                    height="1311"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Right: 6 Momentum Tracking Highlights */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3.5">
            {MOMENTUM_METRICS.map((metric) => {
              const Icon = metric.icon;
              return (
                <div
                  key={metric.title}
                  className="bg-white rounded-2xl border border-slate-200/80 p-4 flex items-start gap-3.5"
                >
                  <div className="w-9 h-9 rounded-xl bg-[#F5F3FF] text-[#7542E8] flex items-center justify-center shrink-0">
                    <Icon size={17} aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-[14.5px] font-bold text-[#252E4B]">{metric.title}</h3>
                    <p className="mt-0.5 text-[13px] text-[#475569] leading-relaxed">
                      {metric.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
