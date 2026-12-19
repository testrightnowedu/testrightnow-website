import { GraduationCap, CheckCircle2, ShieldCheck } from "lucide-react";

export default function FounderCredibilityStrip() {
  return (
    <section
      aria-label="Founder Credibility"
      className="bg-[#252E4B] text-white px-4 sm:px-6 lg:px-8 py-8 sm:py-10 border-b border-white/10"
    >
      <div className="max-w-[1240px] mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          {/* Left: Prominent Alumni Identity */}
          <div className="flex items-start sm:items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-[#7542E8] text-white flex items-center justify-center shrink-0 shadow-[0_8px_24px_rgba(117,66,232,0.35)]">
              <GraduationCap size={24} aria-hidden="true" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-1.5">
                <span className="px-2.5 py-0.5 rounded-md bg-white/12 border border-white/20 text-[11.5px] font-extrabold tracking-wide text-white">
                  IIM Indore Alumni
                </span>
                <span className="text-slate-400 text-xs font-bold">&amp;</span>
                <span className="px-2.5 py-0.5 rounded-md bg-white/12 border border-white/20 text-[11.5px] font-extrabold tracking-wide text-white">
                  IIM Ahmedabad Alumni
                </span>
              </div>
              <h2 className="text-[17px] sm:text-[20px] font-extrabold text-white leading-snug tracking-tight">
                Built by IIM Indore &amp; IIM Ahmedabad Alumni Who Cracked CAT on Their First Attempt
              </h2>
            </div>
          </div>

          {/* Right: Key Credibility Pillars */}
          <div className="flex flex-wrap items-center gap-3 sm:gap-4 lg:justify-end shrink-0">
            <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/[0.07] border border-white/12 text-[13px] font-semibold text-white">
              <CheckCircle2 size={15} className="text-emerald-400 shrink-0" aria-hidden="true" />
              <span>1st-Attempt CAT Success</span>
            </div>
            <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/[0.07] border border-white/12 text-[13px] font-semibold text-white">
              <ShieldCheck size={15} className="text-[#C4B5FD] shrink-0" aria-hidden="true" />
              <span>Zero Paid Coaching</span>
            </div>
          </div>
        </div>

        {/* Supporting Line + Clear Non-Affiliation Notice */}
        <div className="mt-5 pt-4 border-t border-white/10 flex flex-col md:flex-row md:items-center justify-between gap-2 text-[12.5px]">
          <p className="text-slate-300 leading-relaxed">
            Designed from first-hand self-preparation experience so serious aspirants get real structure without expensive full-time coaching.
          </p>
          <p className="text-[11px] text-slate-400 shrink-0">
            Independent platform. Alumni credentials reflect founder background only, with no official IIM affiliation.
          </p>
        </div>
      </div>
    </section>
  );
}
