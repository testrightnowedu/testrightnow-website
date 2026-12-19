import { Suspense, lazy, useState, useEffect } from "react";
import { Routes, Route, useLocation, useNavigate } from "react-router-dom";
import SiteHeader from "./components/SiteHeader";
import SiteFooter from "./components/SiteFooter";
import StickyHelpButton from "./components/StickyHelpButton";
import HeroSection from "./components/home/HeroSection";
import FounderCredibilityStrip from "./components/home/FounderCredibilityStrip";
import { FIVE_STORIES } from "./data/catStoryData";
import { navigateToStudentApp } from "./utils/analytics";

// Lazy-load below-the-fold homepage sections so initial JS bundle parses only
// the critical above-the-fold Hero + Founder strip for faster mobile FCP/LCP/TBT.
const ProblemAndStoriesSection = lazy(() => import("./components/home/ProblemAndStoriesSection"));
const LearningSystemSection = lazy(() => import("./components/home/LearningSystemSection"));
const GuidedLearningSection = lazy(() => import("./components/home/GuidedLearningSection"));
const PracticeRevisionSection = lazy(() => import("./components/home/PracticeRevisionSection"));
const MomentumSection = lazy(() => import("./components/home/MomentumSection"));
const SelfRewardsSection = lazy(() => import("./components/home/SelfRewardsSection"));
const PhilosophyAndAudienceSection = lazy(() => import("./components/home/PhilosophyAndAudienceSection"));
const PricingSection = lazy(() => import("./components/home/PricingSection"));
const PlatformFAQAndFinalCTA = lazy(() => import("./components/home/PlatformFAQAndFinalCTA"));

const CinematicTheatreModal = lazy(() => import("./components/CinematicTheatreModal"));
const HowItWorksPage = lazy(() =>
  import("./components/ExtendedSections").then((m) => ({ default: m.HowItWorksPage }))
);
const KnowledgeHubPage = lazy(() =>
  import("./components/ExtendedSections").then((m) => ({ default: m.KnowledgeHubPage }))
);
const AboutPage = lazy(() =>
  import("./components/ExtendedSections").then((m) => ({ default: m.AboutPage }))
);
const CollegesPage = lazy(() =>
  import("./components/ExtendedSections").then((m) => ({ default: m.CollegesPage }))
);
const ContactPage = lazy(() =>
  import("./components/ExtendedSections").then((m) => ({ default: m.ContactPage }))
);
const LearningJourneyPage = lazy(() =>
  import("./components/ExtendedSections").then((m) => ({ default: m.LearningJourneyPage }))
);
const FreeResourcesPage = lazy(() => import("./components/free-resources/FreeResourcesPage"));
const FreeMockPage = lazy(() => import("./components/free-resources/FreeMockPage"));
const PrivacyPolicyPage = lazy(() =>
  import("./components/LegalPages").then((m) => ({ default: m.PrivacyPolicyPage }))
);
const TermsOfServicePage = lazy(() =>
  import("./components/LegalPages").then((m) => ({ default: m.TermsOfServicePage }))
);
const RefundPolicyPage = lazy(() =>
  import("./components/LegalPages").then((m) => ({ default: m.RefundPolicyPage }))
);

function RouteFallback() {
  return (
    // Full viewport height keeps the footer below the fold until the lazy
    // route chunk renders (AUDIT-2026-12: CLS 0.40 on /pricing, /faq, /about).
    <div className="min-h-screen flex items-center justify-center pt-24">
      <div className="w-8 h-8 rounded-full border-2 border-[#7542E8] border-t-transparent animate-spin" />
    </div>
  );
}

function HomePage({ onStartFree, onGetFocuser, onOpenStory, onScrollToSection }) {
  return (
    <main>
      {/* SECTION 1 — PREMIUM HERO */}
      <HeroSection
        onStartFree={onStartFree}
        onSeeHowItWorks={() => onScrollToSection("how-it-works")}
      />

      {/* FOUNDER CREDIBILITY STRIP — IIM INDORE & IIM AHMEDABAD ALUMNI */}
      <FounderCredibilityStrip />

      <Suspense fallback={<div className="min-h-[40vh]" aria-hidden="true" />}>
        {/* SECTION 2 — UNDERSTAND THE PROBLEM + INTERACTIVE STORIES */}
        <ProblemAndStoriesSection onOpenStory={onOpenStory} />

        {/* SECTION 3 — INTRODUCE THE TESTRIGHTNOW LEARNING SYSTEM */}
        <LearningSystemSection onStartFree={onStartFree} />

        {/* SECTION 4 — GUIDED LEARNING & MASTERY MAP */}
        <GuidedLearningSection />

        {/* SECTION 5 — SMART PRACTICE & INTELLIGENT REVISION */}
        <PracticeRevisionSection />

        {/* SECTION 6 — MOMENTUM & PROGRESS TRACKING */}
        <MomentumSection />

        {/* SECTION 7 — PERSONALIZED SELF-REWARDS: SCRATCH & WIN */}
        <SelfRewardsSection onStartFree={onStartFree} />

        {/* SECTION 8 & 9 — PREPARATION PHILOSOPHY & WHO IS IT FOR */}
        <PhilosophyAndAudienceSection />

        {/* SECTION 10 — PRICING & PLAN COMPARISON */}
        <PricingSection onStartFree={onStartFree} onGetFocuser={onGetFocuser} />

        {/* SECTION 11, 12 & 13 — PLATFORM AVAILABILITY, FAQS & FINAL CONVERSION */}
        <PlatformFAQAndFinalCTA
          onStartFree={onStartFree}
          onExploreSystem={() => onScrollToSection("how-it-works")}
        />
      </Suspense>
    </main>
  );
}

export default function App() {
  const [activeStory, setActiveStory] = useState(null);
  const location = useLocation();
  const navigate = useNavigate();

  let currentPage = location.pathname.substring(1).replaceAll("_", "-");
  if (!currentPage) currentPage = "home";

  const isStoryRoute = location.pathname === "/the-cat-preparation-problem";
  const currentTheatreStory = activeStory || (isStoryRoute ? FIVE_STORIES[3] : null);
  const isTheatreActive = Boolean(currentTheatreStory);

  const handleOpenTheatre = (story = FIVE_STORIES[0]) => {
    setActiveStory(story);
  };

  const handleCloseTheatre = () => {
    setActiveStory(null);
    if (isStoryRoute) {
      navigate("/", { replace: true });
    }
  };

  const handleNavigatePage = (page) => {
    if (page === "home" || page === "/") {
      navigate("/");
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      navigate(`/${page}`);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const scrollToElementById = (sectionId) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleNavigateHomeSection = (sectionId) => {
    if (location.pathname !== "/" && location.pathname !== "/the-cat-preparation-problem") {
      navigate("/");
      setTimeout(() => scrollToElementById(sectionId), 120);
    } else {
      scrollToElementById(sectionId);
    }
  };

  const handleStartFree = (source = "General") => {
    navigateToStudentApp(source, { intent: "start_free" });
  };

  const handleGetFocuser = (source = "Pricing Focuser") => {
    navigateToStudentApp(source, { intent: "upgrade_focuser", plan: "cat_focuser" });
  };

  useEffect(() => {
    if (!location.hash) {
      window.scrollTo(0, 0);
    }
  }, [location.pathname, location.hash]);

  return (
    <div className="bg-white min-h-screen text-[#252E4B] selection:bg-[#F5F3FF] selection:text-[#7542E8] relative overflow-x-clip">
      <SiteHeader
        currentPage={currentPage}
        onNavigateHomeSection={handleNavigateHomeSection}
        onNavigatePage={handleNavigatePage}
        onStartFree={handleStartFree}
      />

      <Suspense fallback={<RouteFallback />}>
        <Routes location={location}>
          <Route
            path="/"
            element={
              <HomePage
                onStartFree={handleStartFree}
                onGetFocuser={handleGetFocuser}
                onOpenStory={handleOpenTheatre}
                onScrollToSection={handleNavigateHomeSection}
              />
            }
          />
          <Route
            path="/the-cat-preparation-problem"
            element={
              <HomePage
                onStartFree={handleStartFree}
                onGetFocuser={handleGetFocuser}
                onOpenStory={handleOpenTheatre}
                onScrollToSection={handleNavigateHomeSection}
              />
            }
          />
          <Route
            path="/how-it-works"
            element={<LearningJourneyPage onStartFree={() => handleStartFree("How It Works Page")} />}
          />
          <Route
            path="/learning-journey"
            element={<LearningJourneyPage onStartFree={() => handleStartFree("Learning Journey Page")} />}
          />
          <Route path="/strategy" element={<HowItWorksPage />} />
          <Route path="/knowledge-hub" element={<KnowledgeHubPage />} />
          <Route
            path="/guided-learning"
            element={<LearningJourneyPage onStartFree={() => handleStartFree("Guided Learning Page")} />}
          />
          <Route
            path="/features"
            element={<LearningJourneyPage onStartFree={() => handleStartFree("Features Page")} />}
          />
          <Route
            path="/pricing"
            element={
              <main className="pt-16">
                <PricingSection onStartFree={handleStartFree} onGetFocuser={handleGetFocuser} />
              </main>
            }
          />
          <Route
            path="/about"
            element={<AboutPage onStartFree={() => handleStartFree("About Page")} />}
          />
          <Route path="/contact" element={<ContactPage />} />
          <Route
            path="/faq"
            element={
              <main className="pt-16">
                <PlatformFAQAndFinalCTA
                  onStartFree={handleStartFree}
                  onExploreSystem={() => handleNavigateHomeSection("how-it-works")}
                />
              </main>
            }
          />
          <Route path="/colleges" element={<CollegesPage />} />
          <Route path="/free-resources" element={<FreeResourcesPage />} />
          <Route path="/free-mock/:slug" element={<FreeMockPage />} />
          <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
          <Route path="/terms-of-service" element={<TermsOfServicePage />} />
          <Route path="/refund-policy" element={<RefundPolicyPage />} />
        </Routes>
      </Suspense>

      <SiteFooter
        onNavigateHomeSection={handleNavigateHomeSection}
        onNavigatePage={handleNavigatePage}
      />

      {/* Keep the floating help button off the exam screen so it never covers exam controls. */}
      {!location.pathname.startsWith("/free-mock/") && <StickyHelpButton />}

      {isTheatreActive && (
        <Suspense fallback={null}>
          <CinematicTheatreModal
            isOpen={isTheatreActive}
            story={currentTheatreStory}
            onClose={handleCloseTheatre}
          />
        </Suspense>
      )}
    </div>
  );
}
