import { Routes, Route, useLocation, useNavigate } from "react-router-dom";
import {
  ArrowRight,
  Calendar,
  Phone,
  Mail,
  RefreshCw,
  BarChart2,
  BookOpen,
  Clock3,
  RotateCcw,
  Check,
  Layers,
  Target,
  Compass,
  CheckCircle2,
} from "lucide-react";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import logo from "./assets/logo.png";
import CredibilitySection from "./components/CredibilitySection";
import LifestyleCarousel from "./components/LifestyleCarousel";
import {
  HowItWorksPage,
  KnowledgeHubPage,
  FAQPage,
  AboutPage,
  CollegesPage,
  PricingPage,
  ContactPage,
  LearningJourneyPage,
} from "./components/ExtendedSections";
import { PrivacyPolicyPage, TermsOfServicePage, RefundPolicyPage } from "./components/LegalPages";

import StickyHelpButton from "./components/StickyHelpButton";
import { STUDENT_APP_URL } from "./constants";
import dashboardScreenshot from "./assets/product/previews/dashboard-web.png";
import guidedLearningScreenshot from "./assets/product/previews/guided-learning-web.png";
import milestoneScreenshot from "./assets/product/previews/milestone-expanded-web.png";
import sessionActivitiesScreenshot from "./assets/product/previews/session-activities-web.png";
import mobileScreenshot1 from "./assets/product/mobile-screen-1.jpg";

function App() {
  const [mounted, setMounted] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  let currentPage = location.pathname.substring(1).replaceAll("_", "-");
  if (!currentPage) currentPage = "home";

  const handleNavigate = (page) => {
    if (page === "home" || page === "/") {
      navigate("/");
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      navigate(`/${page}`);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleStartFree = (source = "General") => {
    const refSessionId = localStorage.getItem("tr_session_id") || "";
    if (window.trackEvent) {
      window.trackEvent("signup_cta_clicked", "Marketing Website", source);
    }

    setTimeout(() => {
      window.location.href = `${STUDENT_APP_URL}${refSessionId ? `/?refSessionId=${refSessionId}` : ""}`;
    }, 150);
  };

  useEffect(() => {
    const frame = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <div
      className="bg-[#F8FAFC] min-h-screen font-['Inter'] selection:bg-indigo-100 selection:text-indigo-600 relative overflow-x-clip transition-opacity duration-500"
      style={{ opacity: mounted ? 1 : 0 }}
    >
      <Navbar currentPage={currentPage} setCurrentPage={handleNavigate} onStartFree={() => handleStartFree("Navbar")} />

      <AnimatePresence mode="wait">
        <motion.div
          key={location.pathname}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.3, ease: "easeInOut" }}
        >
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<HomePage onStartFree={handleStartFree} onNavigate={handleNavigate} />} />
            <Route path="/how-it-works" element={<LearningJourneyPage onStartFree={() => handleStartFree("How It Works Page")} />} />
            <Route path="/learning-journey" element={<LearningJourneyPage onStartFree={() => handleStartFree("Learning Journey Page")} />} />
            <Route path="/strategy" element={<HowItWorksPage />} />
            <Route path="/knowledge-hub" element={<KnowledgeHubPage />} />
            <Route path="/guided-learning" element={<LearningJourneyPage onStartFree={() => handleStartFree("Guided Learning Page")} />} />
            <Route path="/features" element={<LearningJourneyPage onStartFree={() => handleStartFree("Features Page")} />} />
            <Route path="/pricing" element={<PricingPage onStartFree={() => handleStartFree("Pricing Page")} />} />
            <Route path="/about" element={<AboutPage onStartFree={() => handleStartFree("About Page")} />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/faq" element={<FAQPage />} />
            <Route path="/colleges" element={<CollegesPage />} />
            <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
            <Route path="/terms-of-service" element={<TermsOfServicePage />} />
            <Route path="/refund-policy" element={<RefundPolicyPage />} />
          </Routes>
        </motion.div>
      </AnimatePresence>

      <Footer setCurrentPage={handleNavigate} />
      <StickyHelpButton />
    </div>
  );
}

/* ══════════════════════════════════════════════
   NAVBAR
══════════════════════════════════════════════ */
function Navbar({ currentPage, setCurrentPage, onStartFree }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNav = (page) => {
    setMenuOpen(false);
    setCurrentPage(page);
  };

  const MAIN_LINKS = [
    { label: "Home", page: "home" },
    { label: "How It Works", page: "how-it-works" },
    { label: "Pricing", page: "pricing" },
    { label: "About Us", page: "about" },
    { label: "FAQ", page: "faq" },
    { label: "Contact", page: "contact" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-slate-100 h-20 lg:h-22 transition-shadow duration-300 ${
        scrolled ? "shadow-[0_2px_16px_rgba(0,0,0,0.06)]" : ""
      }`}
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-6 lg:px-12 h-full flex items-center justify-between">
        {/* LOGO */}
        <button onClick={() => handleNav("home")} className="flex items-center" aria-label="TestRightNow home">
          <img
            src={logo}
            alt="TestRightNow"
            className="h-[38px] sm:h-[44px] md:h-[48px] lg:h-[52px] w-auto object-contain"
          />
        </button>

        {/* DESKTOP NAV */}
        <nav className="hidden lg:flex items-center gap-7">
          {MAIN_LINKS.map(({ label, page }) => {
            const isActive = currentPage === page;
            return (
              <button
                key={page}
                onClick={() => handleNav(page)}
                aria-current={isActive ? "page" : undefined}
                className={`relative text-[13.5px] font-semibold transition-colors duration-200 group ${
                  isActive ? "text-[#5B4DFF]" : "text-slate-600 hover:text-[#5B4DFF]"
                }`}
              >
                {label}
                <span
                  className={`absolute -bottom-1 left-0 h-[2px] bg-[#5B4DFF] rounded-full transition-all duration-300 ${
                    isActive ? "w-full" : "w-0 group-hover:w-full"
                  }`}
                />
              </button>
            );
          })}
        </nav>

        {/* ACTIONS */}
        <div className="flex items-center gap-3">
          <a
            href={STUDENT_APP_URL}
            className="hidden sm:inline-flex items-center text-[13.5px] font-semibold text-slate-700 hover:text-[#5B4DFF] px-3 py-2 transition-colors"
          >
            Log in
          </a>
          <button
            onClick={onStartFree}
            className="h-10 px-5 rounded-xl bg-[#5B4DFF] text-white text-[13px] font-bold shadow-[0_4px_14px_rgba(91,77,255,0.25)] hover:bg-[#4F42F0] hover:shadow-[0_6px_18px_rgba(91,77,255,0.35)] active:scale-[0.98] transition-all"
          >
            START FREE
          </button>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMenuOpen((o) => !o)}
            className="lg:hidden flex flex-col justify-center items-center w-10 h-10 gap-[5px] rounded-lg text-slate-800 hover:bg-slate-100 transition-colors"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
          >
            <span
              className={`block w-5 h-[2px] bg-slate-800 rounded-full transition-transform duration-200 ${
                menuOpen ? "rotate-45 translate-y-[7px]" : ""
              }`}
            />
            <span
              className={`block w-5 h-[2px] bg-slate-800 rounded-full transition-opacity duration-200 ${
                menuOpen ? "opacity-0" : ""
              }`}
            />
            <span
              className={`block w-5 h-[2px] bg-slate-800 rounded-full transition-transform duration-200 ${
                menuOpen ? "-rotate-45 -translate-y-[7px]" : ""
              }`}
            />
          </button>
        </div>
      </div>

      {/* MOBILE MENU */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden absolute top-20 left-0 right-0 bg-white border-b border-slate-200 shadow-xl px-6 py-5 flex flex-col gap-2 z-50 max-h-[calc(100vh-80px)] overflow-y-auto"
          >
            {MAIN_LINKS.map((item) => (
              <button
                key={item.page}
                onClick={() => handleNav(item.page)}
                className={`text-left py-3 px-3 text-[15px] font-medium rounded-xl transition-colors ${
                  currentPage === item.page
                    ? "bg-indigo-50/80 text-[#5B4DFF] font-bold"
                    : "text-slate-700 hover:bg-slate-50"
                }`}
              >
                {item.label}
              </button>
            ))}
            <div className="pt-3 mt-2 border-t border-slate-100 flex flex-col gap-2.5">
              <a
                href={STUDENT_APP_URL}
                className="py-3 px-3 text-center text-[15px] font-semibold text-slate-700 hover:bg-slate-50 rounded-xl"
              >
                Student Log in
              </a>
              <button
                onClick={() => {
                  setMenuOpen(false);
                  onStartFree();
                }}
                className="h-12 rounded-xl bg-[#5B4DFF] text-white text-[14px] font-bold shadow-md hover:bg-[#4F42F0] transition-all"
              >
                START FREE
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

/* ══════════════════════════════════════════════
   HOMEPAGE
   Structure:
   1. Hero
   2. Founder Credibility
   3. The Preparation Problem
   4. The TESTRIGHTNOW System
   5. Real Product Demonstration
   6. Pricing & Final CTA
══════════════════════════════════════════════ */
function HomePage({ onStartFree, onNavigate }) {
  return (
    <main>
      {/* SECTION 1 – HERO */}
      <HeroSection onStartFree={() => onStartFree("Hero")} />

      {/* SECTION 2 – FOUNDER CREDIBILITY */}
      <CredibilitySection />

      {/* SECTION 3 – THE PREPARATION PROBLEM */}
      <ProblemSection />

      {/* SECTION 4 – THE TESTRIGHTNOW SYSTEM */}
      <SystemSection />

      {/* SECTION 5 – REAL PRODUCT DEMONSTRATION */}
      <ProductDemoSection onStartFree={() => onStartFree("Product Demo")} />

      {/* SECTION 6 – PRICING AND FINAL CTA */}
      <PricingAndFinalCTA onStartFree={() => onStartFree("Pricing Section")} onNavigate={onNavigate} />
    </main>
  );
}

/* ══════════════════════════════════════════════
   SECTION 1 – HERO
══════════════════════════════════════════════ */
function HeroSection({ onStartFree }) {
  const scrollToDemo = () => {
    document.getElementById("product-demo")?.scrollIntoView({ behavior: "smooth" });
  };

  const HERO_BENEFITS = [
    "Know what to study every day.",
    "Practise and track your progress.",
    "Build a consistent study habit.",
  ];

  return (
    <section className="bg-white px-4 pb-16 pt-28 sm:px-6 sm:pt-32 lg:px-12 lg:pb-24 border-b border-slate-100">
      <div className="mx-auto max-w-[1240px]">
        <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-14">
          {/* Left Text Content */}
          <div className="text-center lg:text-left">
            {/* Evergreen Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-50 border border-indigo-100 shadow-sm mb-5">
              <span className="h-2 w-2 rounded-full bg-[#5B4DFF]" aria-hidden="true" />
              <span className="text-[11px] font-bold text-slate-700 tracking-wide uppercase">
                Structured CAT Preparation
              </span>
            </div>

            {/* Core Headline */}
            <h1 className="text-[34px] sm:text-[44px] xl:text-[52px] font-black leading-[1.08] tracking-tight text-slate-950">
              You have the resources.
              <br />
              <span className="text-[#5B4DFF]">Now get the right system.</span>
            </h1>

            {/* Supporting Description */}
            <p className="mt-4 sm:mt-5 text-[15px] sm:text-[17px] leading-[1.6] text-slate-600 max-w-[540px] mx-auto lg:mx-0">
              A structured CAT preparation platform for college students and working professionals who want to prepare seriously alongside their everyday commitments.
            </p>

            {/* Three Short Benefits */}
            <div className="mt-5 space-y-2.5 max-w-[480px] mx-auto lg:mx-0">
              {HERO_BENEFITS.map((benefit) => (
                <div key={benefit} className="flex items-center gap-3 text-left">
                  <div className="w-5 h-5 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0 border border-emerald-100">
                    <Check size={12} strokeWidth={3} />
                  </div>
                  <span className="text-[14px] font-semibold text-slate-800">{benefit}</span>
                </div>
              ))}
            </div>

            {/* CTAs */}
            <div className="mt-8 flex flex-wrap justify-center lg:justify-start gap-3.5">
              <button
                onClick={onStartFree}
                className="h-12 px-8 rounded-xl bg-[#5B4DFF] text-white text-[14px] font-bold flex items-center gap-2 shadow-[0_6px_20px_rgba(91,77,255,0.28)] hover:bg-[#4F42F0] hover:scale-[1.02] active:scale-[0.98] transition-all"
              >
                Start Free
                <ArrowRight size={16} />
              </button>
              <button
                onClick={scrollToDemo}
                className="h-12 px-6 rounded-xl border border-slate-200 bg-white text-[14px] font-semibold text-slate-700 hover:border-indigo-200 hover:text-[#5B4DFF] hover:bg-indigo-50/30 transition-all"
              >
                See How It Works
              </button>
            </div>

            {/* Founder credibility note & Support link */}
            <div className="mt-6 pt-5 border-t border-slate-100 flex flex-wrap items-center justify-center lg:justify-start gap-x-4 gap-y-2 text-xs text-slate-500">
              <span>Built by IIM Indore &amp; IIM Ahmedabad alumni</span>
              <span className="hidden sm:inline text-slate-300">•</span>
              <a
                href="tel:+919400325294"
                className="font-medium text-slate-600 hover:text-[#5B4DFF] underline underline-offset-2"
              >
                Helpline: +91 9400325294
              </a>
            </div>
          </div>

          {/* Right Hero Visual: Real Desktop + Mobile Screenshots */}
          <div className="relative mx-auto w-full max-w-[620px] lg:max-w-none">
            {/* Desktop Mockup Frame */}
            <div className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-[0_20px_50px_rgba(15,23,42,0.12)]">
              {/* Browser chrome header */}
              <div className="flex h-9 items-center justify-between border-b border-slate-100 bg-slate-50/90 px-4">
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                </div>
                <div className="text-[11px] font-medium text-slate-500 bg-white border border-slate-200/60 rounded-md px-3 py-0.5">
                  app.testrightnow.com/dashboard
                </div>
                <div className="w-10" />
              </div>
              {/* Desktop Screenshot */}
              <img
                src={dashboardScreenshot}
                alt="Actual TESTRIGHTNOW student app dashboard showing active learning mission, streak, and progress tracking."
                loading="eager"
                className="w-full h-auto block"
              />
            </div>

            {/* Overlapping Mobile App Screenshot */}
            <div className="hidden sm:block absolute -bottom-8 -right-4 w-[170px] lg:w-[190px] rounded-[24px] border-[5px] border-slate-900 bg-slate-900 shadow-[0_24px_50px_rgba(0,0,0,0.3)] overflow-hidden">
              <div className="relative bg-slate-900 pt-1 pb-1">
                <div className="mx-auto h-3 w-16 rounded-full bg-slate-800" />
              </div>
              <img
                src={mobileScreenshot1}
                alt="TESTRIGHTNOW mobile web experience showing guided learning on smartphone."
                loading="eager"
                className="w-full h-auto block"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ══════════════════════════════════════════════
   SECTION 3 – THE PREPARATION PROBLEM
══════════════════════════════════════════════ */
function ProblemSection() {
  const painPoints = [
    {
      title: "Too many disconnected resources",
      desc: "Books, PDFs, Telegram channels, and playlists that pile up without a single source of truth.",
      icon: BookOpen,
    },
    {
      title: "No clear daily study priorities",
      desc: "Spending 30 minutes every morning just deciding what topic to study and where to start.",
      icon: Clock3,
    },
    {
      title: "Random practice without direction",
      desc: "Solving questions sporadically without knowing whether they build towards milestone mastery.",
      icon: Target,
    },
    {
      title: "Mocks without meaningful follow-through",
      desc: "Taking mock tests for percentiles but lacking a structured system to correct underlying gaps.",
      icon: BarChart2,
    },
    {
      title: "Difficulty identifying weak areas",
      desc: "Unable to pinpoint whether the weakness lies in concept understanding, speed, or question selection.",
      icon: Compass,
    },
    {
      title: "Inconsistent preparation habits",
      desc: "Starting strong for two weeks, falling behind, and abandoning the preparation roadmap repeatedly.",
      icon: RotateCcw,
    },
  ];

  return (
    <section className="py-16 lg:py-24 px-4 sm:px-6 lg:px-12 bg-[#F8FAFC]">
      <div className="max-w-[1240px] mx-auto">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 lg:mb-16">
          <span className="px-3.5 py-1.5 text-xs font-bold text-rose-600 bg-rose-50 border border-rose-100 rounded-full uppercase tracking-wider">
            The Reality of Self-Study
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-4xl font-extrabold text-slate-950 tracking-tight mt-4 leading-tight">
            Having resources is not the same as{" "}
            <span className="text-[#5B4DFF]">having a preparation strategy.</span>
          </h2>
          <p className="mt-4 text-slate-600 text-sm sm:text-base leading-relaxed">
            You may already have everything you need to start learning. What is missing is a system that brings your preparation together.
          </p>
        </div>

        {/* 6 Pain Points Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-14">
          {painPoints.map((point) => {
            const Icon = point.icon;
            return (
              <div
                key={point.title}
                className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-sm hover:border-slate-300 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="w-10 h-10 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center mb-4">
                    <Icon size={18} />
                  </div>
                  <h3 className="text-base font-bold text-slate-900 mb-2">{point.title}</h3>
                  <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">{point.desc}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Photographic Lifestyle Carousel */}
        <div className="mt-6">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <span className="text-xs font-bold text-[#5B4DFF] uppercase tracking-wider block mb-2">
              Fits Your Everyday Schedule
            </span>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              Your life doesn&apos;t stop for CAT preparation.{" "}
              <span className="text-[#5B4DFF]">Neither should your progress.</span>
            </h3>
            <p className="mt-2 text-sm text-slate-500 max-w-lg mx-auto">
              Whether you have 40 minutes on the commute or an evening at your desk, TESTRIGHTNOW adapts to how you actually prepare.
            </p>
          </div>
          <LifestyleCarousel />
        </div>
      </div>
    </section>
  );
}

/* ══════════════════════════════════════════════
   SECTION 4 – THE TESTRIGHTNOW SYSTEM
══════════════════════════════════════════════ */
function SystemSection() {
  const pillars = [
    {
      letter: "A",
      title: "Daily preparation direction",
      sub: "Know what to study, what comes next, and where to focus every single day without decision fatigue.",
      icon: Calendar,
      detail: "Wake up with today's session already planned. Spend your mental energy learning, not scheduling.",
    },
    {
      letter: "B",
      title: "Structured learning journey",
      sub: "A milestone-based curriculum organised into 4 stages, 10 milestones, sessions, and bite-sized activities.",
      icon: Layers,
      detail: "Move methodically from core foundations to intermediate problem-solving and full CAT readiness.",
    },
    {
      letter: "C",
      title: "Practice and performance analysis",
      sub: "Practise concepts, take tests, understand results, and systematically identify areas needing improvement.",
      icon: BarChart2,
      detail: "Deliberate question sets with clear explanations teach you not just how to solve, but which questions to skip.",
    },
    {
      letter: "D",
      title: "Consistency and flexibility",
      sub: "Build a regular preparation habit and use suitable learning activities around college, work, and travel.",
      icon: RefreshCw,
      detail: "Maintain learning streaks, track velocity, and review concepts on mobile during small pockets of free time.",
    },
  ];

  return (
    <section className="py-16 lg:py-24 px-4 sm:px-6 lg:px-12 bg-white border-t border-slate-100">
      <div className="max-w-[1240px] mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-12 lg:mb-16">
          <span className="px-3.5 py-1.5 text-xs font-bold text-[#5B4DFF] bg-indigo-50 border border-indigo-100 rounded-full uppercase tracking-wider">
            The Solution
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-4xl font-extrabold text-slate-950 tracking-tight mt-4 leading-tight">
            Everything works better when your{" "}
            <span className="text-[#5B4DFF]">preparation has a structure.</span>
          </h2>
          <p className="mt-4 text-slate-600 text-sm sm:text-base leading-relaxed">
            TESTRIGHTNOW replaces scattered study with a coherent daily loop that keeps you consistent and accountable.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {pillars.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                className="rounded-3xl border border-slate-200/80 bg-[#F8FAFC] p-7 flex flex-col justify-between hover:bg-white hover:shadow-md hover:border-indigo-100 transition-all group"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-11 h-11 rounded-2xl bg-white text-[#5B4DFF] shadow-sm border border-slate-200/60 flex items-center justify-center group-hover:bg-[#5B4DFF] group-hover:text-white transition-colors">
                      <Icon size={20} />
                    </div>
                    <span className="text-xs font-black text-slate-300 group-hover:text-[#5B4DFF] transition-colors">
                      Pillar {pillar.letter}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mb-2 leading-snug">{pillar.title}</h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">{pillar.sub}</p>
                </div>
                <div className="pt-4 border-t border-slate-200/60 text-[11px] text-slate-500 leading-relaxed italic">
                  {pillar.detail}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ══════════════════════════════════════════════
   SECTION 5 – REAL PRODUCT DEMONSTRATION
   "One preparation system. Every screen."
══════════════════════════════════════════════ */
function ProductDemoSection({ onStartFree }) {
  const [activeTab, setActiveTab] = useState(0);

  const tabs = [
    {
      id: "dual",
      name: "Dual Screen Sync",
      tagline: "One Preparation System. Every Screen.",
      description:
        "Your entire preparation stays in sync. Deep dive into concept readings and practice on your laptop; continue learning activities, flashcard revision, and streak tracking on your Android phone on the go.",
      isDualView: true,
      label: "Dual Device Sync · Web & Android",
      caption: "Real application screens from our dedicated demonstration account (CAT Aspirant). Consistent data across all devices.",
    },
    {
      id: "dashboard",
      name: "Student Dashboard",
      tagline: "Your Daily Command Centre",
      description:
        "Wake up to today's recommended session. Inspect your streak, current velocity, and immediate study priorities at a single glance.",
      image: dashboardScreenshot,
      label: "Student Dashboard · Web App",
      caption: "Actual dashboard screen showing active session, streak, and progress indicators for account CAT Aspirant.",
    },
    {
      id: "guided",
      name: "Guided Learning",
      tagline: "Milestone-by-Milestone Progression",
      description:
        "Follow a visible, sequential preparation roadmap organized into 4 stages and 10 progressive milestones.",
      image: guidedLearningScreenshot,
      label: "Guided Learning · Web App",
      caption: "Actual Guided Learning roadmap displaying milestone completion and active stage status.",
    },
    {
      id: "milestone",
      name: "Expanded Milestones",
      tagline: "Milestones → Sessions Hierarchy",
      description:
        "Expand any milestone in place to inspect every session within it without losing context in the larger journey.",
      image: milestoneScreenshot,
      label: "Expanded Milestone · Web App",
      caption: "Actual milestone view displaying session breakdowns and learning checkpoints.",
    },
    {
      id: "activities",
      name: "Session Activities",
      tagline: "Discrete Concepts & Practice Sets",
      description:
        "Inside each session, work through tailored concept readings, timed practice activities, and milestone evaluations.",
      image: sessionActivitiesScreenshot,
      label: "Session Activities · Web App",
      caption: "Actual session activity screen showing individual concept cards and practice questions.",
    },
    {
      id: "mobile",
      name: "Android Mobile App",
      tagline: "Study On The Go",
      description:
        "Designed mobile-first. Access sessions, review concepts, and maintain streaks during your college or work commute.",
      image: mobileScreenshot1,
      isMobileScreen: true,
      label: "Android Mobile App · Phone View",
      caption: "Actual mobile application screenshot showing the student journey optimized for smartphone screens.",
    },
  ];

  const current = tabs[activeTab];

  return (
    <section id="product-demo" className="scroll-mt-24 py-16 lg:py-24 px-4 sm:px-6 lg:px-12 bg-[#F8FAFC] border-t border-slate-100">
      <div className="max-w-[1240px] mx-auto">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 lg:mb-12">
          <span className="px-3.5 py-1.5 text-xs font-bold text-[#5B4DFF] bg-indigo-50 border border-indigo-100 rounded-full uppercase tracking-wider">
            Verified Product Interface
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-4xl font-extrabold text-slate-950 tracking-tight mt-4 leading-tight">
            One preparation system. <span className="text-[#5B4DFF]">Every screen.</span>
          </h2>
          <p className="mt-3 text-slate-600 text-sm sm:text-base leading-relaxed">
            Review deep concepts, comprehensive sessions, and performance analytics on your laptop. Continue learning activities, flashcard revision, and streak tracking on your Android smartphone on the go.
          </p>
        </div>

        {/* Tab Selector */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {tabs.map((tab, idx) => (
            <button
              key={tab.id}
              onClick={() => {
                setActiveTab(idx);
                if (window.trackEvent) {
                  window.trackEvent("demo_tab_changed", "Product Demo", tab.name);
                }
              }}
              className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                activeTab === idx
                  ? "bg-[#5B4DFF] text-white shadow-md shadow-indigo-500/20"
                  : "bg-white text-slate-600 hover:bg-slate-100 border border-slate-200/80"
              }`}
            >
              {tab.name}
            </button>
          ))}
        </div>

        {/* Active Tab Display */}
        <div className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-10 shadow-sm">
          {current.isDualView ? (
            /* DUAL DEVICE SHOWCASE: MacBook + Android Phone */
            <div className="space-y-8">
              <div className="text-center max-w-2xl mx-auto">
                <span className="text-xs font-bold uppercase tracking-wider text-[#5B4DFF] block mb-2">
                  {current.tagline}
                </span>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mb-3">
                  Consistent Progress Across Desktop and Mobile
                </h3>
                <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                  Both screens reflect the same dedicated demonstration account with consistent milestone progress, session states, and preparation history.
                </p>
              </div>

              {/* Realistic Dual-Device Stage */}
              <div className="relative mx-auto max-w-5xl pt-4 pb-8 flex flex-col lg:flex-row items-center justify-center gap-8 lg:gap-6">
                {/* Realistic MacBook Pro Frame */}
                <div className="w-full lg:w-[72%]">
                  <div className="relative mx-auto rounded-t-[18px] sm:rounded-t-[22px] border-[10px] sm:border-[14px] border-slate-900 bg-slate-900 shadow-[0_25px_60px_rgba(0,0,0,0.18)] overflow-hidden">
                    {/* MacBook Top Bezel with Camera */}
                    <div className="h-4 bg-slate-900 flex items-center justify-center">
                      <div className="w-2 h-2 rounded-full bg-slate-700 border border-slate-800" />
                    </div>
                    {/* Browser Chrome Header */}
                    <div className="flex h-8 items-center justify-between border-b border-slate-100 bg-slate-50 px-3">
                      <div className="flex items-center gap-1.5">
                        <span className="h-2 w-2 rounded-full bg-rose-400" />
                        <span className="h-2 w-2 rounded-full bg-amber-400" />
                        <span className="h-2 w-2 rounded-full bg-emerald-400" />
                      </div>
                      <span className="text-[10px] font-medium text-slate-500 bg-white border border-slate-200/60 rounded px-2.5 py-0.5">
                        app.testrightnow.com · Account: CAT Aspirant
                      </span>
                      <div className="w-6" />
                    </div>
                    {/* Genuine Desktop Screenshot */}
                    <img
                      src={dashboardScreenshot}
                      alt="TESTRIGHTNOW student dashboard inside MacBook laptop frame"
                      className="w-full h-auto block"
                      loading="lazy"
                    />
                  </div>
                  {/* MacBook Bottom Base / Notch */}
                  <div className="relative mx-auto w-[104%] h-3 sm:h-4 bg-gradient-to-b from-slate-300 via-slate-400 to-slate-500 rounded-b-xl shadow-md">
                    <div className="w-20 sm:w-28 h-1.5 bg-slate-600 rounded-b-md mx-auto" />
                  </div>
                </div>

                {/* Realistic Android Smartphone Frame */}
                <div className="w-[200px] sm:w-[220px] lg:w-[24%] shrink-0 lg:-ml-12 lg:mt-12 z-20">
                  <div className="rounded-[32px] sm:rounded-[36px] border-[6px] sm:border-[8px] border-slate-900 bg-slate-900 shadow-[0_30px_70px_rgba(0,0,0,0.35)] overflow-hidden relative">
                    {/* Top Phone Notch / Speaker */}
                    <div className="bg-slate-900 pt-1.5 pb-1 flex justify-center items-center">
                      <div className="w-12 h-2.5 rounded-full bg-slate-800 flex items-center justify-center">
                        <div className="w-1.5 h-1.5 rounded-full bg-slate-700 mr-2" />
                        <div className="w-6 h-0.5 rounded-full bg-slate-700" />
                      </div>
                    </div>
                    {/* Genuine Android Mobile App Screenshot */}
                    <img
                      src={mobileScreenshot1}
                      alt="TESTRIGHTNOW mobile web experience inside Android smartphone frame"
                      className="w-full h-auto block"
                      loading="lazy"
                    />
                    {/* Bottom Navigation Pill */}
                    <div className="h-3 bg-slate-900 flex justify-center items-center">
                      <div className="w-16 h-1 rounded-full bg-slate-700" />
                    </div>
                  </div>
                </div>
              </div>

              <p className="text-center text-xs text-slate-400 pt-2">
                {current.caption}
              </p>
            </div>
          ) : (
            /* DETAILED SINGLE-SCREEN DEEP DIVE */
            <div>
              <div className="grid lg:grid-cols-[0.8fr_1.2fr] gap-8 lg:gap-12 items-center">
                {/* Description */}
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#5B4DFF] block mb-2">
                    {current.tagline}
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mb-4">
                    {current.name}
                  </h3>
                  <p className="text-slate-600 text-sm sm:text-base leading-relaxed mb-6">
                    {current.description}
                  </p>
                  <div className="space-y-3 pt-4 border-t border-slate-100">
                    <div className="flex items-center gap-2.5 text-xs font-semibold text-slate-700">
                      <CheckCircle2 size={16} className="text-emerald-500" />
                      <span>Real application data from actual curriculum content</span>
                    </div>
                    <div className="flex items-center gap-2.5 text-xs font-semibold text-slate-700">
                      <CheckCircle2 size={16} className="text-emerald-500" />
                      <span>Available across web browsers and mobile devices</span>
                    </div>
                  </div>
                  <div className="mt-8">
                    <button
                      onClick={onStartFree}
                      className="h-11 px-6 rounded-xl bg-[#5B4DFF] text-white text-xs sm:text-sm font-bold shadow-md hover:bg-[#4F42F0] transition-all flex items-center gap-2"
                    >
                      Experience It Live <ArrowRight size={14} />
                    </button>
                  </div>
                </div>

                {/* Screenshot Frame */}
                <div className="w-full flex justify-center">
                  {current.isMobileScreen ? (
                    <div className="max-w-[260px] sm:max-w-[280px] rounded-[32px] border-[6px] border-slate-900 bg-slate-900 shadow-2xl overflow-hidden">
                      <div className="bg-slate-900 pt-1 pb-1">
                        <div className="mx-auto h-3 w-16 rounded-full bg-slate-800" />
                      </div>
                      <img
                        src={current.image}
                        alt={current.label}
                        className="w-full h-auto block"
                        loading="lazy"
                      />
                    </div>
                  ) : (
                    <div className="w-full overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-xl">
                      <div className="flex h-9 items-center justify-between border-b border-slate-100 bg-slate-50 px-4">
                        <div className="flex items-center gap-1.5">
                          <span className="h-2 w-2 rounded-full bg-rose-400" />
                          <span className="h-2 w-2 rounded-full bg-amber-400" />
                          <span className="h-2 w-2 rounded-full bg-emerald-400" />
                        </div>
                        <span className="text-[11px] font-medium text-slate-500">{current.label}</span>
                        <div className="w-8" />
                      </div>
                      <div className="overflow-x-auto">
                        <img
                          src={current.image}
                          alt={current.label}
                          className="w-full h-auto block"
                          loading="lazy"
                        />
                      </div>
                    </div>
                  )}
                </div>
              </div>
              <p className="mt-6 text-center text-xs text-slate-400">
                {current.caption}
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

/* ══════════════════════════════════════════════
   SECTION 6 – PRICING AND FINAL CTA
   "Don't take our word for it. Try it first."
══════════════════════════════════════════════ */
function PricingAndFinalCTA({ onStartFree, onNavigate }) {
  return (
    <section className="py-16 lg:py-24 px-4 sm:px-6 lg:px-12 bg-white border-t border-slate-100">
      <div className="max-w-[1240px] mx-auto">
        {/* Trust-First Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 lg:mb-16">
          <span className="px-3.5 py-1.5 text-xs font-bold text-[#5B4DFF] bg-indigo-50 border border-indigo-100 rounded-full uppercase tracking-wider">
            Trust-First Preparation
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-4xl font-extrabold text-slate-950 tracking-tight mt-4 leading-tight">
            Don&apos;t take our word for it. <span className="text-[#5B4DFF]">Try it first.</span>
          </h2>
          <p className="mt-4 text-slate-600 text-sm sm:text-base leading-relaxed">
            Explore TESTRIGHTNOW without paying anything. Experience the learning journey, understand how it works and decide whether it fits your preparation.
          </p>
          <p className="mt-2 text-slate-500 text-sm leading-relaxed max-w-xl mx-auto">
            If it works for you, we&apos;re here when you&apos;re ready to go further. If it doesn&apos;t, there&apos;s absolutely no pressure to pay.
          </p>
        </div>

        {/* Two Pricing Cards */}
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto mb-14">
          {/* Plan 1: CAT Explorer */}
          <div className="rounded-3xl border border-slate-200/80 bg-[#F8FAFC] p-8 sm:p-10 flex flex-col justify-between shadow-sm">
            <div>
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-white border border-slate-200 text-slate-700">
                Free Starting Plan
              </span>
              <h3 className="text-2xl font-black text-slate-900 mt-4">CAT Explorer</h3>
              <p className="text-xs sm:text-sm text-slate-600 mt-2 mb-6">
                Start learning right now. Explore the platform interface, roadmap, and initial foundation milestones at zero cost.
              </p>
              <div className="mb-6 pb-6 border-b border-slate-200/60">
                <span className="text-4xl font-black text-slate-950">₹0</span>
                <span className="text-xs text-slate-400 ml-2 font-medium">Free forever · No card needed</span>
              </div>
              <ul className="space-y-3 mb-8 text-sm text-slate-700">
                <li className="flex items-center gap-3">
                  <Check size={16} className="text-emerald-500 shrink-0" />
                  <span>Access to Foundation Milestones 1–3</span>
                </li>
                <li className="flex items-center gap-3">
                  <Check size={16} className="text-emerald-500 shrink-0" />
                  <span>Daily preparation guidance overview</span>
                </li>
                <li className="flex items-center gap-3">
                  <Check size={16} className="text-emerald-500 shrink-0" />
                  <span>Core concept activities &amp; sample practice</span>
                </li>
                <li className="flex items-center gap-3">
                  <Check size={16} className="text-emerald-500 shrink-0" />
                  <span>Mobile web and desktop access</span>
                </li>
              </ul>
            </div>
            <button
              onClick={onStartFree}
              className="w-full h-12 rounded-xl bg-slate-200/80 hover:bg-slate-300 text-slate-900 text-sm font-bold transition-all"
            >
              Start Exploring
            </button>
          </div>

          {/* Plan 2: CAT Focuser */}
          <div className="rounded-3xl border-2 border-[#5B4DFF] bg-white p-8 sm:p-10 flex flex-col justify-between shadow-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 bg-[#5B4DFF] text-white text-[10px] font-black uppercase px-4 py-1.5 rounded-bl-xl tracking-wider">
              No-Pressure Upgrade
            </div>
            <div>
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-indigo-50 text-[#5B4DFF]">
                Full Access Upgrade
              </span>
              <h3 className="text-2xl font-black text-slate-900 mt-4">CAT Focuser</h3>
              <p className="text-xs sm:text-sm text-slate-600 mt-2 mb-6">
                Complete access to all 10 milestones across 4 stages, all session activities, deliberate practice sets, and diagnostics.
              </p>
              <div className="mb-6 pb-6 border-b border-slate-100">
                <span className="text-4xl font-black text-[#5B4DFF]">₹1,000</span>
                <span className="text-xs text-slate-500 ml-2 font-medium">One-time payment</span>
              </div>
              <ul className="space-y-3 mb-8 text-sm text-slate-700">
                <li className="flex items-center gap-3">
                  <Check size={16} className="text-[#5B4DFF] shrink-0" />
                  <span><strong>All 10 Milestones</strong> across all 4 learning stages</span>
                </li>
                <li className="flex items-center gap-3">
                  <Check size={16} className="text-[#5B4DFF] shrink-0" />
                  <span>Full Session hierarchy &amp; concept readings</span>
                </li>
                <li className="flex items-center gap-3">
                  <Check size={16} className="text-[#5B4DFF] shrink-0" />
                  <span>Deliberate practice sets &amp; milestone tests</span>
                </li>
                <li className="flex items-center gap-3">
                  <Check size={16} className="text-[#5B4DFF] shrink-0" />
                  <span>Automated revision schedule &amp; performance analysis</span>
                </li>
                <li className="flex items-center gap-3">
                  <Check size={16} className="text-[#5B4DFF] shrink-0" />
                  <span>No monthly subscriptions or hidden charges</span>
                </li>
              </ul>
            </div>
            <button
              onClick={onStartFree}
              className="w-full h-12 rounded-xl bg-[#5B4DFF] hover:bg-[#4F42F0] text-white text-sm font-bold shadow-[0_6px_20px_rgba(91,77,255,0.3)] transition-all flex items-center justify-center gap-2"
            >
              Upgrade When You&apos;re Ready <ArrowRight size={16} />
            </button>
          </div>
        </div>

        {/* Additional Trust Message Box */}
        <div className="bg-indigo-50/70 border border-indigo-100 rounded-2xl p-6 text-center max-w-3xl mx-auto mb-14 text-sm text-slate-700 leading-relaxed">
          <p className="font-bold text-slate-900 mb-1">
            No payment required to get started.
          </p>
          <p>
            Upgrade only when you feel TESTRIGHTNOW is right for your preparation. No automatic renewals, no surprise debits, and no fake discounts.
          </p>
        </div>

        {/* Final Conversion Statement Banner */}
        <div className="rounded-[32px] bg-[#090D1A] border border-slate-800 p-8 sm:p-14 text-center text-white relative overflow-hidden shadow-2xl">
          <div className="absolute top-0 right-1/4 w-[400px] h-[300px] bg-indigo-500/10 rounded-full blur-[90px] pointer-events-none" />
          <div className="relative z-10 max-w-2xl mx-auto space-y-6">
            <h3 className="text-2xl sm:text-3xl lg:text-4xl font-black text-white leading-tight">
              &ldquo;Your CAT preparation deserves more than a collection of resources.&rdquo;
            </h3>
            <p className="text-indigo-200 text-sm sm:text-base leading-relaxed">
              Step into a structured preparation system built by IIM alumni. Know what to study every single day.
            </p>
            <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
              <button
                onClick={onStartFree}
                className="h-12 px-8 rounded-xl bg-[#5B4DFF] hover:bg-[#4F42F0] text-white text-sm font-bold shadow-[0_6px_20px_rgba(91,77,255,0.35)] hover:scale-[1.02] transition-all flex items-center gap-2"
              >
                Start Exploring <ArrowRight size={16} />
              </button>
              <button
                onClick={() => onNavigate("pricing")}
                className="h-12 px-6 rounded-xl border border-white/20 bg-white/5 hover:bg-white/10 text-white text-sm font-semibold transition-all"
              >
                View Detailed Plan Breakdown
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ══════════════════════════════════════════════
   FOOTER
══════════════════════════════════════════════ */
function Footer({ setCurrentPage }) {
  const handleNav = (page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const FOOTER_SECTIONS = [
    {
      heading: "Product",
      links: [
        { label: "How It Works", page: "how-it-works" },
        { label: "Learning Journey", page: "learning-journey" },
        { label: "Pricing", page: "pricing" },
      ],
    },
    {
      heading: "Company",
      links: [
        { label: "About Us", page: "about" },
        { label: "Target Colleges", page: "colleges" },
        { label: "Contact Support", page: "contact" },
      ],
    },
    {
      heading: "Resources",
      links: [
        { label: "FAQ", page: "faq" },
        { label: "Strategy Insights", page: "strategy" },
        { label: "Knowledge Hub", page: "knowledge-hub" },
      ],
    },
  ];

  const CONTACT_PHONE_DISPLAY = "+91 9400325294";
  const CONTACT_PHONE = "+919400325294";
  const CONTACT_EMAIL = "testrightnow.edu@gmail.com";

  return (
    <footer className="bg-[#070B14] pt-12 pb-8 px-4 sm:px-6 lg:px-12 border-t border-white/5 relative z-40">
      <div className="max-w-[1240px] mx-auto">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-8 mb-10">
          {/* Brand Column */}
          <div className="col-span-2 lg:col-span-2 text-left">
            <button onClick={() => handleNav("home")} className="flex items-center mb-5" aria-label="Home">
              <img
                src={logo}
                alt="TestRightNow"
                className="h-[44px] w-auto object-contain"
                style={{ filter: "brightness(0) invert(1)" }}
              />
            </button>
            <p className="text-[13px] text-slate-400 leading-relaxed max-w-[280px] mb-4">
              A structured CAT preparation platform helping college students and working professionals know what to study every single day.
            </p>
            <p className="text-[11px] text-slate-500 leading-relaxed italic">
              Built by IIM Indore &amp; IIM Ahmedabad alumni. First-attempt success without coaching.
            </p>
          </div>

          {/* Links Columns */}
          {FOOTER_SECTIONS.map(({ heading, links }) => (
            <div key={heading} className="text-left">
              <h4 className="text-[11px] font-bold text-white tracking-widest uppercase mb-4">{heading}</h4>
              <div className="flex flex-col gap-2.5">
                {links.map((link) => (
                  <button
                    key={link.page}
                    onClick={() => handleNav(link.page)}
                    className="text-[13px] text-slate-400 hover:text-white transition-colors text-left"
                  >
                    {link.label}
                  </button>
                ))}
              </div>
            </div>
          ))}

          {/* Contact Column */}
          <div className="text-left">
            <h4 className="text-[11px] font-bold text-white tracking-widest uppercase mb-4">Helpline</h4>
            <div className="flex flex-col gap-3">
              <a href={`tel:${CONTACT_PHONE}`} className="flex items-start gap-2.5 group">
                <Phone size={14} className="text-[#5B4DFF] mt-0.5 shrink-0" />
                <div>
                  <span className="text-[10px] text-slate-500 font-semibold block leading-none mb-0.5">Phone</span>
                  <span className="text-[12.5px] text-slate-300 group-hover:text-white transition-colors font-medium">
                    {CONTACT_PHONE_DISPLAY}
                  </span>
                </div>
              </a>
              <a href={`mailto:${CONTACT_EMAIL}`} className="flex items-start gap-2.5 group">
                <Mail size={14} className="text-[#5B4DFF] mt-0.5 shrink-0" />
                <div>
                  <span className="text-[10px] text-slate-500 font-semibold block leading-none mb-0.5">Email</span>
                  <span className="text-[12px] text-slate-300 group-hover:text-white transition-colors font-medium break-all">
                    {CONTACT_EMAIL}
                  </span>
                </div>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="pt-6 border-t border-white/[0.08] flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div className="flex flex-wrap items-center gap-4 sm:gap-6">
            <p>© {new Date().getFullYear()} TestRightNow. All rights reserved.</p>
            <button onClick={() => handleNav("privacy-policy")} className="hover:text-slate-300 transition-colors">
              Privacy Policy
            </button>
            <button onClick={() => handleNav("terms-of-service")} className="hover:text-slate-300 transition-colors">
              Terms of Service
            </button>
            <button onClick={() => handleNav("refund-policy")} className="hover:text-slate-300 transition-colors">
              Refund Policy
            </button>
          </div>
          <p className="font-semibold text-slate-400">Know What To Study. Every Single Day.</p>
        </div>
      </div>
    </footer>
  );
}

export default App;
