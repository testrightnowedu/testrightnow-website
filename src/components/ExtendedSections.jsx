import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import GuidedLearningCinema from "./GuidedLearningCinema";
import {
  Brain,
  BookOpen,
  Clock,
  ArrowRight,
  ChevronDown,
  Check,
  Award,
  Flame,
  Zap,
  RefreshCw,
  ShieldCheck,
  BookOpenCheck,
  Phone,
  Mail,
} from "lucide-react";

// Common animation presets
const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
};

// ==========================================
// 1. HOMEPAGE PREVIEW COMPONENTS
// ==========================================

export function GuidedLearningPreview({ onNavigate }) {
  return (
    <section className="py-20 bg-[#F8FAFC] border-t border-slate-100/80">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="px-3 py-1 text-[11px] font-bold text-purple-600 bg-purple-50 rounded-full uppercase tracking-wider">
            Daily Study Plan
          </span>
          <h2 className="text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight mt-3">
            Never Wonder What to Study <span className="text-[#5B4DFF]">Tomorrow.</span>
          </h2>
          <p className="mt-3 text-slate-500 text-sm sm:text-base max-w-lg mx-auto">
            Log in every day. Your study plan is ready. Exactly what to learn, practise, and revise - in the right order, every time.
          </p>
        </div>

        <div className="w-full">
          <GuidedLearningCinema />
        </div>

        <div className="text-center mt-10">
          <button
            onClick={() => onNavigate("guided-learning")}
            className="inline-flex items-center gap-2 text-sm font-bold text-[#5B4DFF] hover:text-[#4F42F0] hover:underline"
          >
            See How the Daily Plan Works <ArrowRight size={14} />
          </button>
        </div>
      </div>
    </section>
  );
}

export function SmartSkippingPreview({ onNavigate }) {
  return (
    <section className="py-20 bg-gradient-to-b from-[#F8FAFC] to-[#F1F5F9] border-t border-slate-100/80">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="px-3 py-1 text-[11px] font-bold text-purple-600 bg-purple-50 rounded-full uppercase tracking-wider">
              CAT Exam Strategy
            </span>
            <h2 className="text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight mt-3 mb-5">
              CAT Isn&apos;t About Answering Everything.{" "}
              <span className="text-[#5B4DFF]">It&apos;s About the Right Things.</span>
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed mb-6">
              Students who score 99+ percentile don&apos;t attempt more questions. They attempt smarter ones. TestRightNow trains you to identify which questions to solve - and which to skip in under 15 seconds. This one skill alone can improve your score significantly.
            </p>
            <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm mb-6">
              <h4 className="text-sm font-bold text-slate-900 mb-1">The Core Insight</h4>
              <p className="text-slate-600 text-xs sm:text-sm italic leading-relaxed">
                &ldquo;Knowing which question <em>not</em> to attempt is worth more marks than solving five extra questions.&rdquo;
              </p>
            </div>
            <button
              onClick={() => onNavigate("strategy")}
              className="inline-flex items-center gap-2 text-sm font-bold text-[#5B4DFF] hover:text-[#4F42F0] hover:underline"
            >
              Explore Our CAT Strategy <ArrowRight size={14} />
            </button>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {[
              { name: "Attempt First", sub: "High Frequency + Easy", border: "border-emerald-200 bg-emerald-50/20 text-emerald-700" },
              { name: "Attempt Carefully", sub: "High Frequency + Hard", border: "border-amber-200 bg-amber-50/20 text-amber-700" },
              { name: "Optional", sub: "Low Frequency + Easy", border: "border-indigo-200 bg-indigo-50/20 text-indigo-700" },
              { name: "Skip", sub: "Low Frequency + Hard", border: "border-rose-200 bg-rose-50/20 text-rose-700" },
            ].map((quad, idx) => (
              <div key={idx} className={`p-6 rounded-2xl border ${quad.border} flex flex-col justify-between h-36`}>
                <span className="text-[10px] font-black uppercase text-slate-400">Quadrant {idx + 1}</span>
                <div>
                  <h3 className="text-sm sm:text-base font-black tracking-tight">{quad.name}</h3>
                  <p className="text-[10px] font-medium opacity-80 mt-1">{quad.sub}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function FeaturesPreview({ onNavigate }) {
  const previews = [
    {
      icon: BookOpen,
      title: "Know Exactly What to Study - Every Day",
      desc: "Wake up, log in, and your study plan is ready. No more wondering where to start or what to do next.",
    },
    {
      icon: Clock,
      title: "Know Which Questions to Skip",
      desc: "Identify time-wasting questions in 15 seconds and move on confidently - a skill that directly improves your score.",
    },
    {
      icon: Brain,
      title: "Understand Every Mock Result Deeply",
      desc: "Go beyond a percentile. Know exactly what went wrong and get a targeted plan to fix it before the next mock.",
    },
    {
      icon: RefreshCw,
      title: "Never Forget What You've Learned",
      desc: "Revision is scheduled automatically at exactly the right intervals. Nothing falls through the cracks.",
    },
  ];

  return (
    <section className="py-20 bg-white border-t border-slate-100/80">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="px-3 py-1 text-[11px] font-bold text-purple-600 bg-purple-50 rounded-full uppercase tracking-wider">
            What Changes When You Use TestRightNow
          </span>
          <h2 className="text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight mt-3">
            Stop Preparing Randomly.{" "}
            <span className="text-[#5B4DFF]">Start Preparing with Purpose.</span>
          </h2>
          <p className="mt-3 text-slate-500 text-sm max-w-lg mx-auto">
            Four ways TestRightNow turns daily confusion into daily clarity.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {previews.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div key={idx} className="bg-[#F8FAFC] border border-slate-200/60 p-6 rounded-2xl flex flex-col gap-4 hover:shadow-[0_4px_24px_rgba(91,77,255,0.08)] hover:border-indigo-100 transition-all duration-300">
                <div className="w-10 h-10 rounded-xl bg-indigo-50 text-[#5B4DFF] flex items-center justify-center shrink-0">
                  <Icon size={18} />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900 mb-1">{item.title}</h3>
                  <p className="text-slate-500 text-xs leading-relaxed">{item.desc}</p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="text-center mt-10">
          <button
            onClick={() => onNavigate("features")}
            className="inline-flex items-center gap-2 text-sm font-bold text-[#5B4DFF] hover:text-[#4F42F0] hover:underline"
          >
            See All Features <ArrowRight size={14} />
          </button>
        </div>
      </div>
    </section>
  );
}

// ==========================================
// 2. DEDICATED PAGE COMPONENTS
// ==========================================

// --- PAGE: /strategy ---
export function StrategyPage() {
  const skippingModel = [
    { title: "Quadrant 1: Attempt First", type: "High Frequency + Easy", action: "SECURE MARKS", color: "border-emerald-500 bg-emerald-50/20 text-emerald-800", desc: "These are core score builders. Spot these under 30 seconds and solve with perfect precision." },
    { title: "Quadrant 2: Attempt Carefully", type: "High Frequency + Hard", action: "STAMP BLOCKS", color: "border-amber-500 bg-amber-50/20 text-amber-800", desc: "Heavy weightage but contain conceptual hurdles. Attempt after securing all Quadrant 1 marks." },
    { title: "Quadrant 3: Optional", type: "Low Frequency + Easy", action: "FILL GAPS", color: "border-indigo-500 bg-indigo-50/20 text-indigo-800", desc: "Simple concepts but rare. Attempt at the end of a section to boost your score to the elite level." },
    { title: "Quadrant 4: Skip", type: "Low Frequency + Hard", action: "DUMP TRAP", color: "border-rose-500 bg-rose-50/20 text-rose-800", desc: "Examiner trap questions designed to waste time. Train your mind to identify and skip these in under 15 seconds." },
  ];

  return (
    <motion.div initial="hidden" animate="visible" variants={staggerContainer} className="pt-24 min-h-screen bg-[#F8FAFC]">
      {/* Editorial Header */}
      <div className="max-w-5xl mx-auto px-6 py-12 text-center">
        <motion.span variants={fadeUp} className="px-3 py-1 text-xs font-semibold text-purple-600 bg-purple-50 rounded-full uppercase tracking-wider">
          Strategy Philosophy
        </motion.span>
        <motion.h1 variants={fadeUp} className="text-4xl sm:text-5xl font-black text-slate-900 tracking-tight leading-[1.08] mt-4 mb-6">
          The <span className="bg-gradient-to-r from-[#5B4DFF] to-[#9B8FFF] bg-clip-text text-transparent">TESTRIGHTNOW</span> Strategy
        </motion.h1>
        <motion.p variants={fadeUp} className="text-slate-500 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
          Why hours of grinding textbooks won't yield 99+ percentiles, and how to train your mind to make high-ROI decisions in high-pressure slots.
        </motion.p>
      </div>

      {/* Philosophy Grid */}
      <div className="max-w-5xl mx-auto px-6 pb-20 space-y-16">
        {/* Core Obstacle */}
        <motion.div variants={fadeUp} className="bg-white rounded-3xl p-8 border border-slate-200/60 shadow-[0_4px_30px_rgba(0,0,0,0.015)] grid md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-6 space-y-4">
            <h3 className="text-xl sm:text-2xl font-black text-slate-950">Why Most CAT Students Struggle</h3>
            <p className="text-slate-600 text-sm leading-relaxed">
              Most students don't fail CAT because they lack mental capacity. They fail because they treat it like a school test, trying to complete everything. CAT is an attempt-rate management exam. Grinding random exercises without time tracking leads to decision fatigue and massive time trap blockages in actual exam slots.
            </p>
          </div>
          <div className="md:col-span-6 bg-slate-50 rounded-2xl p-6 border border-slate-200/50 space-y-3">
            <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest">Typical Preparation Issues</h4>
            {[
              "Solving low-ROI, obscure topics",
              "Lack of real-time time-trap alerts",
              "No structured spaced revision habits",
              "Strategic confusion and mock test burnout",
            ].map((text, i) => (
              <div key={i} className="flex items-center gap-2 text-xs font-semibold text-slate-700">
                <div className="w-1.5 h-1.5 rounded-full bg-red-500" />
                <span>{text}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* High ROI model */}
        <motion.div variants={fadeUp} className="space-y-6">
          <div className="text-center">
            <h3 className="text-2xl font-extrabold text-slate-900">High-ROI Preparation Philosophy</h3>
            <p className="text-slate-500 text-sm max-w-lg mx-auto mt-2">
              Focusing on syllabus sections that yield maximum percentiles with the lowest possible hour investment.
            </p>
          </div>
          <div className="grid sm:grid-cols-3 gap-6">
            {[
              { title: "Arithmetic Core", desc: "Forms ~40% of the Quant section. Master percentages, ratios, and averages first." },
              { title: "RC Structuring", desc: "Focus on parsing passage central ideas instead of getting blocked by obscure vocabulary." },
              { title: "Matrix DILR", desc: "Matrix and linear arrangement caselets provide stable, verifiable marks." },
            ].map((item, i) => (
              <div key={i} className="bg-white p-6 rounded-2xl border border-slate-200/60 shadow-[0_4px_20px_rgba(0,0,0,0.01)]">
                <span className="text-xs font-bold text-[#5B4DFF] uppercase tracking-wider block mb-2">Category {i + 1}</span>
                <h4 className="text-base font-bold text-slate-900 mb-1">{item.title}</h4>
                <p className="text-slate-500 text-xs leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Skipping framework */}
        <motion.div variants={fadeUp} className="space-y-6">
          <div className="text-center">
            <h3 className="text-2xl font-extrabold text-slate-900">The Smart Skipping Framework</h3>
            <p className="text-slate-500 text-sm max-w-lg mx-auto mt-2">
              An attempt-priority selector designed to bypass examiner trap systems.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            {skippingModel.map((item, idx) => (
              <div key={idx} className={`p-6 rounded-2xl border-2 flex flex-col justify-between min-h-48 ${item.color}`}>
                <div>
                  <span className="text-[10px] font-black uppercase text-slate-400 block mb-1">Attempt priority</span>
                  <h4 className="text-lg font-black tracking-tight">{item.title}</h4>
                  <p className="text-xs opacity-80 mt-1 font-semibold">{item.type}</p>
                  <p className="text-xs mt-3 leading-relaxed opacity-90">{item.desc}</p>
                </div>
                <span className="inline-block mt-4 px-3 py-1 rounded-xl text-[10px] font-black tracking-wider uppercase border border-current self-start">
                  {item.action}
                </span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Strategy Manifesto */}
        <motion.div variants={fadeUp} className="bg-slate-950 text-white rounded-3xl p-8 border border-slate-800 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-purple-500/10 rounded-full blur-[85px] pointer-events-none" />
          <div className="relative z-10 space-y-6 max-w-3xl">
            <h3 className="text-xl sm:text-2xl font-black">Revision-First &amp; Time Allocation Principles</h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              We structure your preparation around Spaced Memory Retrieval instead of endless video watching. When you practice, our engine tracks the time spent per attempt. If you waste over 120 seconds on a question without completing it, it is classified as a Time Trap. The dashboard then prompts custom daily sprints to teach you skipping discipline.
            </p>
            <div className="pt-6 border-t border-white/[0.08] flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-400">Philosophy Code</span>
              <span className="text-xs font-black text-[#9B8FFF]">TESTRIGHTNOW Strategy Manifesto 1.0</span>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}

// --- PAGE: /guided-learning ---
export function GuidedLearningPage() {
  const phases = [
    { num: "Phase 1", title: "Foundation Builder", desc: "Build your first layer across all sections.", color: "bg-indigo-50 text-indigo-700 border-indigo-200" },
    { num: "Phase 2", title: "Core Foundation", desc: "Master essential concepts in the right order.", color: "bg-violet-50 text-violet-700 border-violet-200" },
    { num: "Phase 3", title: "Skill Development", desc: "Apply knowledge to real CAT-level questions.", color: "bg-purple-50 text-purple-700 border-purple-200" },
    { num: "Phase 4", title: "Competitive Builder", desc: "Build speed, pressure tolerance, and instincts.", color: "bg-blue-50 text-blue-700 border-blue-200" },
    { num: "Phase 5", title: "Performance Mastery", desc: "Full mocks, deep analysis, targeted improvement.", color: "bg-teal-50 text-teal-700 border-teal-200" },
    { num: "Phase 6", title: "CAT Readiness", desc: "Walk into CAT with a complete plan and full confidence.", color: "bg-emerald-50 text-emerald-700 border-emerald-200" },
  ];

  const dailyMix = [
    { emoji: "📖", label: "Learn Concepts", desc: "New concept introduction, clearly explained" },
    { emoji: "🔄", label: "Refresh Concepts", desc: "Revisit recent learning before it fades" },
    { emoji: "✏️", label: "Practise Questions", desc: "Apply concepts to real questions immediately" },
    { emoji: "🧠", label: "Revision", desc: "Spaced repetition of older topics, automatically scheduled" },
    { emoji: "📋", label: "Previous Year Questions", desc: "Real CAT questions in the exact topic you just learned" },
    { emoji: "⚡", label: "CAT Application", desc: "Mixed application under real exam conditions" },
    { emoji: "📊", label: "Sectional Practice", desc: "Full-section timed practice when you're ready" },
    { emoji: "🎯", label: "Mock Preparation", desc: "Strategy and exam readiness activities" },
  ];

  return (
    <motion.div initial="hidden" animate="visible" variants={staggerContainer} className="pt-24 min-h-screen bg-[#F8FAFC]">
      {/* Hero header */}
      <div className="max-w-5xl mx-auto px-6 py-12 text-center">
        <motion.span variants={fadeUp} className="px-3 py-1 text-xs font-semibold text-purple-600 bg-purple-50 rounded-full uppercase tracking-wider">
          How Your Daily Preparation Works
        </motion.span>
        <motion.h1 variants={fadeUp} className="text-4xl sm:text-5xl font-black text-slate-900 tracking-tight leading-[1.08] mt-4 mb-6">
          Not a Course. <span className="bg-gradient-to-r from-[#5B4DFF] to-[#9B8FFF] bg-clip-text text-transparent">A Daily Guided Journey.</span>
        </motion.h1>
        <motion.p variants={fadeUp} className="text-slate-500 text-base max-w-2xl mx-auto leading-relaxed">
          TestRightNow is not Chapter 1 → Chapter 2 → Chapter 3. Every day, you receive a personalised mission - a carefully designed session that tells you exactly what to learn, practise, and revise.
        </motion.p>
      </div>

      <div className="max-w-5xl mx-auto px-6 pb-20 space-y-12">

        {/* Architecture hierarchy */}
        <motion.div variants={fadeUp} className="bg-white rounded-3xl p-8 border border-slate-200/60 shadow-sm">
          <h3 className="text-lg font-bold text-slate-900 mb-2">The Architecture Behind Your Daily Plan</h3>
          <p className="text-slate-500 text-sm mb-6 leading-relaxed">
            The system is designed as a hierarchy. Each level has a purpose. You never see the complexity - you just see today&apos;s task.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            {[
              { label: "6 Phases", sub: "Transformation stages", primary: true },
              { label: "→", sub: "", arrow: true },
              { label: "10 Milestones", sub: "Preparation blocks" },
              { label: "→", sub: "", arrow: true },
              { label: "Daily Sessions", sub: "Your daily mission" },
              { label: "→", sub: "", arrow: true },
              { label: "Activities", sub: "Individual tasks" },
            ].map((item, i) => (
              item.arrow
                ? <span key={i} className="text-slate-300 font-bold text-xl">→</span>
                : <div key={i} className={`flex flex-col items-center px-4 py-3 rounded-2xl border ${item.primary ? "bg-[#5B4DFF] border-[#5B4DFF] text-white" : "bg-slate-50 border-slate-200 text-slate-700"}`}>
                    <span className={`text-[13px] font-bold ${item.primary ? "text-white" : "text-slate-900"}`}>{item.label}</span>
                    <span className={`text-[10px] mt-0.5 ${item.primary ? "text-indigo-200" : "text-slate-400"}`}>{item.sub}</span>
                  </div>
            ))}
          </div>
        </motion.div>

        {/* 6 Phases */}
        <motion.div variants={fadeUp} className="space-y-4">
          <h3 className="text-xl font-bold text-slate-900">The 6 Transformation Phases</h3>
          <p className="text-slate-500 text-sm max-w-2xl leading-relaxed">
            Every student follows the same 6-phase path. No shortcuts. No skipping. Each phase builds on the previous one. By Phase 6, you are genuinely ready.
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {phases.map((phase, i) => (
              <div key={i} className={`p-5 rounded-2xl border ${phase.color} flex flex-col gap-2`}>
                <span className="text-[10px] font-black uppercase tracking-widest opacity-60">{phase.num}</span>
                <h4 className="text-[15px] font-bold">{phase.title}</h4>
                <p className="text-[12px] opacity-75 leading-relaxed">{phase.desc}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Daily Mission Philosophy */}
        <motion.div variants={fadeUp} className="bg-[#0B0F19] rounded-3xl p-8 border border-slate-800 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 rounded-full blur-[85px] pointer-events-none" />
          <div className="relative z-10">
            <h3 className="text-xl font-bold text-white mb-2">What &ldquo;Today&apos;s Mission&rdquo; Looks Like</h3>
            <p className="text-slate-400 text-sm mb-6 leading-relaxed">
              Every session is a guided day. Not just a list of tasks - a purposeful progression.
            </p>
            <div className="grid sm:grid-cols-2 gap-4">
              {[
                { label: "Today you will:", items: ["Strengthen Ratio & Proportion (Concept)", "Practise real CAT Percentage questions", "Revise previous Algebra concepts", "Improve your attempt speed"] },
                { label: "Expected outcome:", items: ["Solve beginner Ratio questions confidently", "Revise Algebra before it fades", "Build the habit of timed answering", "Be ready for tomorrow&apos;s session"] },
              ].map((col, i) => (
                <div key={i} className="bg-white/5 rounded-2xl border border-white/8 p-5">
                  <span className="text-[11px] font-black text-[#9B8FFF] uppercase tracking-wider block mb-3">{col.label}</span>
                  {col.items.map((item, j) => (
                    <div key={j} className="flex items-start gap-2 mb-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#5B4DFF] mt-1.5 shrink-0" />
                      <span className="text-[12px] text-slate-300" dangerouslySetInnerHTML={{ __html: item }} />
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* The intentional daily mix */}
        <motion.div variants={fadeUp} className="space-y-4">
          <h3 className="text-xl font-bold text-slate-900">What Every Session Can Contain</h3>
          <p className="text-slate-500 text-sm max-w-2xl leading-relaxed">
            You never study one subject for weeks straight. Each session intentionally combines different activity types - this follows our learning philosophy and prevents the burnout and forgetting that comes from monotonous study.
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {dailyMix.map((item, i) => (
              <div key={i} className="bg-white border border-slate-200/60 p-4 rounded-2xl flex flex-col gap-2 shadow-sm">
                <span className="text-[22px]">{item.emoji}</span>
                <h4 className="text-[13px] font-bold text-slate-900">{item.label}</h4>
                <p className="text-[11px] text-slate-500 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Guided Learning Cinema */}
        <motion.div variants={fadeUp}>
          <GuidedLearningCinema />
        </motion.div>

        {/* Spaced revision */}
        <motion.div variants={fadeUp} className="bg-white rounded-3xl p-8 border border-slate-200/60 shadow-sm">
          <h4 className="text-lg font-bold text-slate-900 mb-2">Revision - Scheduled Automatically</h4>
          <p className="text-slate-600 text-sm leading-relaxed">
            Whenever you complete a concept or practice session, the system calculates when you&apos;re most likely to forget it - and schedules a revision activity into a future session before that happens. You don&apos;t decide when to revise. The system decides. You just follow the plan.
          </p>
        </motion.div>
      </div>
    </motion.div>
  );
}

// --- PAGE: /how-it-works ---
export function HowItWorksPage() {
  const steps = [
    {
      step: "01",
      title: "Foundation",
      desc: "Milestones 1–3 establish the foundations for your CAT preparation.",
      tag: "Milestones 1–3",
    },
    {
      step: "02",
      title: "Intermediate",
      desc: "Milestones 4–6 continue the structured learning journey.",
      tag: "Milestones 4–6",
    },
    {
      step: "03",
      title: "Advanced",
      desc: "Milestones 7–9 develop preparation further through the guided journey.",
      tag: "Milestones 7–9",
    },
    {
      step: "04",
      title: "CAT Readiness",
      desc: "Milestone 10 is the final stage in the structured Mission CAT curriculum.",
      tag: "Milestone 10",
    },
  ];

  return (
    <motion.div initial="hidden" animate="visible" variants={staggerContainer} className="pt-24 min-h-screen bg-[#F8FAFC]">
      <div className="max-w-5xl mx-auto px-6 py-12 text-center">
        <motion.span variants={fadeUp} className="px-3 py-1 text-xs font-semibold text-purple-600 bg-purple-50 rounded-full uppercase tracking-wider">
          How It Works
        </motion.span>
        <motion.h1 variants={fadeUp} className="text-4xl sm:text-5xl font-black text-slate-900 tracking-tight leading-[1.08] mt-4 mb-6">
          Four learning stages. <span className="bg-gradient-to-r from-[#5B4DFF] to-[#9B8FFF] bg-clip-text text-transparent">Ten milestones.</span>
        </motion.h1>
        <motion.p variants={fadeUp} className="text-slate-500 text-base max-w-2xl mx-auto leading-relaxed">
          The CAT Learning Journey is organised into four stages. Each milestone contains sessions, and each session contains activities.
        </motion.p>
      </div>

      {/* Timeline */}
      <div className="max-w-3xl mx-auto px-6 pb-20 relative">
        <div className="absolute left-10 top-6 bottom-6 w-0.5 bg-slate-200/80" />

        <div className="space-y-10">
          {steps.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: idx * 0.05 }}
              className="flex items-start gap-8 relative z-10 group"
            >
              <div className="w-8 h-8 rounded-xl bg-indigo-50 border border-indigo-100 flex items-center justify-center font-bold text-xs text-[#5B4DFF] shrink-0 group-hover:bg-[#5B4DFF] group-hover:text-white transition-all duration-300 shadow-sm">
                {item.step}
              </div>
              <div className="pt-1 flex-1">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="text-base font-bold text-slate-900 mb-1">{item.title}</h3>
                  <span className="text-[10px] font-bold text-[#5B4DFF] bg-indigo-50 border border-indigo-100 rounded-full px-2 py-0.5 shrink-0 hidden sm:block">{item.tag}</span>
                </div>
                <p className="text-slate-500 text-xs sm:text-sm leading-relaxed">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Philosophy note */}
        <div className="mt-12 bg-[#0B0F19] rounded-3xl p-8 border border-slate-800">
          <h4 className="text-lg font-bold text-white mb-2">A Clear Next Step</h4>
          <p className="text-slate-400 text-sm leading-relaxed">
            The curriculum is organized to help make it easier to decide what to study next, with sessions and activities arranged inside a clear, milestone-driven learning roadmap.
          </p>
        </div>
      </div>
    </motion.div>
  );
}

// --- PAGE: /features ---
// --- INTERACTIVE SUB-COMPONENTS FOR 14 FEATURES ---

// 1. Guided Learning
function GuidedLearningWidget() {
  const [activeStep, setActiveStep] = useState(0);
  React.useEffect(() => {
    const timer = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % 4);
    }, 2800);
    return () => clearInterval(timer);
  }, []);

  const steps = [
    { label: "Phase 1: Arithmetic Core", sub: "Mastering percentages & ratio speeds" },
    { label: "Section 12: Ratio & Percentage Sprints", sub: "Interactive 45-minute daily lesson" },
    { label: "Activity 3: Active Recall Quiz", sub: "Confirming >80% conceptual retention" },
    { label: "Next Action: Linear System Unlocked", sub: "System automatically maps the next optimal lesson" }
  ];

  return (
    <div className="bg-[#0B0F19] border border-slate-800 rounded-3xl p-6 relative overflow-hidden h-72 flex flex-col justify-between shadow-2xl">
      <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/10 rounded-full blur-2xl pointer-events-none" />
      <div className="flex justify-between items-center">
        <span className="text-[10px] font-black uppercase text-[#9B8FFF] tracking-widest">System Path Progress</span>
        <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
      </div>
      <div className="space-y-4 my-auto relative z-10">
        {steps.map((step, idx) => {
          const isActive = idx === activeStep;
          const isCompleted = idx < activeStep;
          return (
            <div key={idx} className="flex items-center gap-3 transition-all duration-500">
              <div className={`w-6 h-6 rounded-full flex items-center justify-center border text-[10px] font-black shrink-0 transition-all duration-500 ${
                isActive ? "bg-[#5B4DFF] border-[#5B4DFF] text-white scale-110 shadow-[0_0_12px_rgba(91,77,255,0.6)]" :
                isCompleted ? "bg-emerald-500 border-emerald-500 text-white" :
                "bg-slate-900 border-slate-800 text-slate-500"
              }`}>
                {isCompleted ? <Check size={10} strokeWidth={3} /> : idx + 1}
              </div>
              <div className="text-left">
                <h4 className={`text-xs font-bold transition-colors duration-500 ${isActive ? "text-white animate-pulse" : isCompleted ? "text-slate-300" : "text-slate-600"}`}>
                  {step.label}
                </h4>
                {isActive && (
                  <motion.p initial={{ opacity: 0, y: -2 }} animate={{ opacity: 1, y: 0 }} className="text-[10px] text-slate-400">
                    {step.sub}
                  </motion.p>
                )}
              </div>
            </div>
          );
        })}
      </div>
      <div className="text-[9px] text-slate-500 italic text-left border-t border-slate-800/85 pt-2">
        *Paths represent sequential progress loops. Next lessons scale automatically based on error analytics.
      </div>
    </div>
  );
}

// 2. Topic Tests
function TopicTestsWidget() {
  const [mastered, setMastered] = useState([0, 1]);
  React.useEffect(() => {
    const timer = setInterval(() => {
      setMastered((prev) => {
        if (prev.length >= 8) return [0, 1];
        return [...prev, prev.length];
      });
    }, 2000);
    return () => clearInterval(timer);
  }, []);

  const topics = [
    "Percentages", "Ratios", "SI & CI", "Time & Work",
    "Equations", "Sequences", "Arrangements", "Logical Grids"
  ];

  return (
    <div className="bg-white border border-slate-200 rounded-3xl p-6 h-72 flex flex-col justify-between shadow-lg">
      <span className="text-[10px] font-black uppercase text-[#5B4DFF] tracking-widest">Concept Mastery Map</span>
      <div className="grid grid-cols-2 gap-3 my-auto">
        {topics.map((topic, idx) => {
          const isMastered = mastered.includes(idx);
          return (
            <div key={idx} className={`p-3 rounded-xl border text-center transition-all duration-500 flex items-center justify-between ${
              isMastered ? "bg-emerald-50/50 border-emerald-200 text-emerald-800 shadow-sm" : "bg-slate-50 border-slate-100 text-slate-400"
            }`}>
              <span className="text-[11px] font-bold">{topic}</span>
              {isMastered ? (
                <span className="w-4 h-4 rounded-full bg-emerald-500 text-white flex items-center justify-center shadow-[0_0_8px_rgba(16,185,129,0.5)]">
                  <Check size={8} strokeWidth={4} />
                </span>
              ) : (
                <span className="w-2 h-2 rounded-full bg-slate-200 animate-pulse" />
              )}
            </div>
          );
        })}
      </div>
      <div className="text-[9px] text-slate-500 text-center">
        Nodes illuminate as accuracy levels remain above 80% across quizzes.
      </div>
    </div>
  );
}

// 3. Section Tests
function SectionTestsWidget() {
  const [timeLeft, setTimeLeft] = useState(2400); // 40 mins
  React.useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 2400));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="bg-[#070B14] border border-slate-800 rounded-3xl p-6 h-72 flex flex-col justify-between shadow-2xl relative">
      <div className="absolute inset-0 bg-gradient-to-b from-purple-500/5 to-transparent pointer-events-none" />
      <div className="flex justify-between items-center">
        <span className="text-[10px] font-black uppercase text-[#9B8FFF] tracking-widest">Active Slot Simulator</span>
        <span className="px-2 py-0.5 rounded bg-rose-500/20 text-rose-400 text-[9px] font-extrabold uppercase border border-rose-500/30 border-rose-500/30">
          T-minus Time
        </span>
      </div>
      
      <div className="flex items-center justify-around my-auto">
        <div className="text-center">
          <div className="text-3xl font-mono font-black text-white tracking-widest drop-shadow-[0_0_10px_rgba(255,255,255,0.15)]">
            {formatTime(timeLeft)}
          </div>
          <span className="text-[9px] text-slate-400 font-bold uppercase tracking-wider block mt-1">Section Timer</span>
        </div>

        <div className="relative w-20 h-20">
          <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
            <path className="text-slate-800" strokeWidth="3" stroke="currentColor" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
            <path className="text-[#5B4DFF]" strokeDasharray="60, 100" strokeWidth="3" strokeLinecap="round" stroke="currentColor" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-xs font-black text-white">14/24</span>
            <span className="text-[7px] text-slate-400 uppercase font-black">Solved</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2 border-t border-slate-800/80 pt-3 text-center">
        <div>
          <span className="text-[8px] text-slate-500 font-extrabold uppercase block">Accuracy</span>
          <span className="text-[11px] font-bold text-emerald-400">85.7%</span>
        </div>
        <div>
          <span className="text-[8px] text-slate-500 font-extrabold uppercase block">Pace Indicator</span>
          <span className="text-[11px] font-bold text-[#9B8FFF]">Optimal</span>
        </div>
        <div>
          <span className="text-[8px] text-slate-500 font-extrabold uppercase block">Sim Target</span>
          <span className="text-[11px] font-bold text-white">99%ile</span>
        </div>
      </div>
    </div>
  );
}

// 4. Mock Tests
function MockTestsWidget() {
  const [activeSlot, setActiveSlot] = useState(0);

  const slots = [
    { va: "98.5%ile", lr: "96.4%ile", qa: "98.8%ile", overall: "99.1%ile" },
    { va: "97.1%ile", lr: "97.9%ile", qa: "96.5%ile", overall: "98.4%ile" },
    { va: "99.2%ile", lr: "95.1%ile", qa: "99.4%ile", overall: "99.3%ile" }
  ];

  return (
    <div className="bg-white border border-slate-200 rounded-3xl p-6 h-72 flex flex-col justify-between shadow-lg relative">
      <span className="text-[10px] font-black uppercase text-[#5B4DFF] tracking-widest block mb-2">Simulated Slot Dashboard</span>
      
      <div className="flex gap-1.5 justify-center mb-2">
        {slots.map((slot, i) => (
          <button
            key={i}
            onClick={() => setActiveSlot(i)}
            className={`px-2.5 py-1 rounded-lg text-[9px] font-black transition-all ${
              activeSlot === i ? "bg-[#5B4DFF] text-white" : "bg-slate-100 text-slate-500 hover:bg-slate-200"
            }`}
          >
            Slot {String.fromCharCode(65 + i)}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-2 my-auto bg-slate-50 p-3 rounded-2xl border border-slate-100">
        <div>
          <span className="text-[8px] font-bold uppercase text-slate-400 block">VARC Percentile</span>
          <span className="text-xs font-black text-slate-900">{slots[activeSlot].va}</span>
        </div>
        <div>
          <span className="text-[8px] font-bold uppercase text-slate-400 block">DILR Percentile</span>
          <span className="text-xs font-black text-slate-900">{slots[activeSlot].lr}</span>
        </div>
        <div>
          <span className="text-[8px] font-bold uppercase text-slate-400 block">QA Percentile</span>
          <span className="text-xs font-black text-slate-900">{slots[activeSlot].qa}</span>
        </div>
        <div>
          <span className="text-[8px] font-black uppercase text-[#5B4DFF] block">Projected Overall</span>
          <span className="text-xs font-black text-[#5B4DFF]">{slots[activeSlot].overall}</span>
        </div>
      </div>

      <div className="h-10 mt-1">
        <svg className="w-full h-full" viewBox="0 0 100 20" preserveAspectRatio="none">
          <defs>
            <linearGradient id="gradientMock" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#5B4DFF" stopOpacity="0.2"/>
              <stop offset="100%" stopColor="#5B4DFF" stopOpacity="0"/>
            </linearGradient>
          </defs>
          <path d="M0,18 C20,10 40,15 60,5 C80,12 90,3 100,10 L100,20 L0,20 Z" fill="url(#gradientMock)" />
          <path d="M0,18 C20,10 40,15 60,5 C80,12 90,3 100,10" fill="none" stroke="#5B4DFF" strokeWidth="1.5" />
          <circle cx="60" cy="5" r="2" fill="#5B4DFF" className="animate-ping" />
          <circle cx="60" cy="5" r="1.5" fill="#5B4DFF" />
        </svg>
      </div>
    </div>
  );
}

// 5. Performance Analytics
function PerformanceAnalyticsWidget() {
  const categories = [
    { name: "Quant Arithmetic", status: "Strong", pct: 92, color: "bg-emerald-500" },
    { name: "VARC Passages", status: "Optimal", pct: 85, color: "bg-emerald-400" },
    { name: "DILR Matrix Arrangements", status: "Attention Needed", pct: 58, color: "bg-amber-500" }
  ];

  return (
    <div className="bg-[#0B0F19] border border-slate-800 rounded-3xl p-6 h-72 flex flex-col justify-between shadow-2xl text-left">
      <span className="text-[10px] font-black uppercase text-[#9B8FFF] tracking-widest block mb-1">Apple-Quality Pace &amp; Weakness Tracker</span>
      
      <div className="space-y-3 my-auto">
        {categories.map((cat, idx) => (
          <div key={idx} className="space-y-1">
            <div className="flex justify-between items-center">
              <span className="text-[11px] font-bold text-white">{cat.name}</span>
              <span className="text-[9px] font-extrabold text-slate-400">{cat.status} ({cat.pct}%)</span>
            </div>
            <div className="h-1.5 bg-slate-900 rounded-full overflow-hidden border border-slate-800/80">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: `${cat.pct}%` }}
                viewport={{ once: true }}
                transition={{ duration: 1, ease: "easeOut" }}
                className={`h-full ${cat.color} rounded-full`}
              />
            </div>
          </div>
        ))}
      </div>

      <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-900/80 flex items-center gap-2">
        <div className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-ping shrink-0" />
        <span className="text-[9px] text-slate-400 italic">
          *Pace Insight: Speed is optimal in Arithmetic (45s/q), but DILR matrix setups exceed safe averages (165s/q).
        </span>
      </div>
    </div>
  );
}

// 6. Revision Engine
function RevisionEngineWidget() {
  const [retention, setRetention] = useState(65);
  const [boosted, setBoosted] = useState(false);

  const handleBoost = () => {
    setRetention(100);
    setBoosted(true);
    setTimeout(() => setBoosted(false), 2000);
  };

  return (
    <div className="bg-white border border-slate-200 rounded-3xl p-6 h-72 flex flex-col justify-between shadow-lg text-center relative overflow-hidden">
      {boosted && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          className="absolute inset-0 bg-[#5B4DFF]/5 flex items-center justify-center pointer-events-none z-10"
        >
          <div className="bg-[#5B4DFF] text-white px-4 py-2 rounded-2xl shadow-xl text-xs font-black flex items-center gap-1.5">
            <Zap size={12} className="fill-current" /> Concept Memory Recharged!
          </div>
        </motion.div>
      )}

      <span className="text-[10px] font-black uppercase text-[#5B4DFF] tracking-widest block">Spaced Retention Timeline</span>
      
      <div className="my-auto space-y-4">
        <div className="flex items-center justify-center gap-4">
          <div className="text-3xl font-black text-slate-900 tracking-tight">{retention}%</div>
          <div className="text-left">
            <span className="text-[9px] font-extrabold uppercase text-slate-400 block">Memory Strength</span>
            <span className="text-[10px] font-bold text-slate-600">Interval Status: {retention === 100 ? "Secured" : "Decaying"}</span>
          </div>
        </div>

        <div className="h-12 relative flex items-end">
          <svg className="w-full h-full" viewBox="0 0 100 30" preserveAspectRatio="none">
            <path d={`M0,5 Q50,${25 - (retention - 65) * 0.5} 100,28`} fill="none" stroke="#E2E8F0" strokeWidth="2" strokeDasharray="3,3" />
            <path d={`M0,5 Q50,${25 - (retention - 65) * 0.5} ${retention},${28 - (retention - 65) * 0.2}`} fill="none" stroke="#5B4DFF" strokeWidth="2.5" strokeLinecap="round" />
            <circle cx={retention} cy={28 - (retention - 65) * 0.2} r="3" fill="#5B4DFF" />
          </svg>
        </div>

        <button
          onClick={handleBoost}
          className="mx-auto px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-bold hover:bg-slate-800 transition-colors shadow-sm flex items-center gap-2 group"
        >
          <RefreshCw size={12} className="group-hover:rotate-180 transition-transform duration-500" /> Trigger Active Recall Review
        </button>
      </div>

      <span className="text-[8px] text-slate-400 font-bold uppercase tracking-wider block">
        *Spaced Repetition reset loop: Interval schedules at 1, 3, and 7-day decays.
      </span>
    </div>
  );
}

// 7. Adaptive Reinforcement
function AdaptiveReinforcementWidget() {
  const [activeStep, setActiveStep] = useState(0);

  React.useEffect(() => {
    const timer = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % 5);
    }, 2500);
    return () => clearInterval(timer);
  }, []);

  const flow = [
    { name: "Practice Slot", desc: "Algebra Sprint Quiz in Progress" },
    { name: "Deficit Flagged", desc: "System tags accuracy drop (< 60% on Sequences)" },
    { name: "Remedial Branch", desc: "Auxiliary basic Sequences drills auto-generated" },
    { name: "Skill Patched", desc: "Sequences accuracy benchmark restored to 90%" },
    { name: "Path Re-entry", desc: "Main curriculum roadmap unlocked successfully" }
  ];

  return (
    <div className="bg-[#0B0F19] border border-slate-800 rounded-3xl p-6 h-72 flex flex-col justify-between shadow-2xl text-left relative">
      <span className="text-[10px] font-black uppercase text-[#9B8FFF] tracking-widest block mb-2">Dynamic Error Loop Flow</span>

      <div className="space-y-3.5 my-auto relative z-10">
        {flow.map((node, i) => {
          const isActive = i === activeStep;
          return (
            <div key={i} className={`flex items-center gap-3 transition-opacity duration-500 ${isActive ? "opacity-100 scale-102" : "opacity-30"}`}>
              <div className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-extrabold border shrink-0 ${
                isActive ? "bg-[#5B4DFF] border-[#5B4DFF] text-white animate-pulse" : "bg-slate-900 border-slate-800 text-slate-500"
              }`}>
                {i + 1}
              </div>
              <div>
                <h4 className="text-xs font-bold text-white leading-tight">{node.name}</h4>
                {isActive && <span className="text-[9px] text-slate-400 block mt-0.5">{node.desc}</span>}
              </div>
            </div>
          );
        })}
      </div>

      <span className="text-[8px] text-slate-500 italic">
        *Remedial drills isolate exactly what you failed, preventing backlog pile-up.
      </span>
    </div>
  );
}

// 8. Progress Tracking
function ProgressTrackingWidget() {
  return (
    <div className="bg-white border border-slate-200 rounded-3xl p-6 h-72 flex flex-col justify-between shadow-lg text-center">
      <span className="text-[10px] font-black uppercase text-[#5B4DFF] tracking-widest block">Strategic Milestones Hub</span>
      
      <div className="flex justify-around items-center my-auto">
        <div className="relative w-20 h-20">
          <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
            <path className="text-slate-100" strokeWidth="3.5" stroke="currentColor" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
            <path className="text-[#5B4DFF]" strokeDasharray="72, 100" strokeWidth="3.5" strokeLinecap="round" stroke="currentColor" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-sm font-black text-slate-900">72%</span>
            <span className="text-[7px] text-slate-400 uppercase font-black">Syllabus</span>
          </div>
        </div>

        <div className="text-left space-y-2.5">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded bg-indigo-50 border border-indigo-200 flex items-center justify-center text-[9px] text-[#5B4DFF] font-black font-black">1</div>
            <div>
              <span className="text-[9px] font-bold text-slate-800 block leading-tight font-bold">Milestones 0–2</span>
              <span className="text-[7px] font-extrabold uppercase text-emerald-500 font-extrabold">100% Completed</span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded bg-indigo-50 border border-indigo-200 flex items-center justify-center text-[9px] text-[#5B4DFF] font-black font-black">2</div>
            <div>
              <span className="text-[9px] font-bold text-slate-800 block leading-tight font-bold">Milestones 3–5</span>
              <span className="text-[7px] font-extrabold uppercase text-indigo-500 font-extrabold">80% In Progress</span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded bg-slate-50 border border-slate-200 flex items-center justify-center text-[9px] text-slate-400 font-black font-black">3</div>
            <div>
              <span className="text-[9px] font-bold text-slate-400 block leading-tight font-bold">Milestones 6–8</span>
              <span className="text-[7px] font-extrabold uppercase text-slate-400 font-extrabold">Locked</span>
            </div>
          </div>
        </div>
      </div>

      <div className="text-[9px] text-slate-500">
        Milestone advancement requires meeting minimum accuracy targets in all core categories.
      </div>
    </div>
  );
}

// 9. Rewards System
function RewardsSystemWidget() {
  const [activeBadge, setActiveBadge] = useState(null);

  const badges = [
    { title: "Trap Breaker", desc: "Identify and skip 5 time traps in under 15 seconds.", icon: ShieldCheck, color: "text-[#9B8FFF] bg-purple-500/10 border-purple-500/20" },
    { title: "Streak Titan", desc: "Maintain a study streak for 15 consecutive days.", icon: Flame, color: "text-amber-500 bg-amber-500/10 border-amber-500/20" },
    { title: "Accuracy Guru", desc: "Achieve >90% accuracy on a full Sectional Test.", icon: Award, color: "text-emerald-500 bg-emerald-500/10 border-emerald-500/20" }
  ];

  return (
    <div className="bg-[#0B0F19] border border-slate-800 rounded-3xl p-6 h-72 flex flex-col justify-between shadow-2xl text-center relative overflow-hidden">
      <span className="text-[10px] font-black uppercase text-[#9B8FFF] tracking-widest block">Premium Achievement Pane</span>
      
      <div className="my-auto space-y-4">
        <div className="flex justify-between items-center">
          <div className="text-left">
            <span className="text-[8px] font-black text-[#9B8FFF] uppercase block">Current Rank</span>
            <span className="text-xs font-black text-white">Level 18 - Contender</span>
          </div>
          <div className="text-right">
            <span className="text-[8px] font-bold text-slate-400 block">Current XP</span>
            <span className="text-xs font-bold text-slate-300">7,240 / 10,000</span>
          </div>
        </div>
        
        <div className="h-2 bg-slate-900 border border-slate-800/80 rounded-full overflow-hidden">
          <motion.div initial={{ width: 0 }} whileInView={{ width: "72.4%" }} className="h-full bg-gradient-to-r from-[#5B4DFF] to-[#9B8FFF] rounded-full" />
        </div>

        <div className="flex justify-center gap-3">
          {badges.map((badge, idx) => {
            const Icon = badge.icon;
            const isActive = activeBadge === idx;
            return (
              <button
                key={idx}
                onClick={() => setActiveBadge(isActive ? null : idx)}
                className={`w-11 h-11 rounded-xl border flex items-center justify-center transition-all ${badge.color} ${
                  isActive ? "scale-110 shadow-[0_0_12px_rgba(91,77,255,0.4)] animate-pulse" : "hover:scale-105"
                }`}
              >
                <Icon size={18} />
              </button>
            );
          })}
        </div>

        <AnimatePresence>
          {activeBadge !== null && (
            <motion.div
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 5 }}
              className="p-2.5 rounded-xl bg-slate-950 border border-slate-900 text-left"
            >
              <h5 className="text-[10px] font-black text-white">{badges[activeBadge].title}</h5>
              <p className="text-[9px] text-slate-400 mt-0.5 leading-relaxed">{badges[activeBadge].desc}</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <span className="text-[8px] text-slate-500">
        *Rewards act as momentum loops to maintain daily practice routines.
      </span>
    </div>
  );
}

// 10. Mission System
function MissionSystemWidget() {
  const [completed, setCompleted] = useState([false, false, false]);

  const toggleTask = (index) => {
    setCompleted((prev) => {
      const next = [...prev];
      next[index] = !next[index];
      return next;
    });
  };

  const completedCount = completed.filter(Boolean).length;
  const progressPercent = Math.round((completedCount / completed.length) * 100);

  const missions = [
    "Syllabus: Solve CI Multipliers Assignment (15m)",
    "Strategy: Complete 5 Quad-4 skipping exercises (10m)",
    "Revision: Correct 4 yesterday's mistakes in Error Book (15m)"
  ];

  return (
    <div className="bg-white border border-slate-200 rounded-3xl p-6 h-72 flex flex-col justify-between shadow-lg text-left">
      <div className="flex justify-between items-center">
        <span className="text-[10px] font-black uppercase text-[#5B4DFF] tracking-widest">Today's Daily Checklist</span>
        <span className="px-2 py-0.5 rounded bg-indigo-50 border border-indigo-100 text-[9px] font-black text-[#5B4DFF]">
          {progressPercent}% Complete
        </span>
      </div>

      <div className="space-y-2.5 my-auto">
        {missions.map((mission, idx) => {
          const isDone = completed[idx];
          return (
            <button
              key={idx}
              onClick={() => toggleTask(idx)}
              className="w-full flex items-center gap-3 p-2 rounded-xl border border-slate-100/50 hover:bg-slate-50 transition-colors text-left"
            >
              <div className={`w-4 h-4 rounded border flex items-center justify-center shrink-0 transition-colors ${
                isDone ? "bg-emerald-500 border-emerald-500 text-white" : "border-slate-300 bg-white"
              }`}>
                {isDone && <Check size={10} strokeWidth={4} />}
              </div>
              <span className={`text-[11px] font-bold transition-all ${isDone ? "text-slate-400 line-through" : "text-slate-800"}`}>
                {mission}
              </span>
            </button>
          );
        })}
      </div>

      <div className="h-1 bg-slate-100 rounded-full overflow-hidden border border-slate-200/40">
        <div className="h-full bg-emerald-500 transition-all duration-500" style={{ width: `${progressPercent}%` }} />
      </div>
    </div>
  );
}

// 11. Streak System
function StreakSystemWidget() {
  const cells = [
    4, 4, 3, 0, 4, 3, 4,
    4, 4, 2, 4, 4, 0, 4,
    4, 3, 4, 4, 4, 4, 3,
    4, 4, 4, 4, 3, 4, 4
  ];

  return (
    <div className="bg-[#0B0F19] border border-slate-800 rounded-3xl p-6 h-72 flex flex-col justify-between shadow-2xl text-center">
      <span className="text-[10px] font-black uppercase text-[#9B8FFF] tracking-widest block">Habit Consistency Chain</span>

      <div className="my-auto space-y-4">
        <div className="flex justify-center items-center gap-2.5">
          <div className="w-10 h-10 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-amber-500 flex items-center justify-center animate-bounce">
            <Flame size={20} className="fill-current" />
          </div>
          <div className="text-left">
            <div className="text-2xl font-black text-white tracking-tight">18 Days Active</div>
            <span className="text-[9px] font-bold text-slate-400 uppercase">Streak Momentum Active</span>
          </div>
        </div>

        <div className="grid grid-cols-7 gap-1.5 justify-center max-w-[160px] mx-auto">
          {cells.map((level, i) => {
            let color = "bg-slate-900 border-slate-800/80";
            if (level === 2) color = "bg-purple-900/40 border-purple-800/20";
            if (level === 3) color = "bg-purple-700/60 border-purple-600/30";
            if (level === 4) color = "bg-[#5B4DFF] border-[#5B4DFF]/50 shadow-[0_0_8px_rgba(91,77,255,0.4)]";
            return (
              <div
                key={i}
                className={`w-4 h-4 rounded-sm border ${color} transition-all duration-300`}
              />
            );
          })}
        </div>
      </div>

      <span className="text-[8px] text-slate-500">
        *Calendar logs consecutive study completions. Missing a day resets active streak bonuses.
      </span>
    </div>
  );
}

// 12. Smart Skipping
function SmartSkippingWidget() {
  const [selectedQuestion, setSelectedQuestion] = useState(0);

  const questions = [
    { quad: "Quadrant 1: Attempt First", desc: "High Yield & Easy. Solve immediately to secure initial marks.", border: "border-emerald-500 bg-emerald-500/10 text-emerald-400" },
    { quad: "Quadrant 2: Attempt Carefully", desc: "High Yield but Hard. Attempt after securing all easy marks.", border: "border-amber-500 bg-amber-500/10 text-amber-400" },
    { quad: "Quadrant 3: Optional", desc: "Low Frequency & Easy. Attempt at the end of sections to boost score.", border: "border-indigo-500 bg-indigo-500/10 text-indigo-400" },
    { quad: "Quadrant 4: Skip Immediately", desc: "Low Yield & Hard. Examiner trap designed to waste time. Skip under 15 seconds.", border: "border-rose-500 bg-rose-500/10 text-rose-400" }
  ];

  return (
    <div className="bg-white border border-slate-200 rounded-3xl p-6 h-72 flex flex-col justify-between shadow-lg text-left">
      <span className="text-[10px] font-black uppercase text-[#5B4DFF] tracking-widest block mb-2">Priority Matrix Selector</span>

      <div className="flex gap-1 justify-center mb-2">
        {questions.map((q, i) => (
          <button
            key={i}
            onClick={() => setSelectedQuestion(i)}
            className={`px-2 py-1 rounded-lg text-[9px] font-black transition-all ${
              selectedQuestion === i ? "bg-slate-900 text-white" : "bg-slate-100 text-slate-500 hover:bg-slate-200"
            }`}
          >
            Q{i + 1}
          </button>
        ))}
      </div>

      <div className={`p-4 rounded-2xl border-2 my-auto transition-all duration-500 ${questions[selectedQuestion].border}`}>
        <span className="text-[8px] font-black uppercase tracking-wider block opacity-70">Strategic Quadrant</span>
        <h4 className="text-xs font-black mt-0.5">{questions[selectedQuestion].quad}</h4>
        <p className="text-[10px] font-bold mt-1.5 leading-relaxed opacity-90">{questions[selectedQuestion].desc}</p>
      </div>

      <span className="text-[8px] text-slate-400 text-center">
        *Tapping Q1-Q4 shows dynamic routing into target decision quadrants.
      </span>
    </div>
  );
}

// 13. Time Trap Detection
function TimeTrapWidget() {
  const [selectedNode, setSelectedNode] = useState(4); // default to trap

  const nodes = [
    { label: "Q1", time: "40s", status: "Correct", desc: "Standard arithmetic. Solved inside average threshold.", color: "bg-emerald-500 border-emerald-500 text-white" },
    { label: "Q2", time: "35s", status: "Correct", desc: "Basic vocabulary passage. Fast pacing.", color: "bg-emerald-500 border-emerald-500 text-white" },
    { label: "Q3", time: "15s", status: "Skipped", desc: "Identified rare permutation trap. Strategic skip.", color: "bg-indigo-500 border-indigo-500 text-white" },
    { label: "Q4", time: "45s", status: "Correct", desc: "Linear arrangement. Clean logical matrix.", color: "bg-emerald-500 border-emerald-500 text-white" },
    { label: "Q5", time: "185s", status: "Time Trap Flagged", desc: "Spent 3+ minutes on obscure modern geometry. Lost marks & ruined pacing.", color: "bg-rose-500 border-rose-500 text-white animate-pulse shadow-[0_0_12px_rgba(239,68,68,0.6)]" },
    { label: "Q6", time: "22s", status: "Correct", desc: "Percentages conversion. High speed solve.", color: "bg-emerald-500 border-emerald-500 text-white" }
  ];

  return (
    <div className="bg-[#0B0F19] border border-slate-800 rounded-3xl p-6 h-72 flex flex-col justify-between shadow-2xl text-left">
      <span className="text-[10px] font-black uppercase text-[#9B8FFF] tracking-widest block mb-2">Attempt Timeline Analyzer</span>

      <div className="flex justify-between items-center relative my-auto py-2">
        <div className="absolute left-2 right-2 h-0.5 bg-slate-800 z-0" />
        
        {nodes.map((node, i) => {
          const isSelected = selectedNode === i;
          return (
            <button
              key={i}
              onClick={() => setSelectedNode(i)}
              className={`w-7 h-7 rounded-full border text-[9px] font-black flex items-center justify-center z-10 transition-transform ${node.color} ${
                isSelected ? "scale-125 ring-2 ring-white/20" : "hover:scale-110"
              }`}
            >
              {node.label}
            </button>
          );
        })}
      </div>

      <div className="bg-slate-950 p-3 rounded-2xl border border-slate-900 flex justify-between items-start gap-4 min-h-[75px]">
        <div>
          <h5 className="text-[11px] font-black text-white">{nodes[selectedNode].status} ({nodes[selectedNode].time})</h5>
          <p className="text-[9px] text-slate-400 mt-1 leading-relaxed">{nodes[selectedNode].desc}</p>
        </div>
      </div>

      <span className="text-[8px] text-slate-500 text-center">
        *Interactive: Tap timeline nodes to inspect solving duration details and skipping ROI.
      </span>
    </div>
  );
}

// 14. Expected Percentile Tracking
function ExpectedPercentileWidget() {
  return (
    <div className="bg-white border border-slate-200 rounded-3xl p-6 h-72 flex flex-col justify-between shadow-lg text-left">
      <span className="text-[10px] font-black uppercase text-[#5B4DFF] tracking-widest block">Projected Growth Curve</span>

      <div className="h-28 relative my-auto">
        <svg className="w-full h-full" viewBox="0 0 100 40" preserveAspectRatio="none">
          <defs>
            <linearGradient id="gradientPercentile" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#5B4DFF" stopOpacity="0.15"/>
              <stop offset="100%" stopColor="#5B4DFF" stopOpacity="0"/>
            </linearGradient>
          </defs>
          
          <line x1="0" y1="10" x2="100" y2="10" stroke="#F1F5F9" strokeWidth="0.5" />
          <line x1="0" y1="20" x2="100" y2="20" stroke="#F1F5F9" strokeWidth="0.5" />
          <line x1="0" y1="30" x2="100" y2="30" stroke="#F1F5F9" strokeWidth="0.5" />

          <path d="M0,38 Q30,35 60,20 T100,5 L100,40 L0,40 Z" fill="url(#gradientPercentile)" />
          
          <path d="M0,38 Q30,35 60,20 T100,5" fill="none" stroke="#5B4DFF" strokeWidth="2" strokeLinecap="round" />
          
          <circle cx="0" cy="38" r="2" fill="#5B4DFF" />
          <circle cx="30" cy="35" r="2" fill="#5B4DFF" />
          <circle cx="60" cy="20" r="2.5" fill="#5B4DFF" className="animate-ping" />
          <circle cx="60" cy="20" r="2" fill="#5B4DFF" />
          <circle cx="100" cy="5" r="2" fill="#5B4DFF" />
          
          <text x="5" y="32" fontSize="3" className="fill-slate-400 font-bold uppercase">Base</text>
          <text x="35" y="28" fontSize="3" className="fill-slate-400 font-bold uppercase">Qualifier</text>
          <text x="65" y="15" fontSize="3.5" className="fill-[#5B4DFF] font-black uppercase">Active Milestone</text>
          <text x="82" y="10" fontSize="3" className="fill-slate-400 font-bold uppercase">Target 99%ile</text>
        </svg>
      </div>

      <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-100 flex justify-between items-center">
        <div>
          <span className="text-[8px] font-bold text-slate-400 uppercase block">Active Readiness State</span>
          <span className="text-[11px] font-black text-slate-800">Milestones 3–5 Range</span>
        </div>
        <div className="text-right">
          <span className="text-[8px] font-bold text-slate-400 uppercase block">Milestone Status</span>
          <span className="text-[11px] font-black text-emerald-500">On Track</span>
        </div>
      </div>
    </div>
  );
}

// Map index to each of the 14 widgets
const featuresWidgetsMap = [
  GuidedLearningWidget,
  TopicTestsWidget,
  SectionTestsWidget,
  MockTestsWidget,
  PerformanceAnalyticsWidget,
  RevisionEngineWidget,
  AdaptiveReinforcementWidget,
  ProgressTrackingWidget,
  RewardsSystemWidget,
  MissionSystemWidget,
  StreakSystemWidget,
  SmartSkippingWidget,
  TimeTrapWidget,
  ExpectedPercentileWidget
];

// --- MAIN REDESIGNED FEATURES PAGE ---
export function FeaturesPage() {
  const [selectedCluster, setSelectedCluster] = useState("Learn");

  const features = [
    {
      title: "Guided Learning",
      headline: "Never wonder what to study tomorrow.",
      purpose: "Provides a clear roadmap from foundation to CAT readiness.",
      problem: "Aspirants waste hours planning study schedules instead of actually studying.",
      works: "Our algorithm automatically prepares tomorrow's mission based on how you performed today.",
      benefit: "You focus 100% on learning. We handle the strategy.",
      customRender: () => (
        <div className="pt-4 border-t border-slate-900 space-y-5">
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            Every day combines concept learning, practice, revision, previous-year questions and CAT application into one guided learning session. You simply complete today's mission, and the system prepares tomorrow.
          </p>
          
          <div className="space-y-2">
            <span className="text-[9px] font-black uppercase text-[#9B8FFF] tracking-wider block mb-3">The Daily Guided Flow</span>
            
            <div className="flex flex-col gap-1.5 pl-2 relative">
              <div className="absolute left-[13px] top-4 bottom-4 w-px bg-gradient-to-b from-[#5B4DFF]/50 via-purple-500/30 to-[#5B4DFF]/50 animate-dashMove" style={{ strokeDasharray: "4, 4" }}></div>
              
              {[
                { step: "Today's Session", color: "text-white bg-[#5B4DFF]" },
                { step: "Learn Concepts", color: "text-slate-300 bg-slate-800 border border-slate-700" },
                { step: "Practice Questions", color: "text-slate-300 bg-slate-800 border border-slate-700" },
                { step: "Revision", color: "text-slate-300 bg-slate-800 border border-slate-700" },
                { step: "Previous Year Questions", color: "text-slate-300 bg-slate-800 border border-slate-700" },
                { step: "Mixed CAT Challenge", color: "text-slate-300 bg-slate-800 border border-slate-700" },
                { step: "Performance Updated", color: "text-slate-300 bg-slate-800 border border-slate-700" },
                { step: "Tomorrow's Session", color: "text-white bg-emerald-500" },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3 relative z-10">
                  <div className={`w-2.5 h-2.5 rounded-full ${item.color} shadow-sm shadow-black/20`} />
                  <span className={`text-[11px] sm:text-xs font-bold ${i === 0 || i === 7 ? "text-white" : "text-slate-400"}`}>
                    {item.step}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )
    },
    {
      title: "Topic Tests",
      headline: "Fix conceptual gaps before they become habits.",
      purpose: "Target specific, granular concepts for direct practice.",
      problem: "Massive mixed exercises hide exactly where you are losing marks.",
      works: "Generates custom, focused quizzes targeting very specific sub-topics.",
      benefit: "Fortifies your core fundamentals before you move to complex applications.",
    },
    {
      title: "Section Tests",
      headline: "Master section timing without the exhaustion of a full mock.",
      purpose: "Simulate individual exam slots under strict time limits.",
      problem: "Taking full 2-hour mocks every day leads to burnout and fatigue.",
      works: "Provides dedicated 40-minute slot tests that mirror exact section patterns.",
      benefit: "Allows routine, focused diagnostics without draining your energy.",
    },
    {
      title: "Mock Tests",
      headline: "Condition your exam stamina and lock in confidence.",
      purpose: "Provide full-length simulations mimicking national CAT test patterns.",
      problem: "Unpredictable exam conditions trigger anxiety and poor time management.",
      works: "Simulates full exam boundaries with deep, multi-layered performance reports.",
      benefit: "Builds exam stamina and verifies your overall readiness.",
    },
    {
      title: "Performance Analytics",
      headline: "Expose exactly where you are losing time and marks.",
      purpose: "Deliver clear insights outlining your conceptual accuracy and speed.",
      problem: "Standard scorecards only show total marks, hiding the real reasons behind a low score.",
      works: "Evaluates your time allocation and maps errors directly to syllabus sections.",
      benefit: "Identifies the exact strategic blocks that are hindering your percentile.",
    },
    {
      title: "Revision Engine",
      headline: "Revise concepts right before you forget them.",
      purpose: "Protect your memory retention using spaced repetition.",
      problem: "Students study new topics while completely forgetting the ones they learned last month.",
      works: "Automatically schedules review intervals just as your memory of a concept begins to fade.",
      benefit: "Locks formulas and rules into your long-term memory permanently.",
    },
    {
      title: "Adaptive Reinforcement",
      headline: "Practice at the exact difficulty level you need right now.",
      purpose: "Customize practice difficulty in real-time based on your current skill.",
      problem: "Static books are either demoralizingly difficult or boringly easy.",
      works: "Increases difficulty as you improve, and steps back if you start making mistakes.",
      benefit: "Keeps you in the perfect learning zone, reinforcing basics before climbing higher.",
    },
    {
      title: "Progress Tracking",
      headline: "Always know exactly how close you are to finishing.",
      purpose: "Visualize your entire syllabus journey and phase benchmarks.",
      problem: "Aspirants study blindly, unsure if they are actually making meaningful progress.",
      works: "Maintains a live map of your finished activities and your next milestone.",
      benefit: "Builds strong motivation by showing you a clear, achievable finish line.",
    },
    {
      title: "Rewards",
      headline: "Stay motivated through the hardest parts of preparation.",
      purpose: "Provide engaging milestones that reward your consistency.",
      problem: "Self-preparation is lonely and it is incredibly easy to lose momentum.",
      works: "Grants exclusive badges and level-ups as you complete your active tasks.",
      benefit: "Uses positive reinforcement to keep your study momentum high, even on tough days.",
    },
    {
      title: "Mission Objectives",
      headline: "Complete today's mission. We'll handle the rest.",
      purpose: "Break overwhelming syllabus goals into manageable tasks.",
      problem: "Vast syllabi cause strategic paralysis, preventing any real study from happening.",
      works: "Converts massive weekly goals into specific, actionable steps.",
      benefit: "Maintains clear focus: just open the app, finish your checklist, and relax.",
    },
    {
      title: "Momentum Tracker",
      headline: "Build a bulletproof study habit.",
      purpose: "Encourage consistency through visual progress trackers.",
      problem: "Inconsistent preparation leaves huge gaps between study days.",
      works: "Maintains a live calendar tracking consecutive days where you completed a section.",
      benefit: "Engineers a powerful habit by encouraging you to never break the chain.",
    },
    {
      title: "Smart Skipping",
      headline: "Learn which questions to leave, not just which ones to solve.",
      purpose: "Condition fast question selection to maximize your overall score.",
      problem: "Aspirants waste 5-8 minutes attempting difficult ego-trap questions.",
      works: "Schedules specific filtering exercises to teach you how to spot traps in 15 seconds.",
      benefit: "Saves valuable minutes, reserving your energy for high-ROI questions.",
      customRender: () => (
        <div className="grid sm:grid-cols-2 gap-4 pt-4 border-t border-slate-900">
          <div>
            <span className="text-[9px] font-black uppercase text-emerald-400 tracking-wider">The Benefit (Why it matters)</span>
            <p className="text-xs text-[#9B8FFF] font-bold mt-1 leading-relaxed">
              Saves valuable minutes on exam day, preserving your energy for high-ROI questions.
            </p>
          </div>
          <div>
            <span className="text-[9px] font-black uppercase text-rose-500 tracking-wider">The Problem</span>
            <p className="text-xs text-slate-400 mt-1 leading-relaxed">
              Aspirants waste 5-8 minutes attempting difficult ego-trap questions, ruining their percentile.
            </p>
          </div>
          <div className="sm:col-span-2 mt-2">
            <span className="text-[9px] font-black uppercase text-slate-500 tracking-wider">How We Fix It (Methodology)</span>
            <p className="text-xs text-slate-400 mt-1 leading-relaxed">
              We schedule specific speed-filtering exercises designed to condition fast question selection, teaching you exactly how to spot and skip an examiner's trap in under 15 seconds.
            </p>
          </div>
        </div>
      )
    },
    {
      title: "Time Trap Detection",
      headline: "Identify questions that waste your time before they cost you marks.",
      purpose: "Flag specific questions where your attempts took far too long.",
      problem: "Students ignore pacing, completely failing to recognize where they lost time.",
      works: "Monitors your response times, tagging any attempt that exceeded safe limits.",
      benefit: "Plugs strategic time leaks before they ruin your actual exam score.",
    },
    {
      title: "Expected Percentile Tracking",
      headline: "Know exactly where you stand against the competition.",
      purpose: "Provide realistic percentile forecasts based on competitive benchmarks.",
      problem: "Raw mock scores are difficult to evaluate without knowing the difficulty level.",
      works: "Maps your raw accuracy parameters to current competitive statistics.",
      benefit: "Keeps your targets realistic and helps you map out exactly how to improve.",
    },
  ];

  const clusters = {
    Learn: {
      desc: "Structured linear syllabus pathways built entirely on cognitive retention science, completely eliminating preparation planning stress.",
      items: ["Guided Learning", "Progress Tracking", "Mission System"]
    },
    Practice: {
      desc: "Granular concept tests, strict segment slot simulations, and full national mocks engineered to condition active retrieval.",
      items: ["Topic Tests", "Section Tests", "Mock Tests"]
    },
    Analyze: {
      desc: "Apple-quality pacing algorithms and expectation indicators uncovering precise strategic performance leaks.",
      items: ["Performance Analytics", "Time Trap Detection", "Expected Percentile Tracking"]
    },
    Improve: {
      desc: "Spaced recall engines, dynamic reinforcement, and phase builders addressing specific errors before progression.",
      items: ["Revision Engine", "Adaptive Reinforcement"]
    },
    Master: {
      desc: "Habit-forming streak trackers, gamified badges, and time-saving prioritization frameworks building elite attempt speeds.",
      items: ["Rewards System", "Streak System", "Smart Skipping"]
    }
  };
  return (
    <div className="bg-slate-950 text-slate-100 min-h-screen overflow-x-hidden">
      
      {/* Custom Styles for Glow and Dashed line animations */}
      <style>{`
        @keyframes pulseGlow {
          0%, 100% { transform: scale(1); filter: drop-shadow(0 0 8px rgba(91,77,255,0.4)); opacity: 0.8; }
          50% { transform: scale(1.04); filter: drop-shadow(0 0 20px rgba(91,77,255,0.8)); opacity: 1; }
        }
        @keyframes dashMove {
          to { stroke-dashoffset: -20; }
        }
        .animate-pulseGlow {
          animation: pulseGlow 3s infinite ease-in-out;
        }
        .animate-dashMove {
          animation: dashMove 2.5s infinite linear;
        }
      `}</style>

      {/* SECTION 1: IMMERSIVE HERO */}
      <section className="relative pt-32 pb-24 px-6 md:px-12 flex flex-col items-center text-center overflow-hidden bg-gradient-to-b from-[#08071A] via-[#0D0B26] to-slate-950">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-[#5B4DFF]/10 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-[10%] right-[-10%] w-[45%] h-[45%] bg-[#9B8FFF]/10 rounded-full blur-[100px] pointer-events-none" />

        <div className="max-w-4xl mx-auto space-y-6 relative z-10">
          <motion.span
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="px-3.5 py-1 text-[10px] font-bold text-[#A5B4FC] bg-[#5B4DFF]/15 border border-[#5B4DFF]/25 rounded-full uppercase tracking-widest"
          >
            The Ultimate Preparation Machine
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl sm:text-5xl md:text-7xl font-black tracking-tight leading-[1.05] text-white"
          >
            A Structured CAT <br className="hidden sm:inline" />
            <span className="bg-gradient-to-r from-[#818CF8] via-[#a78bfa] to-white bg-clip-text text-transparent">Preparation System.</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-slate-400 text-sm sm:text-base md:text-lg max-w-2xl mx-auto leading-relaxed"
          >
            Know What To Study. Every Single Day. We remove the confusion, build consistency, and guide your daily preparation journey.
          </motion.p>
        </div>

        {/* Animated Ecosystem Map SVG */}
        <div className="w-full max-w-3xl h-[280px] sm:h-[350px] mt-16 relative z-10">
          <svg className="w-full h-full" viewBox="0 0 100 80">
            {/* Connecting Glow Paths */}
            <path d="M50,40 L15,20" stroke="#5B4DFF" strokeWidth="1" strokeDasharray="3, 3" className="animate-dashMove" />
            <path d="M50,40 L85,20" stroke="#5B4DFF" strokeWidth="1" strokeDasharray="3, 3" className="animate-dashMove" />
            <path d="M50,40 L85,60" stroke="#5B4DFF" strokeWidth="1" strokeDasharray="3, 3" className="animate-dashMove" />
            <path d="M50,40 L50,70" stroke="#5B4DFF" strokeWidth="1" strokeDasharray="3, 3" className="animate-dashMove" />
            <path d="M50,40 L15,60" stroke="#5B4DFF" strokeWidth="1" strokeDasharray="3, 3" className="animate-dashMove" />
            <path d="M50,40 L50,10" stroke="#5B4DFF" strokeWidth="1" strokeDasharray="3, 3" className="animate-dashMove" />

            {/* Nodes */}
            {/* Center: TESTRIGHTNOW Engine */}
            <g className="animate-pulseGlow">
              <circle cx="50" cy="40" r="7" fill="url(#gradientCenter)" stroke="#5B4DFF" strokeWidth="1.5" />
              <text x="50" y="41.5" fontSize="2.5" fontWeight="900" fill="#FFF" textAnchor="middle">ENGINE</text>
            </g>

            {/* Outer Nodes */}
            <g>
              <circle cx="15" cy="20" r="5" fill="#0B0F19" stroke="#5B4DFF" strokeWidth="1" />
              <text x="15" y="21" fontSize="2" fontWeight="800" fill="#9B8FFF" textAnchor="middle">Guided Learning</text>
            </g>
            <g>
              <circle cx="85" cy="20" r="5" fill="#0B0F19" stroke="#5B4DFF" strokeWidth="1" />
              <text x="85" y="21" fontSize="2" fontWeight="800" fill="#9B8FFF" textAnchor="middle">Revision</text>
            </g>
            <g>
              <circle cx="85" cy="60" r="5" fill="#0B0F19" stroke="#5B4DFF" strokeWidth="1" />
              <text x="85" y="61" fontSize="2" fontWeight="800" fill="#9B8FFF" textAnchor="middle">Mocks</text>
            </g>
            <g>
              <circle cx="50" cy="70" r="5" fill="#0B0F19" stroke="#5B4DFF" strokeWidth="1" />
              <text x="50" y="71" fontSize="2" fontWeight="800" fill="#9B8FFF" textAnchor="middle">Analytics</text>
            </g>
            <g>
              <circle cx="15" cy="60" r="5" fill="#0B0F19" stroke="#5B4DFF" strokeWidth="1" />
              <text x="15" y="61" fontSize="2" fontWeight="800" fill="#9B8FFF" textAnchor="middle">Reinforcement</text>
            </g>
            <g>
              <circle cx="50" cy="10" r="5" fill="#0B0F19" stroke="#5B4DFF" strokeWidth="1" />
              <text x="50" y="11" fontSize="2" fontWeight="800" fill="#9B8FFF" textAnchor="middle">Smart Skipping</text>
            </g>

            {/* Gradients */}
            <defs>
              <radialGradient id="gradientCenter" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#7C6CFF" />
                <stop offset="100%" stopColor="#5B4DFF" />
              </radialGradient>
            </defs>
          </svg>
        </div>
      </section>

      {/* SECTION 2: FEATURE ECOSYSTEM MAP */}
      <section className="py-24 px-6 md:px-12 bg-slate-900 border-y border-slate-800 relative">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-5 space-y-6 text-left">
            <span className="px-3 py-1 text-[10px] font-bold text-[#A5B4FC] bg-white/5 rounded-full uppercase tracking-wider border border-white/5">
              Interactive Blueprint
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Explore The <span className="text-[#9B8FFF]">Ecosystem Clusters</span>
            </h2>
            <p className="text-slate-400 text-sm leading-relaxed">
              Hover or click the clusters below to inspect how various feature sets organize and streamline different preparation stages.
            </p>

            {/* Selector list */}
            <div className="space-y-2 pt-4">
              {Object.keys(clusters).map((clusterName) => (
                <button
                  key={clusterName}
                  onClick={() => setSelectedCluster(clusterName)}
                  className={`w-full p-4 rounded-2xl text-left border flex items-center justify-between transition-all duration-300 ${
                    selectedCluster === clusterName
                      ? "bg-[#5B4DFF]/10 border-[#5B4DFF]/40 text-white"
                      : "bg-slate-950/40 border-slate-800 text-slate-500 hover:border-slate-700"
                  }`}
                >
                  <span className="text-sm font-bold">{clusterName} System</span>
                  <div className={`w-6 h-6 rounded-lg flex items-center justify-center border text-xs font-black transition-colors ${
                    selectedCluster === clusterName ? "bg-[#5B4DFF] border-[#5B4DFF] text-white" : "border-slate-800 text-slate-600"
                  }`}>
                    {clusterName[0]}
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7">
            {/* Cluster Display Card */}
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedCluster}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="bg-slate-950 border border-slate-800 rounded-3xl p-8 text-left space-y-6 shadow-2xl relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-40 h-40 bg-[#5B4DFF]/5 rounded-full blur-3xl pointer-events-none" />
                
                <div>
                  <span className="text-[10px] font-black uppercase text-[#9B8FFF] tracking-widest">Selected Cluster</span>
                  <h3 className="text-2xl font-black text-white mt-1">{selectedCluster} Module</h3>
                  <p className="text-slate-400 text-xs sm:text-sm mt-3 leading-relaxed">
                    {clusters[selectedCluster].desc}
                  </p>
                </div>

                <div className="pt-6 border-t border-slate-900 space-y-3">
                  <span className="text-[9px] font-extrabold uppercase text-slate-500 tracking-wider block">Child Features in this Cluster</span>
                  <div className="grid sm:grid-cols-2 gap-2">
                    {clusters[selectedCluster].items.map((feat) => (
                      <div key={feat} className="flex items-center gap-2 p-2 rounded-xl bg-slate-900 border border-slate-800/80">
                        <Check size={12} className="text-[#9B8FFF]" strokeWidth={3} />
                        <span className="text-xs font-bold text-white">{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

        </div>
      </section>

      {/* SECTION 3: FEATURE STORYTELLING */}
      <section className="py-12 bg-slate-950 relative">
        <div className="text-center mb-16 max-w-xl mx-auto px-6">
          <span className="px-3 py-1 text-[10px] font-bold text-[#A5B4FC] bg-[#5B4DFF]/15 border border-[#5B4DFF]/25 rounded-full uppercase tracking-wider">
            Preparation Framework
          </span>
          <h2 className="text-3xl lg:text-4xl font-extrabold text-white tracking-tight mt-3">
            The TESTRIGHTNOW <span className="text-[#9B8FFF]">Methodology</span>
          </h2>
          <p className="text-slate-500 text-xs sm:text-sm mt-2">
            Deep-dive explanations of exactly how our system guides your preparation every single day.
          </p>
        </div>

        <div className="space-y-12 max-w-7xl mx-auto">
          {features.map((item, idx) => {
            const WidgetComponent = featuresWidgetsMap[idx];
            const isEven = idx % 2 === 0;
            const isWidgetLeft = !isEven; // alternates left/right widget layouts
            
            // alternate bg-theme for high rhythmic visual flow
            const sectionBg = isEven 
              ? "bg-[#080713]/85 border-y border-[#5B4DFF]/5 shadow-[inset_0_0_30px_rgba(91,77,255,0.02)]" 
              : "bg-transparent";

            return (
              <div 
                key={idx} 
                className={`py-20 px-6 sm:px-12 md:px-20 rounded-[32px] transition-all duration-300 ${sectionBg}`}
              >
                <div className="grid lg:grid-cols-12 gap-12 items-center">
                  
                  {/* Left layout placement */}
                  {isWidgetLeft ? (
                    <div className="lg:col-span-6 w-full max-w-md mx-auto">
                      <WidgetComponent />
                    </div>
                  ) : null}

                  {/* Content Panel */}
                  <div className="lg:col-span-6 space-y-6 text-left">
                    <span className="px-3 py-0.5 rounded-lg text-[9px] font-black tracking-widest text-[#9B8FFF] bg-[#5B4DFF]/10 uppercase border border-[#5B4DFF]/20">
                      Feature {idx + 1}: {item.title}
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-black text-white tracking-tight leading-tight">
                      {item.headline}
                    </h3>
                    
                    {item.customRender ? (
                      item.customRender()
                    ) : (
                      <div className="grid sm:grid-cols-2 gap-4 pt-4 border-t border-slate-900">
                        <div>
                          <span className="text-[9px] font-black uppercase text-slate-500 tracking-wider">Purpose</span>
                          <p className="text-xs text-slate-300 mt-1 leading-relaxed">{item.purpose}</p>
                        </div>
                        <div>
                          <span className="text-[9px] font-black uppercase text-rose-500 tracking-wider">Core Problem Solved</span>
                          <p className="text-xs text-slate-400 mt-1 leading-relaxed">{item.problem}</p>
                        </div>
                        <div>
                          <span className="text-[9px] font-black uppercase text-slate-500 tracking-wider">How it Works</span>
                          <p className="text-xs text-slate-400 mt-1 leading-relaxed">{item.works}</p>
                        </div>
                        <div>
                          <span className="text-[9px] font-black uppercase text-emerald-400 tracking-wider">Student Outcome</span>
                          <p className="text-xs text-[#9B8FFF] font-bold mt-1 leading-relaxed">{item.benefit}</p>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Right layout placement */}
                  {!isWidgetLeft ? (
                    <div className="lg:col-span-6 w-full max-w-md mx-auto">
                      <WidgetComponent />
                    </div>
                  ) : null}

                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* SECTION 4: THE LEARNING HIERARCHY */}
      <section className="py-24 px-6 md:px-12 bg-slate-900 border-y border-slate-800 relative">
        <div className="max-w-6xl mx-auto text-center space-y-12">
          <div className="max-w-xl mx-auto space-y-4">
            <span className="px-3.5 py-1 text-[10px] font-bold text-[#A5B4FC] bg-[#5B4DFF]/15 border border-[#5B4DFF]/25 rounded-full uppercase tracking-wider">
              The Learning Hierarchy
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              A Structured Preparation <span className="text-[#9B8FFF]">System</span>
            </h2>
            <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">
              We are not a content library. We are a completely guided preparation framework. This is how your journey is structured from day one to exam day.
            </p>
          </div>

          {/* Flow diagram visual */}
          <div className="max-w-4xl mx-auto grid sm:grid-cols-5 gap-4 pt-8">
            {[
              { title: "6 Phases", desc: "Foundation to Mastery", bg: "bg-indigo-950/20 border-indigo-900/40 text-indigo-400" },
              { title: "10 Milestones", desc: "Strategic Checkpoints", bg: "bg-emerald-950/20 border-emerald-900/40 text-emerald-400" },
              { title: "Daily Sessions", desc: "Your Daily Mission", bg: "bg-purple-950/20 border-purple-900/40 text-purple-400" },
              { title: "Guided Activities", desc: "Learn, Practice, Revise", bg: "bg-pink-950/20 border-pink-900/40 text-pink-400" },
              { title: "CAT Ready", desc: "99+ Percentile Stamina", bg: "bg-rose-950/20 border-rose-900/40 text-rose-400" }
            ].map((node, i) => (
              <div 
                key={i} 
                className={`p-5 rounded-2xl border flex flex-col justify-between items-center text-center shadow-lg transition-transform hover:scale-103 relative ${node.bg}`}
              >
                <div className="w-8 h-8 rounded-full bg-slate-900 text-white text-xs font-black flex items-center justify-center border border-current shadow-sm shrink-0 mb-4">
                  {i + 1}
                </div>
                <div>
                  <h4 className="text-sm font-black uppercase tracking-wider">{node.title}</h4>
                  <p className="text-[11px] opacity-75 mt-1 leading-normal">{node.desc}</p>
                </div>
                
                {/* Connecting Arrow for Desktop */}
                {i < 4 && (
                  <div className="hidden sm:block absolute top-1/2 -right-4 transform -translate-y-1/2 text-slate-700">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12h14"></path>
                      <path d="m12 5 7 7-7 7"></path>
                    </svg>
                  </div>
                )}
                
                {/* Connecting Arrow for Mobile */}
                {i < 4 && (
                  <div className="block sm:hidden absolute -bottom-4 left-1/2 transform -translate-x-1/2 text-slate-700">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="rotate-90">
                      <path d="M5 12h14"></path>
                      <path d="m12 5 7 7-7 7"></path>
                    </svg>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5: WHY THIS MATTERS (EDITORIAL STORYTELLING) */}
      <section className="py-24 px-6 md:px-12 bg-gradient-to-b from-slate-950 via-[#070514] to-slate-950 relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-purple-500/5 rounded-full blur-[140px] pointer-events-none" />
        
        <div className="max-w-5xl mx-auto grid md:grid-cols-12 gap-12 items-center relative z-10">
          <div className="md:col-span-5 text-left space-y-5">
            <span className="px-3 py-0.5 rounded-lg text-[9px] font-black tracking-widest text-[#9B8FFF] bg-[#5B4DFF]/10 uppercase border border-[#5B4DFF]/20">
              The Strategic Difference
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white leading-tight tracking-tight">
              CAT Success Is <br className="hidden sm:inline" />
              Not About Working Harder. <br />
              <span className="bg-gradient-to-r from-[#A5B4FC] to-white bg-clip-text text-transparent">
                It's About Working Smarter.
              </span>
            </h2>
            <p className="text-slate-400 text-sm leading-relaxed">
              Standard prep methodologies force candidates into rigid routines with zero strategic feedback, creating high cognitive fatigue. TESTRIGHTNOW replaces active planning overhead with an automated, personal strategist.
            </p>
          </div>

          <div className="md:col-span-7 bg-slate-950/60 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6 text-left shadow-2xl backdrop-blur-md">
            <span className="text-[10px] font-black uppercase text-[#9B8FFF] tracking-widest">Methodology Contrast</span>
            
            <div className="space-y-4">
              <div className="p-4 rounded-2xl bg-rose-500/5 border border-rose-500/10 flex items-start gap-4">
                <div className="w-5 h-5 rounded-full bg-rose-500/10 border border-rose-500/20 text-rose-500 flex items-center justify-center shrink-0 mt-0.5 text-xs font-black">✕</div>
                <div>
                  <h4 className="text-xs font-black text-white">Standard Preparation Gaps</h4>
                  <p className="text-[11px] text-slate-400 mt-1 leading-relaxed">
                    Aspirants solve huge exercises randomly, study inconsistently without spaced review routines, neglect real-time pacing logs, and practice without remedial error isolators.
                  </p>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-emerald-500/5 border border-emerald-500/10 flex items-start gap-4">
                <div className="w-5 h-5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 flex items-center justify-center shrink-0 mt-0.5 text-xs font-black">✓</div>
                <div>
                  <h4 className="text-xs font-black text-white">The Coordinated System Solution</h4>
                  <p className="text-[11px] text-slate-400 mt-1 leading-relaxed">
                    TESTRIGHTNOW organizes every single study step. Syllabus progress is linear, memory strength decays trigger automated review Worksheets, and pacing trap drills train high attempt accuracy.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      
    </div>
  );
}

// --- PAGE: /knowledge-hub ---
export function KnowledgeHubPage() {
  const [activeCategory, setActiveCategory] = useState("All");

  const categories = [
    "All", "CAT Preparation", "VARC", "DILR", "Quantitative Aptitude", 
    "Mock Strategy", "Revision Strategy", "Exam Psychology", 
    "Time Management", "MBA Admissions", "College Insights"
  ];

  const factualChecklists = [
    {
      category: "Quantitative Aptitude",
      title: "Arithmetic Revision Checklist",
      desc: "A practical checklist for reviewing common arithmetic topics.",
      points: [
        "Review percentages and their applications.",
        "Practise ratios, proportions, and mixtures.",
        "Revisit simple and compound interest concepts.",
        "Work through time, speed, and distance problems.",
        "Check your understanding of profit and loss."
      ]
    },
    {
      category: "VARC",
      title: "Reading Comprehension Analysis Roadmap",
      desc: "A repeatable approach to reading passages and evaluating answers.",
      points: [
        "Identify the passage's central idea.",
        "Consider the author's purpose and tone.",
        "Check each answer against evidence in the passage.",
        "Distinguish stated information from inference.",
        "Review why each distractor is incorrect."
      ]
    },
    {
      category: "DILR",
      title: "DILR Caselet Selection Matrix",
      desc: "Questions to consider when choosing and solving a set.",
      points: [
        "Understand the information and conditions in the set.",
        "Organise useful details in a table, diagram, or grid.",
        "Track constraints and check them against your work.",
        "Choose a set that fits your current strengths and time.",
        "Verify each answer against all the given conditions."
      ]
    },
    {
      category: "Mock Strategy",
      title: "Mock Audit Guideline Framework",
      desc: "Review a mock to identify useful next steps for practice.",
      points: [
        "Classify mistakes as conceptual, reasoning, or calculation errors.",
        "Review questions that took longer than expected.",
        "Consider whether your question choices suited your strategy.",
        "Record concepts that need another round of practice.",
        "Set a small number of specific goals for your next study session."
      ]
    },
    {
      category: "Revision Strategy",
      title: "Revision Routine Checklist",
      desc: "Build a repeatable routine for revisiting concepts and mistakes.",
      points: [
        "Return to previously studied concepts regularly.",
        "Try recalling key ideas before checking your notes.",
        "Practise with questions that combine different concepts.",
        "Review your mistakes and note what you learned.",
        "Adjust your routine based on what you remember and where you need practice."
      ]
    },
  ];

  const filteredChecklists = activeCategory === "All"
    ? factualChecklists
    : factualChecklists.filter(c => c.category === activeCategory);

  return (
    <motion.div initial="hidden" animate="visible" variants={staggerContainer} className="pt-24 min-h-screen bg-[#F8FAFC]">
      <div className="max-w-5xl mx-auto px-6 py-12 text-center">
        <motion.span variants={fadeUp} className="px-3 py-1 text-xs font-semibold text-purple-600 bg-purple-50 rounded-full uppercase tracking-wider">
          Study Planning Resources
        </motion.span>
        <motion.h1 variants={fadeUp} className="text-4xl sm:text-5xl font-black text-slate-900 tracking-tight leading-[1.08] mt-4 mb-6">
          CAT Preparation <span className="text-[#5B4DFF]">Knowledge Hub</span>
        </motion.h1>
        <motion.p variants={fadeUp} className="text-slate-500 text-base max-w-2xl mx-auto leading-relaxed">
          Practical checklists to help organise CAT preparation, practice, and revision.
        </motion.p>
      </div>

      <div className="max-w-6xl mx-auto px-6 pb-20 space-y-8">
        {/* Category Filters */}
        <div className="flex flex-wrap justify-center gap-2">
          {categories.map((cat, i) => (
            <button
              key={i}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all duration-300 ${
                activeCategory === cat
                  ? "bg-[#5B4DFF] text-white shadow-sm"
                  : "bg-white text-slate-600 border border-slate-200/80 hover:bg-slate-50"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Content Framework */}
        <div className="grid sm:grid-cols-2 gap-6 pt-4">
          {filteredChecklists.length > 0 ? (
            filteredChecklists.map((check, idx) => (
              <div key={idx} className="bg-white border border-slate-200/60 p-6 rounded-2xl shadow-sm space-y-4">
                <div>
                  <span className="px-2 py-0.5 text-[9px] font-bold text-[#5B4DFF] bg-[#5B4DFF]/10 rounded uppercase">
                    {check.category}
                  </span>
                  <h3 className="text-lg font-black text-slate-950 mt-2">{check.title}</h3>
                  <p className="text-slate-500 text-xs mt-1">{check.desc}</p>
                </div>
                <div className="space-y-2 pt-2 border-t border-slate-50">
                  {check.points.map((p, i) => (
                    <div key={i} className="flex items-start gap-2.5 text-xs text-slate-700 leading-relaxed">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#5B4DFF] mt-1.5 shrink-0" />
                      <span>{p}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-2 text-center py-12 bg-white rounded-2xl border border-slate-200/50">
              <BookOpenCheck className="mx-auto text-slate-300 mb-2" size={32} />
              <p className="text-slate-500 text-sm font-semibold">No resources in this category yet.</p>
              <p className="text-slate-400 text-xs mt-1">Choose another category to browse available checklists.</p>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}

// --- PAGE: /faq ---
export function FAQPage() {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      q: "I already watch YouTube. Why do I need TESTRIGHTNOW?",
      a: "TESTRIGHTNOW provides a structured learning journey that organises study sessions and activities. You can review the student app to see how it fits your preparation routine.",
    },
    {
      q: "Can I prepare without joining expensive coaching?",
      a: "TESTRIGHTNOW offers a structured self-preparation platform for students and working professionals. Review the student app to decide whether it suits your preparation needs.",
    },
    {
      q: "I'm a complete beginner. Can I still start?",
      a: "The CAT Learning Journey is organised into four structured stages and ten milestones, starting from fundamental arithmetic and reading basics so anyone can build confidence step by step.",
    },
    {
      q: "I work full-time. Will I get enough time?",
      a: "Yes. Every session is designed as a manageable daily mission so students can make consistent progress without studying the entire day.",
    },
    {
      q: "Will I have to decide what to study every day?",
      a: "No. Every day's preparation has already been planned. Simply complete today's session and return tomorrow.",
    },
    {
      q: "Is this just another collection of videos, notes and PDFs?",
      a: "No. TESTRIGHTNOW is a structured preparation system that combines learning, practice, revision, previous-year questions and mock-based improvement into one guided daily journey.",
    },
    {
      q: "Can I start for free?",
      a: "Yes. CAT Explorer is the free starting point. CAT Focuser is a paid upgrade; current access details are available in the student app.",
    },
    {
      q: "What if I don't know where to begin?",
      a: "That's exactly why TESTRIGHTNOW exists. Open today's session. We'll guide you through the rest.",
    },
  ];

  return (
    <motion.div initial="hidden" animate="visible" variants={staggerContainer} className="pt-24 min-h-screen bg-[#F8FAFC]">
      <div className="max-w-3xl mx-auto px-6 py-12 text-center">
        <motion.span variants={fadeUp} className="px-3 py-1 text-xs font-semibold text-purple-600 bg-purple-50 rounded-full uppercase tracking-wider">
          Genuine Support
        </motion.span>
        <motion.h1 variants={fadeUp} className="text-4xl sm:text-5xl font-black text-slate-900 tracking-tight leading-[1.08] mt-4 mb-6">
          Frequently Asked <span className="text-[#5B4DFF]">Questions</span>
        </motion.h1>
        <motion.p variants={fadeUp} className="text-slate-500 text-base leading-relaxed">
          Find clear information about the learning journey, platform access and getting started.
        </motion.p>
      </div>

      <div className="max-w-3xl mx-auto px-6 pb-20 space-y-4">
        {faqs.map((faq, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div key={idx} className="bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden transition-all duration-300">
              <button
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                className="w-full flex items-center justify-between p-5 text-left text-sm sm:text-base font-bold text-slate-900 hover:text-[#5B4DFF] transition-colors"
              >
                <span>{faq.q}</span>
                <div className={`w-8 h-8 rounded-xl bg-slate-50 flex items-center justify-center text-slate-500 transition-transform duration-300 ${isOpen ? "rotate-180 bg-purple-50 text-[#5B4DFF]" : ""}`}>
                  <ChevronDown size={16} />
                </div>
              </button>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <div className="px-5 pb-5 pt-1 text-slate-600 text-xs sm:text-sm leading-relaxed border-t border-slate-50">
                      {faq.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </motion.div>
  );
}

// --- PAGE: /about ---
export function AboutPage({ onStartFree }) {
  return (
    <motion.div initial="hidden" animate="visible" variants={staggerContainer} className="pt-24 min-h-screen bg-[#F8FAFC]">
      <div className="max-w-5xl mx-auto px-6 py-12 text-center">
        <motion.span variants={fadeUp} className="px-3.5 py-1.5 text-xs font-bold text-[#5B4DFF] bg-indigo-50 border border-indigo-100 rounded-full uppercase tracking-wider">
          Founders &amp; Mission
        </motion.span>
        <motion.h1 variants={fadeUp} className="text-4xl sm:text-5xl font-black text-slate-950 tracking-tight leading-[1.08] mt-4 mb-5">
          Built by people who have <span className="bg-gradient-to-r from-[#5B4DFF] to-[#8075FF] bg-clip-text text-transparent">been there.</span>
        </motion.h1>
        <motion.p variants={fadeUp} className="text-slate-600 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
          IIM Indore and IIM Ahmedabad alumni. First-attempt CAT success. No paid coaching.
        </motion.p>
      </div>

      <div className="max-w-4xl mx-auto px-6 pb-20 space-y-10">
        {/* Editorial Story */}
        <motion.div variants={fadeUp} className="bg-white p-8 sm:p-12 rounded-[28px] border border-slate-200/80 shadow-sm space-y-6">
          <div className="flex items-center gap-3">
            <span className="h-3 w-3 rounded-full bg-[#5B4DFF]" />
            <span className="text-xs font-bold uppercase tracking-widest text-[#5B4DFF]">Our Story</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight leading-snug">
            &ldquo;You have the resources. Now get the right system.&rdquo;
          </h2>
          <p className="text-slate-600 text-base leading-relaxed">
            We understand the challenges of preparing for CAT independently. We&apos;ve experienced the importance of finding the right resources, maintaining consistency and knowing what to study next.
          </p>
          <p className="text-slate-600 text-base leading-relaxed">
            We built TESTRIGHTNOW to bring structure, academic quality and direction to aspirants who want to prepare seriously without depending on expensive coaching. Both of us prepared on our own schedules, alongside college and everyday commitments, and cracked CAT on our very first attempt.
          </p>
          <div className="border-l-4 border-[#5B4DFF] pl-5 py-2 my-6 bg-slate-50/80 rounded-r-2xl">
            <p className="text-slate-800 font-semibold text-base sm:text-lg italic leading-relaxed">
              &ldquo;Serious CAT preparation should be accessible to everyone with the ambition to pursue it.&rdquo;
            </p>
          </div>
        </motion.div>

        {/* Credibility Pillars */}
        <motion.div variants={fadeUp} className="grid sm:grid-cols-2 gap-6">
          <div className="bg-white p-7 rounded-2xl border border-slate-200/80 shadow-sm">
            <div className="w-10 h-10 rounded-xl bg-purple-50 text-[#5B4DFF] font-black text-sm flex items-center justify-center mb-4">
              IIM
            </div>
            <h3 className="text-base font-bold text-slate-950 mb-2">IIM Indore &amp; IIM Ahmedabad Alumni</h3>
            <p className="text-slate-600 text-sm leading-relaxed">
              Our curriculum design and sequence reflect the disciplined, high-velocity preparation methodologies practiced by graduates of India&apos;s premier management institutes.
            </p>
          </div>
          <div className="bg-white p-7 rounded-2xl border border-slate-200/80 shadow-sm">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 font-black text-sm flex items-center justify-center mb-4">
              1st
            </div>
            <h3 className="text-base font-bold text-slate-950 mb-2">First-Attempt Success Without Coaching</h3>
            <p className="text-slate-600 text-sm leading-relaxed">
              We did not attend full-time coaching centres. We proved that disciplined self-study, when powered by the right daily roadmap and deliberate practice, can earn an IIM seat.
            </p>
          </div>
        </motion.div>

        {/* Independent Platform Disclaimer */}
        <motion.div variants={fadeUp} className="bg-slate-50 rounded-2xl border border-slate-200/70 p-5 text-center">
          <p className="text-xs text-slate-500 leading-relaxed">
            <strong>Institutional Notice:</strong> TESTRIGHTNOW is an independent CAT preparation platform. Mention of Indian Institute of Management Indore and Indian Institute of Management Ahmedabad refers solely to the academic background of our founders. TESTRIGHTNOW is not officially affiliated with, endorsed by, or sponsored by any IIM or the CAT Convening Committee.
          </p>
        </motion.div>

        {/* Contact Support Card */}
        <motion.div
          variants={fadeUp}
          className="bg-white p-8 sm:p-10 rounded-[28px] border border-slate-200/80 shadow-sm text-center"
        >
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-indigo-50 text-[#5B4DFF] mb-4">
            <Phone size={22} />
          </div>
          <h3 className="text-xl font-extrabold text-slate-900 mb-2">Speak Directly With Us</h3>
          <p className="text-slate-600 text-sm leading-relaxed max-w-md mx-auto mb-6">
            Have questions about preparation strategy, curriculum coverage, or technical access? We respond promptly.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-6">
            <a
              href="tel:+919400325294"
              className="flex items-center gap-3 px-5 py-3 rounded-2xl bg-slate-50 hover:bg-slate-100 border border-slate-200 transition-colors w-full sm:w-auto"
            >
              <Phone size={16} className="text-[#5B4DFF]" />
              <div className="text-left">
                <span className="text-[10px] text-slate-400 font-semibold block">Phone</span>
                <span className="text-sm font-bold text-slate-900">+91 9400325294</span>
              </div>
            </a>
            <a
              href="mailto:testrightnow.edu@gmail.com"
              className="flex items-center gap-3 px-5 py-3 rounded-2xl bg-slate-50 hover:bg-slate-100 border border-slate-200 transition-colors w-full sm:w-auto"
            >
              <Mail size={16} className="text-[#5B4DFF]" />
              <div className="text-left">
                <span className="text-[10px] text-slate-400 font-semibold block">Email</span>
                <span className="text-sm font-bold text-slate-900">testrightnow.edu@gmail.com</span>
              </div>
            </a>
          </div>
          {onStartFree && (
            <div className="pt-4 border-t border-slate-100">
              <button
                onClick={onStartFree}
                className="h-11 px-7 rounded-xl bg-[#5B4DFF] text-white text-xs sm:text-sm font-bold shadow-md hover:bg-[#4F42F0] transition-all inline-flex items-center gap-2"
              >
                Start Your Preparation Free <ArrowRight size={14} />
              </button>
            </div>
          )}
        </motion.div>
      </div>
    </motion.div>
  );
}

// --- PAGE: /pricing ---
export function PricingPage({ onStartFree }) {
  const comparisonRows = [
    { feature: "Access to Initial Foundation Milestones", free: true, focuser: true },
    { feature: "Daily Preparation Roadmap & Mission View", free: true, focuser: true },
    { feature: "Mobile Web & Desktop Web Access", free: true, focuser: true },
    { feature: "Full 10 Milestones (All 4 Stages)", free: false, focuser: true },
    { feature: "Complete Session Hierarchy & Deep Concept Activities", free: false, focuser: true },
    { feature: "Deliberate Practice Sets with Instant Solutions", free: false, focuser: true },
    { feature: "Milestone Testing & Performance Diagnostics", free: false, focuser: true },
    { feature: "Automated Revision Scheduling & Streak Tracking", free: false, focuser: true },
    { feature: "Weak-Area Identification & Topic Insights", free: false, focuser: true },
    { feature: "Priority Email & WhatsApp Technical Support", free: false, focuser: true },
  ];

  return (
    <motion.div initial="hidden" animate="visible" variants={staggerContainer} className="pt-24 min-h-screen bg-[#F8FAFC]">
      <div className="max-w-5xl mx-auto px-6 py-12 text-center">
        <motion.span variants={fadeUp} className="px-3.5 py-1.5 text-xs font-bold text-[#5B4DFF] bg-indigo-50 border border-indigo-100 rounded-full uppercase tracking-wider">
          Trust-First Preparation
        </motion.span>
        <motion.h1 variants={fadeUp} className="text-4xl sm:text-5xl font-black text-slate-950 tracking-tight leading-[1.08] mt-4 mb-4">
          Don&apos;t take our word for it. <span className="bg-gradient-to-r from-[#5B4DFF] to-[#8075FF] bg-clip-text text-transparent">Try it first.</span>
        </motion.h1>
        <motion.p variants={fadeUp} className="text-slate-600 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
          Explore TESTRIGHTNOW without paying anything. Experience the learning journey, understand how it works and decide whether it fits your preparation.
        </motion.p>
        <motion.p variants={fadeUp} className="text-slate-500 text-sm max-w-xl mx-auto mt-2 leading-relaxed">
          If it works for you, we&apos;re here when you&apos;re ready to go further. If it doesn&apos;t, there&apos;s absolutely no pressure to pay.
        </motion.p>
      </div>

      <div className="max-w-5xl mx-auto px-6 pb-20 space-y-12">
        {/* Pricing Cards */}
        <div className="grid md:grid-cols-2 gap-8">
          {/* Free Plan */}
          <motion.div variants={fadeUp} className="bg-white rounded-[28px] border border-slate-200/80 p-8 flex flex-col justify-between shadow-sm">
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-slate-100 text-slate-700">Free Tier</span>
              </div>
              <h3 className="text-2xl font-black text-slate-900">CAT Explorer</h3>
              <p className="text-slate-600 text-sm mt-2 mb-6">
                Explore the learning interface, inspect the daily structure, and try foundation learning activities at zero cost.
              </p>
              <div className="mb-6 pb-6 border-b border-slate-100">
                <span className="text-4xl font-black text-slate-950">₹0</span>
                <span className="text-slate-400 text-sm ml-2 font-medium">Free forever</span>
              </div>
              <ul className="space-y-3 mb-8 text-sm text-slate-600">
                <li className="flex items-center gap-3">
                  <Check size={16} className="text-emerald-500 shrink-0" />
                  <span>Access to Foundation Milestones 1–3</span>
                </li>
                <li className="flex items-center gap-3">
                  <Check size={16} className="text-emerald-500 shrink-0" />
                  <span>Daily mission and learning direction overview</span>
                </li>
                <li className="flex items-center gap-3">
                  <Check size={16} className="text-emerald-500 shrink-0" />
                  <span>Cross-platform access on mobile and desktop</span>
                </li>
                <li className="flex items-center gap-3">
                  <Check size={16} className="text-emerald-500 shrink-0" />
                  <span>No credit card required to start</span>
                </li>
              </ul>
            </div>
            <button
              onClick={onStartFree}
              className="w-full h-12 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-sm font-bold transition-all"
            >
              Start Exploring
            </button>
          </motion.div>

          {/* Premium Plan */}
          <motion.div variants={fadeUp} className="bg-white rounded-[28px] border-2 border-[#5B4DFF] p-8 flex flex-col justify-between shadow-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 bg-[#5B4DFF] text-white text-[10px] font-black uppercase px-4 py-1.5 rounded-bl-xl tracking-wider">
              No-Pressure Upgrade
            </div>
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-indigo-50 text-[#5B4DFF]">Complete Access</span>
              </div>
              <h3 className="text-2xl font-black text-slate-900">CAT Focuser</h3>
              <p className="text-slate-600 text-sm mt-2 mb-6">
                Unlock the entire structured preparation curriculum: all 10 milestones, deliberate practice sets, milestone tests, and automated revision.
              </p>
              <div className="mb-6 pb-6 border-b border-slate-100">
                <span className="text-4xl font-black text-[#5B4DFF]">₹1,000</span>
                <span className="text-slate-500 text-sm ml-2 font-medium">One-time payment</span>
              </div>
              <ul className="space-y-3 mb-8 text-sm text-slate-700">
                <li className="flex items-center gap-3">
                  <Check size={16} className="text-[#5B4DFF] shrink-0" />
                  <span><strong>All 10 Milestones</strong> across 4 complete stages</span>
                </li>
                <li className="flex items-center gap-3">
                  <Check size={16} className="text-[#5B4DFF] shrink-0" />
                  <span>Full Session hierarchy with all concept activities</span>
                </li>
                <li className="flex items-center gap-3">
                  <Check size={16} className="text-[#5B4DFF] shrink-0" />
                  <span>Deliberate practice sets &amp; milestone test evaluations</span>
                </li>
                <li className="flex items-center gap-3">
                  <Check size={16} className="text-[#5B4DFF] shrink-0" />
                  <span>Automated revision scheduler &amp; progress diagnostics</span>
                </li>
                <li className="flex items-center gap-3">
                  <Check size={16} className="text-[#5B4DFF] shrink-0" />
                  <span>Single payment with access for the entire preparation cycle</span>
                </li>
              </ul>
            </div>
            <button
              onClick={onStartFree}
              className="w-full h-12 rounded-xl bg-[#5B4DFF] hover:bg-[#4F42F0] text-white text-sm font-bold shadow-[0_6px_16px_rgba(91,77,255,0.25)] transition-all flex items-center justify-center gap-2"
            >
              Upgrade When You&apos;re Ready <ArrowRight size={16} />
            </button>
          </motion.div>
        </div>

        {/* Feature Comparison Table */}
        <motion.div variants={fadeUp} className="bg-white rounded-[28px] border border-slate-200/80 p-6 sm:p-8 shadow-sm">
          <h3 className="text-xl font-bold text-slate-900 mb-6">Detailed Feature Comparison</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-slate-100 text-slate-400 text-xs uppercase tracking-wider">
                  <th className="py-3 pr-4 font-semibold">Curriculum &amp; Platform Capabilities</th>
                  <th className="py-3 px-4 font-semibold text-center">CAT Explorer</th>
                  <th className="py-3 pl-4 font-semibold text-center text-[#5B4DFF]">CAT Focuser</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {comparisonRows.map((row, i) => (
                  <tr key={i} className="hover:bg-slate-50/50">
                    <td className="py-3.5 pr-4 text-slate-700 font-medium">{row.feature}</td>
                    <td className="py-3.5 px-4 text-center">
                      {row.free ? (
                        <Check size={18} className="text-emerald-500 mx-auto" />
                      ) : (
                        <span className="text-slate-300 font-bold">—</span>
                      )}
                    </td>
                    <td className="py-3.5 pl-4 text-center">
                      {row.focuser ? (
                        <Check size={18} className="text-[#5B4DFF] mx-auto" />
                      ) : (
                        <span className="text-slate-300 font-bold">—</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>

        {/* Trust Clarifications */}
        <motion.div variants={fadeUp} className="bg-indigo-50/60 rounded-2xl border border-indigo-100 p-6 text-center text-sm text-slate-700 leading-relaxed">
          <p className="font-bold text-slate-900 mb-1">No payment required to get started.</p>
          <p>
            Upgrade only when you feel TESTRIGHTNOW is right for your preparation. No automatic renewals, no surprise debits, and no fake discounts.
          </p>
        </motion.div>
      </div>
    </motion.div>
  );
}

// --- PAGE: /contact ---
export function ContactPage() {
  return (
    <motion.div initial="hidden" animate="visible" variants={staggerContainer} className="pt-24 min-h-screen bg-[#F8FAFC]">
      <div className="max-w-5xl mx-auto px-6 py-12 text-center">
        <motion.span variants={fadeUp} className="px-3.5 py-1.5 text-xs font-bold text-[#5B4DFF] bg-indigo-50 border border-indigo-100 rounded-full uppercase tracking-wider">
          Direct Support
        </motion.span>
        <motion.h1 variants={fadeUp} className="text-4xl sm:text-5xl font-black text-slate-950 tracking-tight leading-[1.08] mt-4 mb-4">
          We&apos;re here to <span className="bg-gradient-to-r from-[#5B4DFF] to-[#8075FF] bg-clip-text text-transparent">help you prepare.</span>
        </motion.h1>
        <motion.p variants={fadeUp} className="text-slate-600 text-base max-w-xl mx-auto leading-relaxed">
          Reach our team directly for queries on admissions, curriculum pacing, payment support, or account setup.
        </motion.p>
      </div>

      <div className="max-w-4xl mx-auto px-6 pb-20 space-y-8">
        <div className="grid sm:grid-cols-2 gap-6">
          <motion.div variants={fadeUp} className="bg-white p-8 rounded-[24px] border border-slate-200/80 shadow-sm flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-[#5B4DFF] flex items-center justify-center mb-5">
                <Phone size={22} />
              </div>
              <h3 className="text-lg font-bold text-slate-950 mb-1">Telephone &amp; WhatsApp</h3>
              <p className="text-slate-500 text-xs sm:text-sm leading-relaxed mb-6">
                Available Monday to Saturday, 9:00 AM – 8:00 PM IST for quick guidance and technical help.
              </p>
            </div>
            <a
              href="tel:+919400325294"
              className="inline-flex items-center gap-2 text-base font-bold text-[#5B4DFF] hover:underline"
            >
              +91 9400325294 <ArrowRight size={16} />
            </a>
          </motion.div>

          <motion.div variants={fadeUp} className="bg-white p-8 rounded-[24px] border border-slate-200/80 shadow-sm flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-purple-50 text-[#5B4DFF] flex items-center justify-center mb-5">
                <Mail size={22} />
              </div>
              <h3 className="text-lg font-bold text-slate-950 mb-1">Email Support</h3>
              <p className="text-slate-500 text-xs sm:text-sm leading-relaxed mb-6">
                Send us your detailed queries, feedback, or payment receipts. We usually reply within a few hours.
              </p>
            </div>
            <a
              href="mailto:testrightnow.edu@gmail.com"
              className="inline-flex items-center gap-2 text-base font-bold text-[#5B4DFF] hover:underline break-all"
            >
              testrightnow.edu@gmail.com <ArrowRight size={16} />
            </a>
          </motion.div>
        </div>

        <motion.div variants={fadeUp} className="bg-white p-8 rounded-[24px] border border-slate-200/80 shadow-sm">
          <h3 className="text-base font-bold text-slate-950 mb-4">Frequently Contacted For</h3>
          <div className="grid sm:grid-cols-3 gap-4 text-left">
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-100">
              <h4 className="text-xs font-bold text-slate-900 mb-1">Preparation Pacing</h4>
              <p className="text-xs text-slate-500 leading-relaxed">Balancing daily milestones alongside full-time work or college exams.</p>
            </div>
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-100">
              <h4 className="text-xs font-bold text-slate-900 mb-1">CAT Focuser Activation</h4>
              <p className="text-xs text-slate-500 leading-relaxed">Instant assistance with Razorpay payment processing or account unlocks.</p>
            </div>
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-100">
              <h4 className="text-xs font-bold text-slate-900 mb-1">Mobile Web Access</h4>
              <p className="text-xs text-slate-500 leading-relaxed">Adding TESTRIGHTNOW to your smartphone home screen for daily travel prep.</p>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}

// --- PAGE: /learning-journey ---
export function LearningJourneyPage({ onStartFree }) {
  const stages = [
    {
      num: "STAGE 1",
      name: "Foundation",
      milestones: "Milestones 1–3",
      desc: "Master essential quantitative formulas, arithmetic fundamentals, reading speed baselines, and data interpretation logic.",
      color: "border-indigo-200 bg-indigo-50/70 text-indigo-900",
    },
    {
      num: "STAGE 2",
      name: "Intermediate",
      milestones: "Milestones 4–6",
      desc: "Expand into algebra, critical reasoning, complex seating arrangements, and multi-set logical puzzles with deliberate practice.",
      color: "border-purple-200 bg-purple-50/70 text-purple-900",
    },
    {
      num: "STAGE 3",
      name: "Advanced",
      milestones: "Milestones 7–9",
      desc: "Tackle higher-difficulty question types, develop smart 15-second skipping discipline, and refine speed and accuracy.",
      color: "border-violet-200 bg-violet-50/70 text-violet-900",
    },
    {
      num: "STAGE 4",
      name: "CAT Readiness",
      milestones: "Milestone 10",
      desc: "Full syllabus review, comprehensive milestone tests, targeted weak-area diagnostics, and final test-taking stamina.",
      color: "border-emerald-200 bg-emerald-50/70 text-emerald-900",
    },
  ];

  return (
    <motion.div initial="hidden" animate="visible" variants={staggerContainer} className="pt-24 min-h-screen bg-[#F8FAFC]">
      <div className="max-w-5xl mx-auto px-6 py-12 text-center">
        <motion.span variants={fadeUp} className="px-3.5 py-1.5 text-xs font-bold text-[#5B4DFF] bg-indigo-50 border border-indigo-100 rounded-full uppercase tracking-wider">
          Curriculum Roadmap
        </motion.span>
        <motion.h1 variants={fadeUp} className="text-4xl sm:text-5xl font-black text-slate-950 tracking-tight leading-[1.08] mt-4 mb-4">
          The Structured <span className="bg-gradient-to-r from-[#5B4DFF] to-[#8075FF] bg-clip-text text-transparent">Learning Journey</span>
        </motion.h1>
        <motion.p variants={fadeUp} className="text-slate-600 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
          Four stages. Ten milestones. Sessions organized into sequential activities. Designed to replace random prep with steady, measurable daily progress.
        </motion.p>
      </div>

      <div className="max-w-4xl mx-auto px-6 pb-20 space-y-12">
        {/* Stages Breakdown */}
        <div className="grid sm:grid-cols-2 gap-5">
          {stages.map((stage, idx) => (
            <motion.div
              key={idx}
              variants={fadeUp}
              className={`p-6 sm:p-7 rounded-[24px] border-2 ${stage.color} flex flex-col justify-between`}
            >
              <div>
                <span className="text-[10px] font-black tracking-widest uppercase opacity-60 block mb-1">
                  {stage.num} · {stage.milestones}
                </span>
                <h3 className="text-xl font-black text-slate-900 mb-2">{stage.name}</h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">{stage.desc}</p>
              </div>
              <div className="text-[11px] font-bold text-[#5B4DFF]">
                Guided sessions + Concept practice + Milestone tests
              </div>
            </motion.div>
          ))}
        </div>

        {/* Daily Structure Breakdown */}
        <motion.div variants={fadeUp} className="bg-white rounded-[28px] border border-slate-200/80 p-8 shadow-sm">
          <h3 className="text-xl font-bold text-slate-900 mb-4">The Hierarchy That Removes Daily Guesswork</h3>
          <p className="text-sm text-slate-600 leading-relaxed mb-6">
            Unlike static video repositories or endless question banks, TESTRIGHTNOW organizes your preparation into a three-tier hierarchy:
          </p>
          <div className="grid sm:grid-cols-3 gap-4 text-center">
            <div className="p-5 rounded-2xl bg-indigo-50/50 border border-indigo-100">
              <span className="text-xs font-bold text-[#5B4DFF] uppercase tracking-wider block mb-1">Level 1</span>
              <h4 className="text-base font-black text-slate-900 mb-1">Milestones</h4>
              <p className="text-xs text-slate-500 leading-relaxed">10 thematic stages dividing the full CAT curriculum into structured goals.</p>
            </div>
            <div className="p-5 rounded-2xl bg-purple-50/50 border border-purple-100">
              <span className="text-xs font-bold text-purple-600 uppercase tracking-wider block mb-1">Level 2</span>
              <h4 className="text-base font-black text-slate-900 mb-1">Sessions</h4>
              <p className="text-xs text-slate-500 leading-relaxed">Focused daily study units designed to fit into 45–90 minute study blocks.</p>
            </div>
            <div className="p-5 rounded-2xl bg-emerald-50/50 border border-emerald-100">
              <span className="text-xs font-bold text-emerald-600 uppercase tracking-wider block mb-1">Level 3</span>
              <h4 className="text-base font-black text-slate-900 mb-1">Activities</h4>
              <p className="text-xs text-slate-500 leading-relaxed">Discrete concept readings, timed practice sets, revisions, and test quizzes.</p>
            </div>
          </div>
        </motion.div>

        {/* CTA */}
        {onStartFree && (
          <motion.div variants={fadeUp} className="text-center pt-4">
            <button
              onClick={onStartFree}
              className="h-12 px-8 rounded-xl bg-[#5B4DFF] text-white text-sm font-bold shadow-[0_6px_20px_rgba(91,77,255,0.25)] hover:bg-[#4F42F0] transition-all"
            >
              Start Your Learning Journey Free
            </button>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}

// --- PAGE: /colleges ---
export function CollegesPage() {
  const admissionFactors = [
    {
      title: "Eligibility",
      description: "Check each programme's current academic and application requirements.",
    },
    {
      title: "CAT requirements",
      description: "Review the current CAT score, section, and cutoff requirements for each programme.",
    },
    {
      title: "Applicant profile",
      description: "Schools may consider academic history, work experience, diversity, or other profile factors.",
    },
    {
      title: "Selection process",
      description: "Check whether the process includes written assessments, discussions, interviews, or other stages.",
    },
  ];

  return (
    <motion.div initial="hidden" animate="visible" variants={staggerContainer} className="pt-24 min-h-screen bg-[#F8FAFC]">
      <div className="max-w-5xl mx-auto px-6 py-12 text-center">
        <motion.span variants={fadeUp} className="px-3 py-1 text-xs font-semibold text-purple-600 bg-purple-50 rounded-full uppercase tracking-wider">
          Admissions Guidance
        </motion.span>
        <motion.h1 variants={fadeUp} className="text-4xl sm:text-5xl font-black text-slate-900 tracking-tight leading-[1.08] mt-4 mb-6">
          Plan for MBA <span className="text-[#5B4DFF]">Admissions</span>
        </motion.h1>
        <motion.p variants={fadeUp} className="text-slate-500 text-base max-w-2xl mx-auto leading-relaxed">
          Admission requirements and selection criteria vary by institution and application cycle. Use this checklist to guide your research, then confirm current details with each institution.
        </motion.p>
      </div>

      <div className="max-w-5xl mx-auto px-6 pb-20 space-y-8">
        <motion.div variants={fadeUp} className="rounded-3xl border border-indigo-100 bg-indigo-50/70 p-6 sm:p-8 text-center">
          <h2 className="text-lg font-bold text-slate-950">Always verify the current admission policy</h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            Cutoffs, score weightings, eligibility rules, and deadlines can change between application cycles. Rely on each institution's official admissions information for decisions.
          </p>
        </motion.div>

        <motion.div variants={fadeUp} className="grid gap-5 sm:grid-cols-2">
          {admissionFactors.map((factor) => (
            <div key={factor.title} className="rounded-2xl border border-slate-200/60 bg-white p-6 shadow-sm">
              <h3 className="text-base font-bold text-slate-900">{factor.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{factor.description}</p>
            </div>
          ))}
        </motion.div>

        <p className="text-center text-sm leading-relaxed text-slate-500">
          This general checklist is not an admissions predictor. Meeting listed requirements does not guarantee selection.
        </p>
      </div>
    </motion.div>
  );
}

// --- COMMON FINAL PREMIUM CTA ---
export function FinalPremiumCTA({ onNavigate, onStartFree }) {
  return (
    <section className="px-6 lg:px-8 py-20 bg-white border-t border-slate-100 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="relative rounded-[32px] overflow-hidden shadow-[0_30px_70px_rgba(91,77,255,0.3)] border border-[#5B4DFF]/10">
          <div className="absolute inset-0 bg-gradient-to-r from-[#1E1B4B] via-[#312E81] to-[#4F46E5]" />
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-white/5 rounded-full blur-[90px] pointer-events-none" />

          <div className="relative z-10 px-8 py-16 sm:px-12 sm:py-20 lg:px-20 text-center max-w-4xl mx-auto space-y-8">
            <div className="space-y-4">
              <span className="px-3.5 py-1.5 text-[10px] font-bold text-white bg-white/10 rounded-full uppercase tracking-widest border border-white/10">
                Start Today
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white leading-tight tracking-tight">
                Your CAT preparation can start
                <br />
                <span className="bg-gradient-to-r from-[#A5B4FC] to-white bg-clip-text text-transparent">
                  with one clear step.
                </span>
              </h2>
              <p className="text-indigo-200 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto">
                Build consistency. Follow a structured journey. Know what to work on every day.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
              <button
                onClick={onStartFree}
                className="w-full sm:w-auto h-14 px-8 rounded-2xl bg-white text-[#5B4DFF] text-sm font-bold shadow-lg hover:scale-[1.03] transition-all flex items-center justify-center gap-2 group cursor-pointer"
              >
                START FREE <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </button>
              <button
                onClick={() => onNavigate("guided-learning")}
                className="w-full sm:w-auto h-14 px-8 rounded-2xl bg-transparent border border-white/20 text-white text-sm font-bold hover:bg-white/10 hover:border-white/40 transition-all cursor-pointer"
              >
                Explore the learning experience
              </button>
              <button
                onClick={() => onNavigate("strategy")}
                className="w-full sm:w-auto h-14 px-8 rounded-2xl bg-transparent border border-white/10 text-white/80 text-xs font-semibold hover:text-white transition-all cursor-pointer"
              >
                Learn Our Strategy
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
