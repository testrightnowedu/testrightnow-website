import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { CheckCircle2, GraduationCap, ShieldCheck, Sparkles } from 'lucide-react';

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] },
  }),
};

export default function CredibilitySection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <section ref={ref} className="py-16 lg:py-24 px-4 sm:px-6 lg:px-12 bg-white border-t border-slate-100">
      <div className="max-w-[1240px] mx-auto">
        <motion.div
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
          className="relative rounded-[28px] sm:rounded-[36px] bg-[#090D1A] border border-slate-800/80 p-6 sm:p-10 lg:p-14 text-white overflow-hidden shadow-2xl"
        >
          {/* Subtle background glow */}
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-indigo-500/10 rounded-full blur-[100px] pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-purple-500/10 rounded-full blur-[100px] pointer-events-none" />

          <div className="relative z-10 grid lg:grid-cols-[1.1fr_0.9fr] gap-10 lg:gap-14 items-center">
            {/* Left Narrative */}
            <div>
              <motion.div
                variants={fadeUp}
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-[11px] font-bold text-amber-300 uppercase tracking-wider mb-5"
              >
                <Sparkles size={13} className="text-amber-300" />
                Founder Credibility
              </motion.div>

              <motion.h2
                variants={fadeUp}
                className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-[1.1] mb-4"
              >
                Built by people who have{' '}
                <span className="bg-gradient-to-r from-[#A5B4FC] to-white bg-clip-text text-transparent">
                  been there.
                </span>
              </motion.h2>

              <motion.p
                variants={fadeUp}
                className="text-base sm:text-lg font-semibold text-indigo-200 leading-snug mb-5"
              >
                IIM Indore and IIM Ahmedabad alumni. First-attempt CAT success. No paid coaching.
              </motion.p>

              <motion.div variants={fadeUp} className="space-y-4 text-slate-300 text-sm sm:text-base leading-relaxed">
                <p>
                  We understand the challenges of preparing for CAT independently. We&apos;ve experienced the importance of finding the right resources, maintaining consistency and knowing what to study next.
                </p>
                <p>
                  We built TESTRIGHTNOW to bring structure, academic quality and direction to aspirants who want to prepare seriously without depending on expensive coaching.
                </p>
              </motion.div>

              <motion.div
                variants={fadeUp}
                className="mt-6 pt-6 border-t border-white/10"
              >
                <p className="text-white font-semibold text-base sm:text-lg italic leading-relaxed">
                  &ldquo;Serious CAT preparation should be accessible to everyone with the ambition to pursue it.&rdquo;
                </p>
              </motion.div>
            </div>

            {/* Right Cards: Verified Credentials & Values */}
            <motion.div variants={fadeUp} className="space-y-4">
              <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5 backdrop-blur-sm">
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-indigo-500/20 text-[#A5B4FC] flex items-center justify-center shrink-0">
                    <GraduationCap size={22} />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-white mb-1">
                      Premier IIM Pedigree
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                      Alumni of Indian Institute of Management Indore and Indian Institute of Management Ahmedabad.
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5 backdrop-blur-sm">
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
                    <CheckCircle2 size={22} />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-white mb-1">
                      First-Attempt CAT Success
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                      Secured admissions on our first attempt with 100% disciplined self-study and deliberate practice.
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5 backdrop-blur-sm">
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-purple-500/20 text-purple-300 flex items-center justify-center shrink-0">
                    <ShieldCheck size={22} />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-white mb-1">
                      Structured System Over Resource Chaos
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                      We developed TESTRIGHTNOW to solve the exact problem we faced: replacing decision fatigue with daily study direction.
                    </p>
                  </div>
                </div>
              </div>

              {/* Legal Disclaimer */}
              <p className="text-[11px] text-slate-500 leading-relaxed italic pt-2">
                Notice: TESTRIGHTNOW is an independent platform and has no official affiliation with or endorsement from IIM Indore, IIM Ahmedabad, or any IIM institution.
              </p>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
