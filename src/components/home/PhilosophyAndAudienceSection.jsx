import { GraduationCap, Briefcase, Compass, Sparkles, CheckCircle2, Shield } from "lucide-react";
import { PHILOSOPHY_PRINCIPLES, TARGET_AUDIENCES } from "../../data/homepageData";

const AUDIENCE_ICONS = {
  "final-year": GraduationCap,
  "working-professionals": Briefcase,
  "self-preparing": Compass,
  "first-time": Sparkles,
};

export default function PhilosophyAndAudienceSection() {
  return (
    <>
      {/* SECTION 8 — THE TESTRIGHTNOW PREPARATION PHILOSOPHY */}
      <section className="section-padding bg-[#252E4B] text-white px-4 sm:px-6 lg:px-8">
        <div className="max-w-[1240px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left: Philosophy Positioning & Founder Pedigree */}
            <div className="lg:col-span-5 space-y-5">
              <span className="inline-block px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-[11.5px] font-bold uppercase tracking-wider text-[#C4B5FD]">
                Preparation Philosophy
              </span>
              <h2 className="text-[clamp(1.75rem,3.3vw,2.55rem)] font-black text-white tracking-[-0.02em] leading-[1.14]">
                Built Around How Serious Aspirants Actually Improve.
              </h2>
              <p className="text-[15px] sm:text-[16px] text-slate-300 leading-[1.65]">
                TESTRIGHTNOW was built by alumni of IIM Indore and IIM Ahmedabad who cracked CAT on their first attempt without paid coaching. Every design decision reflects disciplined, sustainable self-preparation.
              </p>

              <div className="rounded-2xl bg-white/[0.06] border border-white/10 p-5 space-y-3">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#7542E8] text-white text-[11px] font-extrabold tracking-wide">
                    <GraduationCap size={13} aria-hidden="true" />
                    IIM Indore Alumni
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/12 border border-white/20 text-white text-[11px] font-extrabold tracking-wide">
                    <GraduationCap size={13} aria-hidden="true" />
                    IIM Ahmedabad Alumni
                  </span>
                </div>
                <div className="flex items-center gap-2 text-[#C4B5FD] text-[12px] font-bold uppercase tracking-wider pt-0.5">
                  <Shield size={15} aria-hidden="true" />
                  <span>First-Attempt CAT Success Without Paid Coaching</span>
                </div>
                <p className="text-[14px] text-white font-medium leading-relaxed">
                  &ldquo;Serious CAT preparation should be structured, affordable, and sustainable alongside everyday life.&rdquo;
                </p>
                <p className="text-[11px] text-slate-400 leading-relaxed pt-1">
                  Independent platform. Not officially affiliated with or endorsed by IIM Indore, IIM Ahmedabad, or any IIM institution.
                </p>
              </div>
            </div>

            {/* Right: 6 Visual Principle Cards */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {PHILOSOPHY_PRINCIPLES.map((principle, idx) => (
                <div
                  key={principle.title}
                  className="rounded-2xl bg-white/[0.05] border border-white/10 p-5 hover:bg-white/[0.08] transition-colors"
                >
                  <div className="flex items-center gap-2.5 mb-2.5">
                    <span className="w-6 h-6 rounded-lg bg-[#7542E8] text-white text-[11px] font-black flex items-center justify-center shrink-0">
                      0{idx + 1}
                    </span>
                    <h3 className="text-[15px] font-bold text-white leading-snug">
                      {principle.title}
                    </h3>
                  </div>
                  <p className="text-[13px] text-slate-300 leading-relaxed">
                    {principle.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 9 — WHO IS TESTRIGHTNOW FOR? */}
      <section className="section-padding bg-white px-4 sm:px-6 lg:px-8 border-b border-slate-100">
        <div className="max-w-[1240px] mx-auto">
          <div className="max-w-3xl mx-auto text-center">
            <span className="inline-block px-3.5 py-1.5 rounded-full bg-[#F5F3FF] border border-[#DDD6FE] text-[11.5px] font-bold uppercase tracking-wider text-[#7542E8]">
              Who Is TESTRIGHTNOW For?
            </span>
            <h2 className="mt-4 text-[clamp(1.75rem,3.4vw,2.65rem)] font-black text-[#252E4B] tracking-[-0.02em] leading-[1.14]">
              Serious CAT Preparation Doesn&apos;t Have to Mean{" "}
              <span className="text-[#7542E8]">Full-Time Coaching.</span>
            </h2>
            <p className="mt-4 text-[15.5px] sm:text-[17px] text-[#475569] leading-[1.65]">
              Designed for independent learners who want structure, daily accountability, and high-yield practice around their real commitments.
            </p>
          </div>

          <div className="mt-11 sm:mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {TARGET_AUDIENCES.map((persona) => {
              const Icon = AUDIENCE_ICONS[persona.id] || Sparkles;
              return (
                <div
                  key={persona.id}
                  className="rounded-2xl bg-[#F7F8FC] border border-slate-200/80 p-6 flex flex-col justify-between hover:bg-white hover:border-[#DDD6FE] hover:shadow-[0_12px_32px_rgba(37,46,75,0.06)] transition-all"
                >
                  <div>
                    <div className="w-11 h-11 rounded-2xl bg-white border border-slate-200/80 text-[#7542E8] flex items-center justify-center mb-4 shadow-xs">
                      <Icon size={20} aria-hidden="true" />
                    </div>
                    <h3 className="text-[17px] font-extrabold text-[#252E4B]">{persona.title}</h3>
                    <p className="text-[12px] font-bold text-[#7542E8] mt-0.5">{persona.subtitle}</p>
                    <p className="mt-3 text-[13.5px] text-[#475569] leading-relaxed">
                      {persona.description}
                    </p>
                  </div>
                  <div className="mt-5 pt-3.5 border-t border-slate-200/70 flex items-center gap-2 text-[12px] font-semibold text-[#252E4B]/80">
                    <CheckCircle2 size={14} className="text-emerald-600 shrink-0" aria-hidden="true" />
                    <span>Self-paced daily structure</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
