import { Routes, Route, useLocation, useNavigate } from "react-router-dom";
import {
  ArrowRight,
  TrendingUp,
  Sparkles,
  Calendar,
  Phone,
  Mail,
  RefreshCw,
  BarChart2,
  BookOpen,
  Clock3,
  ListChecks,
  RotateCcw,
} from "lucide-react";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import logo from "./assets/logo.png";
import {
  HowItWorksPage,
  KnowledgeHubPage,
  FAQPage,
  AboutPage,
  CollegesPage,
  FinalPremiumCTA,
} from "./components/ExtendedSections";
import { PrivacyPolicyPage, TermsOfServicePage } from "./components/LegalPages";

import StickyHelpButton from "./components/StickyHelpButton";
import { STUDENT_APP_URL } from "./constants";
import dashboardScreenshot from "./assets/product/previews/dashboard-web.png";
import guidedLearningScreenshot from "./assets/product/previews/guided-learning-web.png";
import milestoneScreenshot from "./assets/product/previews/milestone-expanded-web.png";
import sessionActivitiesScreenshot from "./assets/product/previews/session-activities-web.png";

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
    }
  };

  const handleStartFree = () => {
    const refSessionId = localStorage.getItem("tr_session_id") || "";
    if (window.trackEvent) {
      window.trackEvent("signup_cta_clicked", "Marketing Website", "Start Free");
    }

    setTimeout(() => {
      window.location.href = `${STUDENT_APP_URL}${refSessionId ? `/?refSessionId=${refSessionId}` : ""}`;
    }, 200);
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
      <Navbar currentPage={currentPage} setCurrentPage={handleNavigate} onStartFree={handleStartFree} />

      <AnimatePresence mode="wait">
        <motion.div
          key={location.pathname}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -15 }}
          transition={{ duration: 0.35, ease: "easeInOut" }}
        >
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={
              <main>
                <HeroSection onStartFree={handleStartFree} />
                <ProductExperienceSection />
                <PainSection />
                <JourneySection90Day />
                <WorkingProfessionalsSection />
                <CredibilitySection />
                <AccessLevelsSection onStartFree={handleStartFree} />
              </main>
            } />
            <Route path="/strategy" element={<HowItWorksPage />} />
            <Route path="/guided-learning" element={<HowItWorksPage />} />
            <Route path="/how-it-works" element={<HowItWorksPage />} />
            <Route path="/features" element={<HowItWorksPage />} />
            <Route path="/knowledge-hub" element={<KnowledgeHubPage />} />
            <Route path="/faq" element={<FAQPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/colleges" element={<CollegesPage />} />
            <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
            <Route path="/terms-of-service" element={<TermsOfServicePage />} />
          </Routes>

          {/* Render Premium CTA on all views */}
          <FinalPremiumCTA onNavigate={handleNavigate} onStartFree={handleStartFree} />
        </motion.div>
      </AnimatePresence>

      <Footer setCurrentPage={handleNavigate} />

      {/* Sticky Help Button */}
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
    if (page === "mission") {
      setCurrentPage("home");
      window.setTimeout(() => {
        document.getElementById("mission")?.scrollIntoView({ behavior: "smooth" });
      }, currentPage === "home" ? 0 : 400);
      return;
    }

    setCurrentPage(page);
  };

  const MAIN_LINKS = [
    { label: "Home", page: "home" },
    { label: "How It Works", page: "how-it-works" },
    { label: "Mission CAT 2027", page: "mission" },
    { label: "About Us", page: "about" },
    { label: "FAQ", page: "faq" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 bg-white/85 backdrop-blur-md border-b border-slate-100 h-20 lg:h-24 transition-shadow duration-300 ${scrolled ? "shadow-[0_2px_16px_rgba(0,0,0,0.06)]" : ""
        }`}
    >
      <div className="max-w-[1280px] mx-auto px-6 lg:px-12 h-full flex items-center justify-between">
        {/* LOGO */}
        <button onClick={() => handleNav("home")} className="flex items-center" aria-label="TestRightNow home">
          <img
            src={logo}
            alt="TestRightNow"
            className="h-[40px] sm:h-[46px] md:h-[52px] lg:h-[56px] w-auto object-contain drop-shadow-sm"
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
                className={`relative text-[13px] font-semibold transition-colors duration-200 group ${isActive ? "text-indigo-600" : "text-slate-600 hover:text-indigo-600"
                  }`}
              >
                {label}
                <span
                  className={`absolute -bottom-0.5 left-0 h-[1.5px] bg-indigo-500 rounded-full transition-all duration-300 ${isActive ? "w-full" : "w-0 group-hover:w-full"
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
            className="hidden sm:block text-[13px] font-semibold text-slate-700 hover:text-slate-900 px-3 transition-colors"
          >
            Log in
          </a>
          <button
            onClick={onStartFree}
            className="hidden sm:block h-9 px-5 rounded-xl bg-[#5B4DFF] text-white text-[13px] font-semibold shadow-[0_6px_16px_rgba(91,77,255,0.25)] hover:bg-[#4F42F0] transition-all"
          >
            START FREE
          </button>
          {/* Mobile hamburger */}
          <button
            onClick={() => setMenuOpen((o) => !o)}
            className="lg:hidden flex flex-col justify-center items-center w-9 h-9 gap-[5px] ml-1"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
          >
            <motion.span
              animate={{ rotate: menuOpen ? 45 : 0, y: menuOpen ? 7 : 0 }}
              className="block w-5 h-[1.5px] bg-slate-800 rounded-full origin-center transition-transform"
            />
            <motion.span animate={{ opacity: menuOpen ? 0 : 1 }} className="block w-5 h-[1.5px] bg-slate-800 rounded-full" />
            <motion.span
              animate={{ rotate: menuOpen ? -45 : 0, y: menuOpen ? -7 : 0 }}
              className="block w-5 h-[1.5px] bg-slate-800 rounded-full origin-center transition-transform"
            />
          </button>
        </div>
      </div>

      {/* MOBILE MENU */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            id="mobile-navigation"
            className="lg:hidden absolute top-20 left-0 right-0 bg-white/95 backdrop-blur-lg border-b border-slate-100 shadow-lg px-6 pb-5 pt-4 flex flex-col gap-1 z-50 overflow-y-auto max-h-[calc(100vh-80px)]"
          >
            {MAIN_LINKS.map((item, i) => (
              <motion.button
                key={item.page}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                onClick={() => handleNav(item.page)}
                className={`text-left py-3 px-2 text-[15px] font-medium border-b border-slate-50 last:border-0 transition-colors ${currentPage === item.page ? "text-indigo-600 font-semibold" : "text-slate-700 hover:text-indigo-600"
                  }`}
              >
                {item.label}
              </motion.button>
            ))}
            <a href={STUDENT_APP_URL} className="py-3 px-2 text-[15px] font-medium text-slate-700">
              Log in
            </a>
            <button
              onClick={onStartFree}
              className="mt-3 h-11 rounded-xl bg-[#5B4DFF] text-white text-[14px] font-bold shadow-[0_6px_16px_rgba(91,77,255,0.25)] hover:bg-[#4F42F0] transition-all"
            >
              START FREE
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

/* ══════════════════════════════════════════════
   HERO SECTION
   Core promise: "Stop deciding. Start preparing."
══════════════════════════════════════════════ */
const HERO_FEATURES = [
  { Icon: Calendar, title: "A guided preparation journey", text: "See how milestones, sessions and activities fit together." },
  { Icon: TrendingUp, title: "Learning and practice", text: "Work through a structured sequence of preparation activities." },
  { Icon: RefreshCw, title: "Revision", text: "Make time to revisit concepts as part of your preparation." },
];

function HeroSection({ onStartFree }) {
  return (
    <section className="bg-white px-4 pb-16 pt-28 sm:px-6 sm:pt-32 lg:px-12 lg:pb-24">
      <div className="mx-auto grid max-w-[1200px] items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        {/* LEFT CONTENT - centered on mobile */}
        <motion.div className="mx-auto max-w-xl text-center lg:mx-0 lg:text-left">
          {/* Trust Badge */}
          <motion.div
            animate={{ y: [0, -3, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-2xl bg-white/80 border border-indigo-100/80 shadow-[0_4px_16px_rgba(91,77,255,0.08)] backdrop-blur-sm mb-3"
          >
            <span className="h-2 w-2 rounded-full bg-[#5145CD]" aria-hidden="true" />
            <span className="text-[10px] sm:text-[10.5px] font-semibold text-slate-600 leading-snug">
              MISSION <span className="font-bold text-[#5B4DFF]">CAT 2027</span>
            </span>
          </motion.div>

          {/* Headline - sells the transformation */}
          <h1 className="text-[32px] sm:text-[42px] xl:text-[54px] font-bold leading-[1.08] tracking-[-0.04em] text-slate-950">
            Know What To Study.
            <br />
            <span className="text-[#5145CD]">Every Single Day.</span>
          </h1>

          {/* Subtext */}
          <p className="mt-4 sm:mt-5 text-[14px] sm:text-[15px] xl:text-[17px] leading-[1.65] text-slate-600 max-w-[500px] mx-auto lg:mx-0">
            CAT preparation deserves more than random study plans and endless resources. Follow a structured learning journey to guide what you learn, practise and revise.
          </p>

          {/* Feature list - visible sm+ */}
          <div className="hidden sm:flex flex-col gap-2 mt-4">
            {HERO_FEATURES.map(({ Icon, title, text }) => (
              <div key={title} className="flex items-center gap-2.5">
                <div className="w-7 h-7 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0">
                  <Icon size={13} />
                </div>
                <div className="text-left">
                  <p className="text-[12px] font-bold text-slate-900 leading-none">{title}</p>
                  <p className="text-[11px] text-slate-400 mt-0.5">{text}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Primary CTA */}
          <div className="mt-5 flex flex-wrap justify-center gap-3 lg:justify-start">
            <button
              onClick={onStartFree}
              className="h-12 px-8 rounded-xl bg-[#5145CD] text-white text-[14px] font-bold flex items-center gap-2 shadow-sm hover:bg-[#4035B5] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-700"
            >
              Start Free
              <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
            </button>
            <button
              onClick={() => document.getElementById("how-it-works")?.scrollIntoView({ behavior: "smooth" })}
              className="h-12 rounded-xl border border-slate-200 bg-white px-5 text-[14px] font-semibold text-slate-700 transition-colors hover:border-indigo-200 hover:text-indigo-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-700"
            >
              Explore How It Works
            </button>
          </div>

          {/* Helper text */}
          <p className="mt-4 text-[11px] text-slate-400 text-center lg:text-left">
            Questions before joining?{" "}
            <a
              href="tel:+919400325294"
              aria-label="Call us at +91 9400325294"
              className="font-semibold text-slate-500 hover:text-[#5B4DFF] transition-colors underline underline-offset-2 decoration-slate-300"
            >
              Talk to us: +91 9400325294
            </a>
          </p>
        </motion.div>

        <ScreenshotFrame
          src={dashboardScreenshot}
          alt="Actual TESTRIGHTNOW student app dashboard showing the current learning activity and a sample account's progress."
          label="Student dashboard · Web app"
          compact
          caption="A real dashboard screen. Progress shown is from the supplied sample account."
        />
      </div>
    </section>
  );
}

function ScreenshotFrame({ src, alt, label, compact = false, caption }) {
  return (
    <figure className={`min-w-0 w-full ${compact ? "mx-auto max-w-[620px]" : "max-w-fit"}`}>
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_24px_70px_rgba(15,23,42,0.12)]">
        <div className="flex h-10 items-center gap-2 border-b border-slate-100 bg-slate-50 px-3 sm:px-4">
          <span className="h-2.5 w-2.5 rounded-full bg-rose-300" aria-hidden="true" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-300" aria-hidden="true" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-300" aria-hidden="true" />
          <span className="ml-2 truncate text-[10px] font-medium text-slate-500">{label}</span>
        </div>
        <div
          tabIndex={0}
          aria-label={`Scrollable screenshot: ${label}`}
          className="overflow-x-auto overscroll-x-contain bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-indigo-600"
        >
          <img
            src={src}
            alt={alt}
            loading={compact ? "eager" : "lazy"}
            className="block h-auto w-auto max-w-full max-[640px]:min-w-[700px]"
          />
        </div>
      </div>
      {caption && <figcaption className="mt-2 text-center text-xs leading-relaxed text-slate-500">{caption}</figcaption>}
      <span className="sr-only">On narrow screens, scroll horizontally to inspect this screenshot.</span>
    </figure>
  );
}

/* ══════════════════════════════════════════════
   CREDIBILITY SECTION
══════════════════════════════════════════════ */
function CredibilitySection() {
  return (
    <section className="mx-auto w-full max-w-[1280px] px-4 sm:px-6 lg:px-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="relative grid items-center gap-8 overflow-hidden rounded-[20px] border border-slate-800/60 bg-[#0B0F19] px-5 py-6 shadow-2xl sm:p-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-10 lg:rounded-[24px] lg:p-10"
      >
        <div className="absolute top-0 left-0 w-[400px] h-full bg-gradient-to-r from-indigo-500/10 to-transparent pointer-events-none" />

        <div className="relative z-10 text-left">
          <div className="flex items-center gap-2 text-[10px] font-bold tracking-wider text-amber-400/90 uppercase mb-2">
            <Sparkles size={12} className="text-amber-400" />
            Academic Guidance
          </div>
          <h3 className="text-[17px] sm:text-[20px] lg:text-[24px] font-bold text-white leading-[1.2] tracking-tight">
            Built by people who understand the CAT preparation journey.
          </h3>
          <p className="mt-2 text-[12px] sm:text-[13px] text-slate-400 leading-relaxed font-medium">
            TESTRIGHTNOW is designed for CAT aspirants seeking more structure in their preparation. Its academic guidance draws on the preparation experience of IIM Ahmedabad and IIM Indore alumni.
          </p>
          <p className="mt-2 text-[10px] text-slate-600 leading-relaxed italic">
            TestRightNow is an independent platform with no official affiliation with IIM Ahmedabad, IIM Indore, or any IIM.
          </p>
        </div>

        <div className="relative z-10">
          <ScreenshotFrame
            src={guidedLearningScreenshot}
            alt="Actual TESTRIGHTNOW Guided Learning screen showing the visible preparation journey and milestone progression."
            label="Guided Learning · Web app"
          />
          <p className="mt-2 text-center text-[11px] text-slate-500">
            Genuine product screenshot; account-specific details are shown for interface context.
          </p>
        </div>
      </motion.div>
    </section>
  );
}

/* ══════════════════════════════════════════════
   PAIN SECTION
   Create immediate recognition: "This is me."
══════════════════════════════════════════════ */
function PainSection() {
  const painPoints = [
    { Icon: BookOpen, text: "Too many preparation resources, with no clear order.", delay: 0 },
    { Icon: Clock3, text: "Difficulty maintaining a consistent study routine.", delay: 0.07 },
    { Icon: ListChecks, text: "Unclear topic priorities and what to practise next.", delay: 0.14 },
    { Icon: RotateCcw, text: "Revision that gets pushed aside as new topics arrive.", delay: 0.21 },
  ];

  return (
    <section className="py-14 lg:py-20 px-4 sm:px-6 lg:px-12 bg-[#F8FAFC] border-t border-slate-100">
      <div className="max-w-[1280px] mx-auto">
        {/* Header */}
        <div className="text-center mb-10 lg:mb-12">
          <span className="inline-block px-3 py-1 text-[11px] font-bold text-indigo-600 bg-indigo-50 rounded-full uppercase tracking-wider mb-3">
            A familiar challenge
          </span>
          <h2 className="text-[22px] sm:text-[28px] lg:text-[34px] font-extrabold text-slate-900 tracking-tight leading-[1.15]">
            Preparing for CAT is difficult enough.
            <br />
            <span className="text-[#5B4DFF]">Deciding what to study shouldn&apos;t be.</span>
          </h2>
        </div>

        <p className="mx-auto mb-8 max-w-2xl text-center text-sm leading-relaxed text-slate-600 sm:text-base">
          If preparation feels scattered, you are not alone. A clear structure can make it easier to choose a next step and keep moving.
        </p>

        {/* Common preparation challenges */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {painPoints.map(({ Icon, ...point }, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: point.delay }}
              className="bg-white rounded-[18px] border border-slate-200/80 p-5 flex items-start gap-3"
            >
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-rose-50 text-rose-600">
                <Icon size={16} aria-hidden="true" />
              </div>
              <p className="text-[14px] font-semibold text-slate-700 leading-snug">
                &ldquo;{point.text}&rdquo;
              </p>
            </motion.div>
          ))}
        </div>

        {/* Bridge */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5, delay: 0.35 }}
          className="text-center"
        >
          <div className="inline-block bg-white rounded-2xl border border-indigo-100 shadow-[0_4px_24px_rgba(91,77,255,0.08)] px-6 py-4 max-w-xl">
            <p className="text-[14px] text-slate-600 leading-relaxed">
              This confusion doesn&apos;t mean you&apos;re unprepared.
              <br className="hidden sm:block" />
              It means you don&apos;t have a system yet.{" "}
              <span className="font-bold text-[#5B4DFF]">TestRightNow is that system.</span>
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* ══════════════════════════════════════════════
   PRODUCT EXPERIENCE
══════════════════════════════════════════════ */
function ProductExperienceSection() {
  const demonstrations = [
    {
      title: "Follow a guided learning journey.",
      description: "See the visible progression through the learning journey and return to your current focus.",
      image: guidedLearningScreenshot,
      alt: "Actual Guided Learning screen showing the preparation journey and milestone progression.",
      label: "Guided Learning · Web app",
    },
    {
      title: "Open a milestone to see its sessions.",
      description: "Expand a milestone in place to inspect the sessions it contains, without leaving the learning journey.",
      image: milestoneScreenshot,
      alt: "Actual Guided Learning screen with a milestone expanded to show its sessions.",
      label: "Expanded milestone · Web app",
    },
    {
      title: "Open a session to see its activities.",
      description: "Inspect the activities listed in a session and the details shown for each one.",
      image: sessionActivitiesScreenshot,
      alt: "Actual Guided Learning screen with a session expanded to show its activities.",
      label: "Session activities · Web app",
    },
  ];

  return (
    <section id="how-it-works" className="scroll-mt-24 bg-[#F8FAFC] px-4 py-16 sm:px-6 lg:px-12 lg:py-24">
      <div className="mx-auto max-w-[1200px]">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-bold uppercase tracking-wider text-indigo-700">Inside the student app</span>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
            A closer look at your CAT preparation experience.
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
            From your daily learning plan to individual practice activities, TESTRIGHTNOW gives your preparation a clear structure.
          </p>
        </div>
        <div className="mt-12 space-y-14 lg:mt-16 lg:space-y-20">
          {demonstrations.map((demo, index) => (
            <article key={demo.title} className="grid items-center gap-7 lg:grid-cols-[0.7fr_1.3fr] lg:gap-12">
              <div className={`min-w-0 ${index % 2 === 1 ? "lg:order-2" : ""}`}>
                <span className="text-xs font-bold uppercase tracking-wider text-indigo-700">
                  {index === 0 ? "Guided Learning" : index === 1 ? "Milestone → Session" : "Session → Activities"}
                </span>
                <h3 className="mt-3 text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">{demo.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">{demo.description}</p>
              </div>
              <div className={`min-w-0 ${index % 2 === 1 ? "lg:order-1" : ""}`}>
                <ScreenshotFrame
                  src={demo.image}
                  alt={demo.alt}
                  label={demo.label}
                />
              </div>
            </article>
          ))}
        </div>
        <p className="mx-auto mt-12 max-w-3xl text-center text-xs leading-relaxed text-slate-500">
          These are genuine screenshots from a supplied sample account. Visible progress, counts, activity names and other account-specific details are examples, not programme-wide figures or a definitive statement of the CAT 2027 curriculum.
        </p>
        <p className="mt-3 text-center text-xs text-slate-500">
          Web app screenshots are shown. Mobile app screenshots were not supplied.
        </p>
      </div>
    </section>
  );
}

/* ══════════════════════════════════════════════
   WHO THIS IS FOR
   Immediate audience identification.
══════════════════════════════════════════════ */
/* ══════════════════════════════════════════════
   VISUAL COMPARISON
   Random prep vs. a structured system - simple, clean.
══════════════════════════════════════════════ */
/* ══════════════════════════════════════════════
   WORKING PROFESSIONALS / THE SYSTEM SECTION
   Rewritten: solution-focused, not sympathy-focused.
══════════════════════════════════════════════ */
function WorkingProfessionalsSection() {
  const systemCards = [
    {
      icon: <Calendar size={20} />,
      title: "Learn concepts",
      sub: "Build understanding through learning activities in the guided journey.",
    },
    {
      icon: <RefreshCw size={20} />,
      title: "Practise deliberately",
      sub: "Work through practice activities connected to your preparation.",
    },
    {
      icon: <BarChart2 size={20} />,
      title: "Revisit and revise",
      sub: "Make time to return to earlier learning as part of your preparation.",
    },
    {
      icon: <TrendingUp size={20} />,
      title: "Follow your progress",
      sub: "Track your movement through the structured learning journey.",
    },
  ];

  return (
    <section className="py-10 lg:py-16 px-4 sm:px-6 lg:px-12 bg-[#F8FAFC] border-t border-slate-100">
      <div className="max-w-[1280px] mx-auto">
        <div className="bg-white rounded-[24px] lg:rounded-[28px] p-5 sm:p-6 lg:p-10 shadow-[0_4px_40px_-8px_rgba(0,0,0,0.06)] border border-slate-100 relative overflow-hidden">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[200px] bg-indigo-50/60 rounded-full blur-3xl pointer-events-none" />

          <div className="text-center relative z-10 mb-6 lg:mb-8">
            <span className="inline-block px-3 py-1 text-[11px] font-bold text-indigo-600 bg-indigo-50 rounded-full uppercase tracking-wider mb-3">
              Learn, practise and keep progressing
            </span>
            <h2 className="text-[20px] sm:text-[24px] lg:text-[30px] font-bold text-slate-900 tracking-tight leading-[1.2]">
              Learning is only the beginning.
              <br className="hidden sm:block" />
              <span className="text-[#5B4DFF]">Improvement is the goal.</span>
            </h2>
            <p className="mt-2 text-[13px] lg:text-[15px] text-slate-500 font-medium max-w-[540px] mx-auto leading-relaxed">
              A guided learning journey helps connect learning activities with practice, revision and visible progress.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-8 relative z-10">
            {systemCards.map(({ icon, title, sub }, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="flex items-start gap-4"
              >
                <div className="w-11 h-11 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0">
                  {icon}
                </div>
                <div className="pt-0.5 text-left">
                  <p className="text-[14px] font-bold text-slate-900 leading-snug">{title}</p>
                  <p className="text-[12px] text-slate-500 mt-1 leading-relaxed">{sub}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ══════════════════════════════════════════════
   MISSION CAT 2027 LEARNING STAGES
══════════════════════════════════════════════ */
function JourneySection90Day() {
  const stages = [
    {
      num: "FOUNDATION",
      title: "Milestones 1–3",
      desc: "Build core foundations for your CAT preparation.",
      color: "border-indigo-200 bg-indigo-50/80 text-indigo-800",
    },
    {
      num: "INTERMEDIATE",
      title: "Milestones 4–6",
      desc: "Develop your understanding through structured learning and practice.",
      color: "border-violet-200 bg-violet-50/80 text-violet-800",
    },
    {
      num: "ADVANCED",
      title: "Milestones 7–9",
      desc: "Strengthen your preparation as you progress through the learning journey.",
      color: "border-purple-200 bg-purple-50/80 text-purple-800",
    },
    {
      num: "CAT READINESS",
      title: "Milestone 10",
      desc: "The final stage of the Mission CAT 2027 learning journey.",
      color: "border-emerald-200 bg-emerald-50/80 text-emerald-800",
    },
  ];

  return (
    <section id="mission" className="scroll-mt-24 py-14 lg:py-20 px-4 sm:px-6 lg:px-12 bg-white border-t border-slate-100">
      <div className="max-w-[1280px] mx-auto">
        {/* Header */}
        <div className="text-center mb-10 lg:mb-14">
          <span className="inline-block px-3 py-1 text-[11px] font-bold text-purple-600 bg-purple-50 rounded-full uppercase tracking-wider mb-3">
            MISSION CAT 2027
          </span>
          <h2 className="text-[22px] sm:text-[28px] lg:text-[34px] font-extrabold text-slate-900 tracking-tight leading-[1.15]">
            A clear journey from foundations to CAT readiness.
          </h2>
          <p className="mt-3 text-[14px] text-slate-500 max-w-[540px] mx-auto leading-relaxed">
            Mission CAT 2027 is organised into four learning stages and ten milestones. Milestones contain sessions, and sessions contain activities.
          </p>
        </div>

        {/* Learning stages and milestone grouping */}
        <div className="flex items-center justify-center gap-2 mb-8 flex-wrap">
          {["4 Stages", "→", "10 Milestones", "→", "Sessions", "→", "Activities"].map((item, i) => (
            item === "→"
              ? <span key={i} className="text-slate-300 font-bold text-[13px]">→</span>
              : <span key={i} className={`px-3 py-1 rounded-full text-[11px] font-bold ${i === 0 ? "bg-[#5B4DFF] text-white" : "bg-slate-100 text-slate-600"}`}>{item}</span>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          {stages.map((stage, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.4, delay: i * 0.07 }}
              className={`relative flex flex-col p-5 rounded-[18px] border-2 ${stage.color}`}
            >
              <span className="text-[10px] font-black uppercase tracking-widest opacity-50 mb-2">{stage.num}</span>
              <h4 className="text-[16px] font-extrabold leading-tight mb-2">{stage.title}</h4>
              <p className="text-[12px] opacity-75 leading-relaxed flex-1">{stage.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Architecture note - the intentional daily mix */}
        <div className="bg-[#F8FAFC] rounded-[18px] border border-slate-100 px-6 py-5 text-center mb-8">
          <p className="text-[13px] text-slate-600 leading-relaxed">
            <span className="font-bold text-slate-900">Milestones → Sessions → Activities.</span>{" "}
            The hierarchy helps make a large preparation journey easier to follow.
          </p>
        </div>

        <div className="text-center">
          <p className="text-[13px] text-slate-500 mb-4">
            Explore the access options and start with a free account.
          </p>
          <button
            onClick={() => document.getElementById("access-levels")?.scrollIntoView({ behavior: "smooth" })}
            className="inline-flex items-center gap-2 h-11 px-7 rounded-2xl bg-[#5B4DFF] text-white text-[13px] font-bold shadow-[0_6px_20px_rgba(91,77,255,0.25)] hover:bg-[#4F42F0] hover:scale-[1.02] active:scale-[0.98] transition-all group"
          >
            Explore access options
            <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </section>
  );
}

/* ══════════════════════════════════════════════
   ACCESS LEVELS
══════════════════════════════════════════════ */
function AccessLevelsSection({ onStartFree }) {
  const accessLevels = [
    {
      name: "CAT Explorer",
      label: "Free plan",
      description: "Start using the student app at no cost and explore the available CAT preparation experience.",
    },
    {
      name: "CAT Focuser",
      label: "Premium upgrade",
      description: "A paid upgrade for additional premium access. Current feature availability and purchase details are shown in the student app.",
    },
  ];

  return (
    <section className="py-14 lg:py-20 px-4 sm:px-6 lg:px-12 bg-[#F8FAFC] border-t border-slate-100">
      <div className="max-w-[1280px] mx-auto">
        {/* Header */}
        <div className="text-center mb-10">
          <span className="inline-block px-3 py-1 text-[11px] font-bold text-indigo-600 bg-indigo-50 rounded-full uppercase tracking-wider mb-3">
            Two ways to access TESTRIGHTNOW
          </span>
          <h2 className="text-[22px] sm:text-[28px] lg:text-[34px] font-extrabold text-slate-900 tracking-tight leading-[1.15]">
            Choose where to begin.
          </h2>
          <p className="mt-3 text-[14px] text-slate-500">
            Start with CAT Explorer for free, then review CAT Focuser in the student app if you want premium access.
          </p>
        </div>

        <div id="access-levels" className="mx-auto grid max-w-4xl scroll-mt-24 gap-4 md:grid-cols-2">
          {accessLevels.map((level) => (
            <div key={level.name} className="rounded-[24px] border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
              <span className="inline-flex rounded-full bg-indigo-50 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-indigo-700">{level.label}</span>
              <h3 className="mt-4 text-xl font-bold text-slate-900">{level.name}</h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">{level.description}</p>
            </div>
          ))}
        </div>
        <div className="mt-8 text-center">
          <button
            onClick={onStartFree}
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#5145CD] px-8 text-sm font-bold text-white transition-colors hover:bg-[#4035B5] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-700"
          >
            START FREE <ArrowRight size={16} aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}



/* ══════════════════════════════════════════════
   HOMEPAGE FAQ SECTION
   Real conversion objections - not product docs.
══════════════════════════════════════════════ */
/* ══════════════════════════════════════════════
   FOOTER - unchanged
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
        { label: "Features", page: "features" },
        { label: "Guided Learning", page: "guided-learning" },
        { label: "How It Works", page: "how-it-works" },
      ],
    },
    {
      heading: "Company",
      links: [
        { label: "About Us", page: "about" },
        { label: "Target Colleges", page: "colleges" },
      ],
    },
    {
      heading: "Resources",
      links: [
        { label: "Strategy", page: "strategy" },
        { label: "Knowledge Hub", page: "knowledge-hub" },
        { label: "FAQ", page: "faq" },
      ],
    },
  ];

  const CONTACT_PHONE = "+919400325294";
  const CONTACT_PHONE_DISPLAY = "+91 9400325294";
  const CONTACT_EMAIL = "testrightnow.edu@gmail.com";

  return (
    <footer className="bg-[#070B14] pt-8 lg:pt-10 pb-6 px-4 sm:px-6 lg:px-12 border-t border-white/5 z-40 relative">
      <div className="max-w-[1280px] mx-auto">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6 lg:gap-6 mb-8">
          <div className="col-span-2 lg:col-span-2 text-left">
            <div className="flex items-center mb-6">
              <button onClick={() => handleNav("home")} className="flex items-center">
                <img
                  src={logo}
                  alt="TestRightNow"
                  className="h-[40px] sm:h-[46px] md:h-[52px] lg:h-[56px] w-auto object-contain"
                  style={{ filter: "brightness(0) invert(1)" }}
                />
              </button>
            </div>
            <p className="text-[14px] text-slate-400 leading-relaxed max-w-[260px]">
              A structured learning journey to help CAT aspirants know what to study every day.
            </p>
          </div>
          {FOOTER_SECTIONS.map(({ heading, links }) => (
            <div key={heading} className="text-left">
              <h4 className="text-[11px] font-bold text-white tracking-widest uppercase mb-4">{heading}</h4>
              <div className="flex flex-col gap-3">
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

          {/* Contact Us column */}
          <div className="text-left">
            <h4 className="text-[11px] font-bold text-white tracking-widest uppercase mb-4">Contact Us</h4>
            <div className="flex flex-col gap-3.5">
              <a
                href={`tel:${CONTACT_PHONE}`}
                aria-label={`Call us at ${CONTACT_PHONE_DISPLAY}`}
                className="flex items-start gap-2.5 group"
              >
                <Phone size={14} className="text-[#5B4DFF] mt-0.5 shrink-0" />
                <div>
                  <p className="text-[10px] text-slate-500 font-semibold leading-none mb-0.5">Phone</p>
                  <p className="text-[13px] text-slate-400 group-hover:text-white transition-colors font-medium">
                    {CONTACT_PHONE_DISPLAY}
                  </p>
                </div>
              </a>
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                aria-label={`Email us at ${CONTACT_EMAIL}`}
                className="flex items-start gap-2.5 group"
              >
                <div className="w-8 h-8 rounded-xl bg-indigo-50 flex items-center justify-center shrink-0 group-hover:bg-indigo-100 transition-colors">
                  <Mail size={14} className="text-[#5B4DFF]" />
                </div>
                <div>
                  <p className="text-[10px] text-slate-500 font-semibold leading-none mb-0.5">Email</p>
                  <p className="text-[11px] text-slate-400 group-hover:text-white transition-colors font-medium">
                    {CONTACT_EMAIL}
                  </p>
                </div>
              </a>
            </div>
          </div>
        </div>
        <div className="pt-6 border-t border-white/[0.07] flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex flex-col md:flex-row items-center gap-4 md:gap-8">
            <p className="text-[13px] text-slate-500">© {new Date().getFullYear()} TestRightNow. All rights reserved.</p>
            <div className="flex items-center gap-6">
              <button onClick={() => handleNav('privacy-policy')} className="text-[13px] text-slate-500 hover:text-white transition-colors">Privacy Policy</button>
              <button onClick={() => handleNav('terms-of-service')} className="text-[13px] text-slate-500 hover:text-white transition-colors">Terms of Service</button>
            </div>
          </div>
          <p className="text-sm font-medium text-slate-500">Know what to study. Every single day.</p>
        </div>
      </div>
    </footer>
  );
}

export default App;