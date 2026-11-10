import { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";

const SCENARIOS = [
  {
    id: "auto-commute",
    label: "Working Professional",
    headline: "A little progress, even on the way home.",
    description:
      "Revising CAT formula cards and vocabulary on your smartphone while heading home in an autorickshaw after a long office day.",
    image:
      "https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Professional revising study material on mobile smartphone during evening commute",
    tag: "Travel Study",
  },
  {
    id: "college-afternoon",
    label: "College Student",
    headline: "College by day. CAT preparation on your schedule.",
    description:
      "Fitting a focused 45-minute quantitative practice session in the campus library right after afternoon lectures.",
    image:
      "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "College students studying after classes in campus study space",
    tag: "Campus Flexibility",
  },
  {
    id: "evening-home",
    label: "Working Professional",
    headline: "Your career doesn't have to pause for CAT.",
    description:
      "A calm 60–90 minute evening study block at your desk at home, knowing exactly which session to complete without planning fatigue.",
    image:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Professional studying at home desk with laptop and warm evening light",
    tag: "Evening Focus",
  },
  {
    id: "metro-commute",
    label: "Daily Commuter",
    headline: "Make your travel time count.",
    description:
      "Turning 40 minutes of metro travel into consistent reading comprehension analysis and error-log review on your phone.",
    image:
      "https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Young commuter revising reading concepts on smartphone inside transit train",
    tag: "Transit Routine",
  },
  {
    id: "self-study-desk",
    label: "Self-Study Aspirant",
    headline: "Less resource hunting. More focused preparation.",
    description:
      "Organizing your entire study day between deep practice on your laptop and quick checkpoint quizzes on your phone.",
    image:
      "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Student at organized desk with laptop, notes, and smartphone studying systematically",
    tag: "Structured Self-Study",
  },
];

export default function LifestyleCarousel() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isPaused, setIsPaused] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(() => {
    if (typeof window !== "undefined" && window.matchMedia) {
      return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    }
    return false;
  });
  const touchStartX = useRef(null);
  const touchEndX = useRef(null);
  const slideCount = SCENARIOS.length;

  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const handler = (e) => setPrefersReducedMotion(e.matches);
    mediaQuery.addEventListener("change", handler);
    return () => mediaQuery.removeEventListener("change", handler);
  }, []);

  const paginate = useCallback(
    (newDirection) => {
      setDirection(newDirection);
      setCurrent((prev) => (prev + newDirection + slideCount) % slideCount);
    },
    [slideCount]
  );

  const goToSlide = (index) => {
    setDirection(index > current ? 1 : -1);
    setCurrent(index);
  };

  // Auto-transition timer (5.5s)
  useEffect(() => {
    if (isPaused || prefersReducedMotion) return;
    const interval = setInterval(() => {
      paginate(1);
    }, 5500);
    return () => clearInterval(interval);
  }, [isPaused, prefersReducedMotion, paginate]);

  // Touch handlers for mobile swipe
  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchMove = (e) => {
    touchEndX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (!touchStartX.current || !touchEndX.current) return;
    const deltaX = touchStartX.current - touchEndX.current;
    if (deltaX > 45) {
      paginate(1); // Swipe left -> next
    } else if (deltaX < -45) {
      paginate(-1); // Swipe right -> prev
    }
    touchStartX.current = null;
    touchEndX.current = null;
  };

  const activeScenario = SCENARIOS[current];

  return (
    <div
      className="relative w-full max-w-[1180px] mx-auto rounded-[28px] sm:rounded-[32px] overflow-hidden bg-slate-900 border border-slate-800 shadow-xl"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      role="region"
      aria-roledescription="carousel"
      aria-label="Student lifestyle scenarios"
    >
      <div className="relative min-h-[420px] sm:min-h-[460px] lg:min-h-[420px] flex items-center overflow-hidden">
        <AnimatePresence initial={false} custom={direction} mode="wait">
          <motion.div
            key={activeScenario.id}
            custom={direction}
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, x: direction * 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, x: direction * -50 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0 grid lg:grid-cols-[1.1fr_0.9fr] items-stretch"
          >
            {/* Left: Background Image with Gradient Overlay */}
            <div className="relative h-[220px] sm:h-[260px] lg:h-full w-full overflow-hidden">
              <img
                src={activeScenario.image}
                alt={activeScenario.imageAlt}
                className="w-full h-full object-cover object-center scale-[1.02]"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent lg:bg-gradient-to-r lg:from-transparent lg:via-slate-950/40 lg:to-slate-950" />
              <div className="absolute top-4 left-4">
                <span className="px-3 py-1 rounded-full text-[10.5px] font-black uppercase tracking-wider bg-black/60 text-white backdrop-blur-md border border-white/20">
                  {activeScenario.tag}
                </span>
              </div>
            </div>

            {/* Right: Emotional Copy Card */}
            <div className="p-6 sm:p-8 lg:p-12 flex flex-col justify-between bg-gradient-to-b from-slate-950 to-[#0A0E1A] text-white">
              <div>
                <div className="flex items-center justify-between gap-3 mb-4">
                  <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#5B4DFF]/20 text-[#A5B4FC] border border-[#5B4DFF]/30">
                    {activeScenario.label}
                  </span>
                  <span className="text-xs font-bold text-slate-400 font-mono">
                    0{current + 1} / 0{slideCount}
                  </span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight leading-tight mb-4">
                  &ldquo;{activeScenario.headline}&rdquo;
                </h3>

                <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-lg">
                  {activeScenario.description}
                </p>
              </div>

              {/* Progress Indicator and Controls */}
              <div className="pt-6 mt-6 border-t border-white/10 flex items-center justify-between gap-4">
                {/* Dots indicator */}
                <div className="flex items-center gap-2">
                  {SCENARIOS.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => goToSlide(idx)}
                      aria-label={`Go to slide ${idx + 1}`}
                      className={`h-2 rounded-full transition-all duration-300 ${
                        current === idx
                          ? "w-7 bg-[#5B4DFF]"
                          : "w-2 bg-white/20 hover:bg-white/40"
                      }`}
                    />
                  ))}
                </div>

                {/* Navigation Buttons */}
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setIsPaused((p) => !p)}
                    aria-label={isPaused ? "Resume slideshow" : "Pause slideshow"}
                    className="w-9 h-9 rounded-xl bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
                  >
                    {isPaused ? <Play size={14} /> : <Pause size={14} />}
                  </button>
                  <button
                    onClick={() => paginate(-1)}
                    aria-label="Previous slide"
                    className="w-9 h-9 rounded-xl bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
                  >
                    <ChevronLeft size={16} />
                  </button>
                  <button
                    onClick={() => paginate(1)}
                    aria-label="Next slide"
                    className="w-9 h-9 rounded-xl bg-[#5B4DFF] hover:bg-[#4F42F0] text-white flex items-center justify-center shadow-md transition-colors"
                  >
                    <ChevronRight size={16} />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
