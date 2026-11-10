import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

/**
 * Genuine TESTRIGHTNOW Desktop Application Screenshots
 */
const MAC_SLIDES = [
  {
    src: "/images/product-showcase/mac-01-mock-test.png",
    label: "Mock Test Interface with Timer & Question Palette",
    title: "Mock Test Interface",
  },
  {
    src: "/images/product-showcase/mac-02-dashboard.jpg",
    label: "Student Command Centre & Daily Recommended Session",
    title: "Student Dashboard",
  },
  {
    src: "/images/product-showcase/mac-03-guided-learning.jpg",
    label: "Guided Learning Roadmap & Progressive Milestones",
    title: "Guided Learning",
  },
  {
    src: "/images/product-showcase/mac-04-milestones.jpg",
    label: "Expanded Milestone & Sequential Study Sessions",
    title: "Milestone & Sessions",
  },
  {
    src: "/images/product-showcase/mac-05-session-activities.jpg",
    label: "Discrete Concept Readings & Practice Exercises",
    title: "Session Activities",
  },
  {
    src: "/images/product-showcase/mac-06-concept-lesson.png",
    label: "Interactive Concept Lesson & Visual Breakdown",
    title: "Concept Lesson",
  },
];

/**
 * Genuine TESTRIGHTNOW Mobile Application Screenshots
 */
const ANDROID_SLIDES = [
  {
    src: "/images/product-showcase/android-01-dashboard.jpg",
    label: "Mobile Student Dashboard & Daily Habit Tracker",
    title: "Mobile Dashboard",
  },
  {
    src: "/images/product-showcase/android-02-guided-learning.jpg",
    label: "Mobile Guided Learning & Milestone Progression",
    title: "Guided Learning",
  },
  {
    src: "/images/product-showcase/android-03-milestones.jpg",
    label: "Mobile Session Activities & Practice Sets",
    title: "Sessions & Activities",
  },
  {
    src: "/images/product-showcase/android-04-mock-test.png",
    label: "Mobile Mock Test Practice & Navigation",
    title: "Mock Test Interface",
  },
  {
    src: "/images/product-showcase/android-05-analytics.png",
    label: "Performance Diagnostics & Accuracy Analysis",
    title: "Performance Analytics",
  },
];

export default function HeroDeviceShowcase({ className = "" }) {
  const [macIndex, setMacIndex] = useState(0);
  const [phoneIndex, setPhoneIndex] = useState(0);

  const [isMacHovered, setIsMacHovered] = useState(false);
  const [isPhoneHovered, setIsPhoneHovered] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  const [prefersReducedMotion, setPrefersReducedMotion] = useState(() => {
    if (typeof window !== "undefined" && window.matchMedia) {
      return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    }
    return false;
  });

  const containerRef = useRef(null);

  // Monitor prefers-reduced-motion
  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const handler = (e) => setPrefersReducedMotion(e.matches);
    mediaQuery.addEventListener("change", handler);
    return () => mediaQuery.removeEventListener("change", handler);
  }, []);

  // Pause when outside viewport to optimize battery & CPU
  useEffect(() => {
    if (!containerRef.current || typeof IntersectionObserver === "undefined") {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      { threshold: 0.15 }
    );

    observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  // Automatic MacBook slideshow: 3.8s intervals
  useEffect(() => {
    if (prefersReducedMotion || !isVisible || isMacHovered) return;

    const timer = setInterval(() => {
      setMacIndex((prev) => (prev + 1) % MAC_SLIDES.length);
    }, 3800);

    return () => clearInterval(timer);
  }, [isVisible, isMacHovered, prefersReducedMotion]);

  // Automatic Android slideshow: 3.4s intervals with initial timing offset
  useEffect(() => {
    if (prefersReducedMotion || !isVisible || isPhoneHovered) return;

    // Offset timing slightly from MacBook to avoid simultaneous transitions
    const timer = setInterval(() => {
      setPhoneIndex((prev) => (prev + 1) % ANDROID_SLIDES.length);
    }, 3400);

    return () => clearInterval(timer);
  }, [isVisible, isPhoneHovered, prefersReducedMotion]);

  const currentMac = MAC_SLIDES[macIndex];
  const currentPhone = ANDROID_SLIDES[phoneIndex];

  return (
    <div ref={containerRef} className={`relative mx-auto w-full pt-2 pb-6 sm:pb-8 ${className}`}>
      <div className="relative mx-auto max-w-[580px] lg:max-w-[620px]">
        {/* Realistic MacBook Pro Frame */}
        <div
          onMouseEnter={() => setIsMacHovered(true)}
          onMouseLeave={() => setIsMacHovered(false)}
          className="relative mx-auto rounded-t-[16px] sm:rounded-t-[20px] border-[8px] sm:border-[12px] border-[#1C1F26] bg-[#1C1F26] shadow-[0_20px_50px_rgba(15,23,42,0.18)] overflow-hidden group cursor-pointer"
          title="Click or hover to pause slideshow"
        >
          {/* Top Bezel with Camera */}
          <div className="h-3.5 sm:h-4 bg-[#1C1F26] flex items-center justify-between px-3">
            <span className="text-[9px] font-semibold tracking-wider text-slate-400 uppercase hidden sm:inline">
              {currentMac.title}
            </span>
            <div className="w-1.5 h-1.5 rounded-full bg-slate-800 border border-slate-700/80 mx-auto sm:mx-0" />
            <span className="text-[9px] font-medium text-slate-500 hidden sm:inline">
              {macIndex + 1}/{MAC_SLIDES.length}
            </span>
          </div>

          {/* Screen Content: Animated Screenshot Slideshow */}
          <div className="relative w-full bg-white overflow-hidden aspect-[1024/485]">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.div
                key={macIndex}
                initial={{ opacity: prefersReducedMotion ? 1 : 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: prefersReducedMotion ? 1 : 0 }}
                transition={{ duration: prefersReducedMotion ? 0 : 0.55, ease: "easeInOut" }}
                className="absolute inset-0 w-full h-full flex items-center justify-center bg-white"
              >
                <img
                  src={currentMac.src}
                  alt={currentMac.label}
                  loading={macIndex === 0 ? "eager" : "lazy"}
                  className="w-full h-full object-contain block select-none pointer-events-none"
                />
              </motion.div>
            </AnimatePresence>

            {/* Subtle MacBook Slide Indicators */}
            <div className="absolute bottom-2.5 left-1/2 -translate-x-1/2 z-10 flex items-center gap-1 px-2.5 py-1 rounded-full bg-slate-950/70 backdrop-blur-sm border border-white/10 shadow-sm">
              {MAC_SLIDES.map((slide, idx) => (
                <button
                  key={slide.src}
                  onClick={(e) => {
                    e.stopPropagation();
                    setMacIndex(idx);
                  }}
                  className={`h-1 rounded-full transition-all duration-300 ${
                    idx === macIndex ? "w-4 bg-[#5B4DFF]" : "w-1.5 bg-white/40 hover:bg-white/70"
                  }`}
                  aria-label={`Go to slide ${idx + 1}: ${slide.title}`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* MacBook Bottom Base / Lip */}
        <div className="relative mx-auto w-[102%] -mt-[1px] h-2.5 sm:h-3.5 bg-gradient-to-b from-[#C8CED8] via-[#B4BAC6] to-[#989FAE] rounded-b-xl shadow-md border-t border-slate-400/40 flex items-start justify-center">
          <div className="w-16 sm:w-24 h-1 sm:h-1.5 bg-[#7B818F] rounded-b-md mx-auto" />
        </div>

        {/* Overlapping Android Smartphone Frame */}
        <div
          onMouseEnter={() => setIsPhoneHovered(true)}
          onMouseLeave={() => setIsPhoneHovered(false)}
          className="absolute -bottom-5 right-0 sm:-bottom-7 sm:-right-3 w-[125px] sm:w-[170px] lg:w-[195px] z-20 cursor-pointer"
          title="Click or hover to pause mobile slideshow"
        >
          <div className="rounded-[22px] sm:rounded-[30px] border-[4px] sm:border-[6px] border-slate-900 bg-slate-900 shadow-[0_20px_50px_rgba(0,0,0,0.38)] overflow-hidden relative">
            {/* Phone Notch */}
            <div className="bg-slate-900 pt-1 pb-0.5 flex justify-center items-center">
              <div className="w-8 sm:w-11 h-1.5 rounded-full bg-slate-800 flex items-center justify-center gap-1">
                <div className="w-1 h-1 rounded-full bg-slate-700" />
                <div className="w-4 h-0.5 rounded-full bg-slate-700" />
              </div>
            </div>

            {/* Phone Screen: Animated Mobile Slideshow */}
            <div className="relative w-full bg-slate-950 overflow-hidden aspect-[9/20]">
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.div
                  key={phoneIndex}
                  initial={{ opacity: prefersReducedMotion ? 1 : 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: prefersReducedMotion ? 1 : 0 }}
                  transition={{ duration: prefersReducedMotion ? 0 : 0.5, ease: "easeInOut" }}
                  className="absolute inset-0 w-full h-full flex items-center justify-center bg-slate-950"
                >
                  <img
                    src={currentPhone.src}
                    alt={currentPhone.label}
                    loading={phoneIndex === 0 ? "eager" : "lazy"}
                    className="w-full h-full object-contain block select-none pointer-events-none"
                  />
                </motion.div>
              </AnimatePresence>

              {/* Subtle Mobile Slide Indicators */}
              <div className="absolute bottom-2.5 left-1/2 -translate-x-1/2 z-10 flex items-center gap-1 px-1.5 py-0.5 rounded-full bg-slate-950/70 backdrop-blur-sm border border-white/10 shadow-sm">
                {ANDROID_SLIDES.map((slide, idx) => (
                  <button
                    key={slide.src}
                    onClick={(e) => {
                      e.stopPropagation();
                      setPhoneIndex(idx);
                    }}
                    className={`h-0.5 sm:h-1 rounded-full transition-all duration-300 ${
                      idx === phoneIndex ? "w-3 bg-[#5B4DFF]" : "w-1 bg-white/40 hover:bg-white/70"
                    }`}
                    aria-label={`Go to mobile slide ${idx + 1}: ${slide.title}`}
                  />
                ))}
              </div>
            </div>

            {/* Bottom Navigation Pill */}
            <div className="h-2 sm:h-2.5 bg-slate-900 flex justify-center items-center">
              <div className="w-10 sm:w-14 h-0.5 rounded-full bg-slate-700" />
            </div>
          </div>
        </div>
      </div>

      {/* Intended Device Message */}
      <p className="text-center text-xs sm:text-[13px] font-semibold text-slate-500 mt-7 sm:mt-8 flex items-center justify-center gap-2">
        <span className="inline-block w-2 h-2 rounded-full bg-[#5B4DFF]" aria-hidden="true" />
        Prepare, practise and track your progress &ndash; across devices.
      </p>
    </div>
  );
}
