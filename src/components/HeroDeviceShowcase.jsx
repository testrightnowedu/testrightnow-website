import { useState, useEffect, useRef } from "react";
import mockTestScreenshot from "../assets/mock-test-screen.png";
import mobileScreenshot1 from "../assets/product/mobile-screen-1.jpg";

/**
 * HeroDeviceShowcase
 *
 * Renders a MacBook Pro frame and an overlapping Android smartphone frame.
 * Supports continuous, muted, loop video playback of genuine application recordings
 * with automatic high-fidelity static screenshot fallback, prefers-reduced-motion compliance,
 * and lazy-loading via IntersectionObserver.
 */
export default function HeroDeviceShowcase({ className = "" }) {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(() => {
    if (typeof window !== "undefined" && window.matchMedia) {
      return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    }
    return false;
  });

  const [macVideoError, setMacVideoError] = useState(false);
  const [phoneVideoError, setPhoneVideoError] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  const containerRef = useRef(null);
  const macVideoRef = useRef(null);
  const phoneVideoRef = useRef(null);

  // Respect system prefers-reduced-motion accessibility preference
  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const handler = (e) => setPrefersReducedMotion(e.matches);
    mediaQuery.addEventListener("change", handler);
    return () => mediaQuery.removeEventListener("change", handler);
  }, []);

  // Optimize performance: only play videos when within viewport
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

  // Control playback based on visibility and motion preferences
  useEffect(() => {
    if (prefersReducedMotion) {
      macVideoRef.current?.pause();
      phoneVideoRef.current?.pause();
      return;
    }

    if (isVisible) {
      if (macVideoRef.current && !macVideoError) {
        macVideoRef.current.muted = true;
        macVideoRef.current.play().catch(() => {
          // Autoplay policy or video not yet present
        });
      }
      if (phoneVideoRef.current && !phoneVideoError) {
        phoneVideoRef.current.muted = true;
        phoneVideoRef.current.play().catch(() => {
          // Autoplay policy or video not yet present
        });
      }
    } else {
      macVideoRef.current?.pause();
      phoneVideoRef.current?.pause();
    }
  }, [isVisible, prefersReducedMotion, macVideoError, phoneVideoError]);

  return (
    <div ref={containerRef} className={`relative mx-auto w-full pt-2 pb-6 sm:pb-8 ${className}`}>
      <div className="relative mx-auto max-w-[580px] lg:max-w-[620px]">
        {/* Realistic MacBook Pro Frame */}
        <div className="relative mx-auto rounded-t-[16px] sm:rounded-t-[20px] border-[8px] sm:border-[12px] border-[#1C1F26] bg-[#1C1F26] shadow-[0_20px_50px_rgba(15,23,42,0.18)] overflow-hidden">
          {/* Top Bezel with Camera */}
          <div className="h-3.5 sm:h-4 bg-[#1C1F26] flex items-center justify-center">
            <div className="w-1.5 h-1.5 rounded-full bg-slate-800 border border-slate-700/80" />
          </div>

          {/* Screen Content: Video with Poster Fallback (Preserving exact 1024/485 proportions) */}
          <div className="relative w-full bg-white overflow-hidden aspect-[1024/485]">
            {!prefersReducedMotion && !macVideoError && (
              <video
                ref={macVideoRef}
                poster={mockTestScreenshot}
                muted
                defaultMuted
                loop
                playsInline
                preload="metadata"
                onError={() => setMacVideoError(true)}
                className="w-full h-full object-contain block select-none bg-white"
                aria-label="Genuine screen recording of student answering question in TESTRIGHTNOW mock-test interface"
              >
                <source src="/videos/mock-test-demo.mp4" type="video/mp4" />
              </video>
            )}
            {(prefersReducedMotion || macVideoError) && (
              <img
                src={mockTestScreenshot}
                alt="Actual TESTRIGHTNOW mock-test interface showing Question 3 on Number System LCM & HCF Practice, timer, answer options, question navigation palette and test controls."
                loading="eager"
                className="w-full h-full object-contain block select-none bg-white"
              />
            )}
          </div>
        </div>

        {/* MacBook Bottom Base / Lip */}
        <div className="relative mx-auto w-[102%] -mt-[1px] h-2.5 sm:h-3.5 bg-gradient-to-b from-[#C8CED8] via-[#B4BAC6] to-[#989FAE] rounded-b-xl shadow-md border-t border-slate-400/40 flex items-start justify-center">
          <div className="w-16 sm:w-24 h-1 sm:h-1.5 bg-[#7B818F] rounded-b-md mx-auto" />
        </div>

        {/* Overlapping Android Smartphone Frame */}
        <div className="absolute -bottom-5 right-0 sm:-bottom-7 sm:-right-3 w-[125px] sm:w-[170px] lg:w-[195px] z-20">
          <div className="rounded-[22px] sm:rounded-[30px] border-[4px] sm:border-[6px] border-slate-900 bg-slate-900 shadow-[0_20px_50px_rgba(0,0,0,0.38)] overflow-hidden relative">
            {/* Phone Notch */}
            <div className="bg-slate-900 pt-1 pb-0.5 flex justify-center items-center">
              <div className="w-8 sm:w-11 h-1.5 rounded-full bg-slate-800 flex items-center justify-center gap-1">
                <div className="w-1 h-1 rounded-full bg-slate-700" />
                <div className="w-4 h-0.5 rounded-full bg-slate-700" />
              </div>
            </div>

            {/* Phone Screen: Video with Poster Fallback */}
            <div className="relative w-full bg-slate-950 overflow-hidden">
              {!prefersReducedMotion && !phoneVideoError && (
                <video
                  ref={phoneVideoRef}
                  poster={mobileScreenshot1}
                  muted
                  defaultMuted
                  loop
                  playsInline
                  preload="metadata"
                  onError={() => setPhoneVideoError(true)}
                  className="w-full h-auto block select-none bg-slate-950"
                  aria-label="Genuine screen recording of Guided Learning on mobile student app"
                >
                  <source src="/videos/guided-learning-mobile-demo.mp4" type="video/mp4" />
                </video>
              )}
              {(prefersReducedMotion || phoneVideoError) && (
                <img
                  src={mobileScreenshot1}
                  alt="TESTRIGHTNOW mobile Android student application showing guided learning journey."
                  loading="eager"
                  className="w-full h-auto block select-none"
                />
              )}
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

