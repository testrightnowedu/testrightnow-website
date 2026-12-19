import { useState, useEffect, useRef, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, ArrowRight, Play, Pause, Compass, CheckCircle2, RotateCcw, Sparkles } from "lucide-react";
import { CAT_STORY_SCENES, STORY_DURATION } from "../data/catStoryData";
import { STUDENT_APP_URL } from "../constants";
import CharacterFilmScene from "./story/CharacterFilmScene";

export default function CatAspirantStoryPage({ onStartFree }) {
  const navigate = useNavigate();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [progress, setProgress] = useState(0);
  const requestRef = useRef(null);
  const lastTimeRef = useRef(null);
  const elapsedRef = useRef(0);
  const pausedRef = useRef(false);
  const indexRef = useRef(0);

  // Keep refs in sync for requestAnimationFrame loop
  useEffect(() => {
    pausedRef.current = paused;
  }, [paused]);

  useEffect(() => {
    indexRef.current = index;
  }, [index]);

  // Set document title
  useEffect(() => {
    const prevTitle = document.title;
    document.title = "The Problem Isn't a Lack of Resources. It's a Lack of Direction — TESTRIGHTNOW";
    window.scrollTo({ top: 0, behavior: "instant" });
    return () => {
      document.title = prevTitle;
    };
  }, []);

  const showScene = useCallback((n) => {
    const nextIdx = (n + CAT_STORY_SCENES.length) % CAT_STORY_SCENES.length;
    setIndex(nextIdx);
    indexRef.current = nextIdx;
    elapsedRef.current = 0;
    setProgress(0);
  }, []);

  const handleNext = useCallback(() => {
    showScene(indexRef.current + 1);
  }, [showScene]);

  const handlePrev = useCallback(() => {
    showScene(indexRef.current - 1);
  }, [showScene]);

  const handleTogglePause = useCallback(() => {
    setPaused((prev) => {
      const next = !prev;
      lastTimeRef.current = performance.now();
      return next;
    });
  }, []);

  // Animation frame loop for progress bar and automatic transitions
  useEffect(() => {
    lastTimeRef.current = performance.now();

    const tick = (now) => {
      if (!lastTimeRef.current) lastTimeRef.current = now;
      const dt = now - lastTimeRef.current;
      lastTimeRef.current = now;

      if (!pausedRef.current) {
        elapsedRef.current += dt;
        const currentProgress = Math.min(100, (elapsedRef.current / STORY_DURATION) * 100);
        setProgress(currentProgress);

        if (elapsedRef.current >= STORY_DURATION) {
          showScene(indexRef.current + 1);
        }
      }

      requestRef.current = requestAnimationFrame(tick);
    };

    requestRef.current = requestAnimationFrame(tick);

    return () => {
      if (requestRef.current) {
        cancelAnimationFrame(requestRef.current);
      }
    };
  }, [showScene]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "ArrowRight") {
        e.preventDefault();
        handleNext();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        handlePrev();
      } else if (e.key === " ") {
        e.preventDefault();
        handleTogglePause();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleNext, handlePrev, handleTogglePause]);

  const handleCta = () => {
    if (onStartFree) {
      onStartFree("Story Cinematic Page");
    } else {
      window.location.href = STUDENT_APP_URL;
    }
  };

  return (
    <div className="bg-[#070912] text-[#f7f6fb] min-h-screen selection:bg-purple-600 selection:text-white font-['Inter',ui-sans-serif,system-ui,-apple-system,'Segoe_UI',sans-serif]">
      {/* Top Breadcrumb & Minimal Navigation */}
      <div className="border-b border-white/10 bg-[#070912]/80 backdrop-blur-md sticky top-0 z-40">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-12 h-14 flex items-center justify-between">
          <button
            onClick={() => {
              navigate("/");
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-slate-300 hover:text-white transition-colors"
          >
            <ArrowLeft size={16} />
            <span>Back to Home</span>
          </button>

          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-950/60 border border-purple-500/30 text-[11px] font-semibold text-[#c7b8ff] tracking-wider uppercase">
            <span>The CAT Aspirant Story</span>
          </div>

          <button
            onClick={handleCta}
            className="text-xs sm:text-sm font-semibold text-purple-300 hover:text-white transition-colors"
          >
            Start Free <span aria-hidden="true">→</span>
          </button>
        </div>
      </div>

      {/* ══════════════════════════════════════════════
          CINEMATIC STAGE — EXACT FAITHFUL REPRODUCTION
         ══════════════════════════════════════════════ */}
      <div className="cinematic-wrapper relative w-full h-[78vh] sm:h-[84vh] lg:h-[88vh] bg-[#070912] overflow-hidden select-none">
        <div className="stage" id="stage">
          {/* Topmark */}
          <div className="topmark">A CAT aspirant&apos;s journey</div>

          {/* Scene Counter */}
          <div className="counter" id="counter" aria-live="polite">
            {String(index + 1).padStart(2, "0")} / {String(CAT_STORY_SCENES.length).padStart(2, "0")}
          </div>

          {/* Frames */}
          <div id="frames" className="frames-container">
            {CAT_STORY_SCENES.map((scene, i) => {
              const isActive = i === index;
              return (
                <section
                  key={scene.title}
                  className={`frame ${isActive ? "active" : ""}`}
                  aria-hidden={!isActive}
                >
                  {/* Character-Led Animated Scene Component */}
                  <div className="w-full h-full">
                    <CharacterFilmScene
                      sceneIndex={i}
                      isPaused={paused}
                      className="w-full h-full"
                    />
                  </div>
                  <div className="shade" />
                  <div className="content">
                    <div className="kicker">
                      The preparation journey · {String(i + 1).padStart(2, "0")}
                    </div>
                    <h1>{scene.title}</h1>
                    <div className="line">{scene.line}</div>
                    <div className="sub">{scene.sub}</div>
                  </div>
                </section>
              );
            })}
          </div>

          {/* Vignette Overlay */}
          <div className="vignette" />

          {/* Scene Dots */}
          <div className="dots" id="dots" role="tablist" aria-label="Story scenes">
            {CAT_STORY_SCENES.map((s, i) => (
              <button
                key={s.title}
                role="tab"
                aria-selected={i === index}
                aria-label={`Jump to scene ${i + 1}: ${s.title}`}
                onClick={() => showScene(i)}
                className={`dot ${i === index ? "active" : ""}`}
              />
            ))}
          </div>

          {/* Controls */}
          <div className="controls">
            <button
              id="pause"
              onClick={handleTogglePause}
              className="control-btn inline-flex items-center gap-1.5"
              aria-label={paused ? "Play animation" : "Pause animation"}
            >
              {paused ? <Play size={12} fill="currentColor" /> : <Pause size={12} fill="currentColor" />}
              <span>{paused ? "Play" : "Pause"}</span>
            </button>
            <button
              id="next"
              onClick={handleNext}
              className="control-btn inline-flex items-center gap-1"
              aria-label="Next scene"
            >
              <span>Next scene</span>
              <span aria-hidden="true">↗</span>
            </button>
          </div>

          {/* Progress Bar */}
          <div className="progress" role="progressbar" aria-valuenow={Math.round(progress)} aria-valuemin={0} aria-valuemax={100}>
            <div className="bar" style={{ width: `${progress}%` }} />
          </div>
        </div>
      </div>

      {/* Keyboard Shortcuts Hint */}
      <div className="bg-[#0b0e1b] py-3 border-y border-white/5 text-center text-[12px] text-slate-400">
        <span className="hidden sm:inline">Tip: Use </span>
        <kbd className="px-1.5 py-0.5 bg-white/10 rounded text-[11px] font-mono text-slate-200">Space</kbd>
        <span> to {paused ? "resume" : "pause"}</span>
        <span className="mx-2 text-slate-600">·</span>
        <kbd className="px-1.5 py-0.5 bg-white/10 rounded text-[11px] font-mono text-slate-200">←</kbd>
        <span className="mx-1">and</span>
        <kbd className="px-1.5 py-0.5 bg-white/10 rounded text-[11px] font-mono text-slate-200">→</kbd>
        <span> to switch scenes</span>
      </div>

      {/* ══════════════════════════════════════════════
          POST-FILM CLOSING SECTION — THE SOLUTION
         ══════════════════════════════════════════════ */}
      <section className="py-20 lg:py-28 px-4 sm:px-6 lg:px-12 bg-gradient-to-b from-[#070912] via-[#0D1122] to-[#070912]">
        <div className="max-w-[1080px] mx-auto">
          {/* Main Transition Heading */}
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-950/70 border border-purple-500/40 text-xs font-bold text-[#c7b8ff] uppercase tracking-wider mb-5">
              <Sparkles size={13} className="text-purple-400" />
              <span>Beyond Random Resources</span>
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-[1.12]">
              You don&apos;t need more resources.{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#b794f4] via-[#9b7aff] to-[#d6bcfa]">
                You need a better way to prepare.
              </span>
            </h2>
            <p className="mt-6 text-base sm:text-lg text-slate-300 leading-relaxed font-normal">
              A clear plan. Small daily steps. Regular self-checks. Meaningful reviews. Consistent improvement.
            </p>
          </div>

          {/* Contrast Cards: Confusion vs Guided Path */}
          <div className="grid md:grid-cols-2 gap-6 lg:gap-8 mb-16">
            {/* The Resource Trap */}
            <div className="rounded-2xl border border-rose-500/20 bg-rose-950/10 p-7 sm:p-8 backdrop-blur-sm">
              <div className="w-10 h-10 rounded-xl bg-rose-900/30 text-rose-400 flex items-center justify-center mb-5 border border-rose-500/30">
                <RotateCcw size={20} />
              </div>
              <h3 className="text-xl font-bold text-rose-200 mb-3">The Resource Trap</h3>
              <p className="text-sm text-slate-300 mb-5 leading-relaxed">
                Collecting YouTube playlists, Telegram PDFs, and mega-drives creates the illusion of preparation, but leaves you with constant decision fatigue:
              </p>
              <ul className="space-y-3 text-sm text-slate-400">
                <li className="flex items-start gap-2.5">
                  <span className="text-rose-400 mt-0.5">✕</span>
                  <span>Hours spent choosing what to study instead of actually learning</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-rose-400 mt-0.5">✕</span>
                  <span>Long &quot;Watch Later&quot; backlogs that trigger guilt and anxiety</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-rose-400 mt-0.5">✕</span>
                  <span>Sporadic bursts of study followed by weeks of inactivity</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-rose-400 mt-0.5">✕</span>
                  <span>Practicing questions without knowing if your weak areas are improving</span>
                </li>
              </ul>
            </div>

            {/* The TESTRIGHTNOW Direction */}
            <div className="rounded-2xl border border-purple-500/30 bg-purple-950/20 p-7 sm:p-8 backdrop-blur-sm relative overflow-hidden">
              <div className="absolute top-0 right-0 w-48 h-48 bg-purple-600/10 rounded-full blur-3xl pointer-events-none" />
              <div className="w-10 h-10 rounded-xl bg-purple-900/40 text-purple-300 flex items-center justify-center mb-5 border border-purple-500/40">
                <Compass size={20} />
              </div>
              <h3 className="text-xl font-bold text-purple-100 mb-3">The Guided Preparation Path</h3>
              <p className="text-sm text-slate-200 mb-5 leading-relaxed">
                One structured system that gives you daily clarity, manageable milestones, and built-in active reviews:
              </p>
              <ul className="space-y-3 text-sm text-slate-300">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 size={16} className="text-purple-400 mt-0.5 shrink-0" />
                  <span>Wake up to a planned 60-70 minute daily session ready to execute</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 size={16} className="text-purple-400 mt-0.5 shrink-0" />
                  <span>Bite-sized concept refreshers followed immediately by targeted practice</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 size={16} className="text-purple-400 mt-0.5 shrink-0" />
                  <span>Automatic spaced reviews that bring back past mistakes before you forget</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 size={16} className="text-purple-400 mt-0.5 shrink-0" />
                  <span>Clear milestone progress indicators that show real, cumulative mastery</span>
                </li>
              </ul>
            </div>
          </div>

          {/* High-Impact CTA Box */}
          <div className="rounded-3xl border border-purple-500/40 bg-gradient-to-b from-[#13172E] to-[#0A0D1B] p-8 sm:p-12 text-center relative overflow-hidden shadow-2xl">
            <div className="max-w-2xl mx-auto relative z-10">
              <h3 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight leading-snug">
                Ready to replace scattered effort with steady progress?
              </h3>
              <p className="mt-4 text-sm sm:text-base text-slate-300 max-w-xl mx-auto leading-relaxed">
                Explore TESTRIGHTNOW without paying anything. Start Milestone 1 today and experience what guided preparation feels like.
              </p>

              <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
                <button
                  onClick={handleCta}
                  className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-[#6954FF] to-[#8B75FF] hover:from-[#5B47FF] hover:to-[#7E65FF] text-white text-[15px] font-bold shadow-lg shadow-purple-600/30 transition-all hover:scale-[1.02] flex items-center justify-center gap-2 group"
                >
                  <span>Discover a Smarter Way to Prepare</span>
                  <ArrowRight size={17} className="group-hover:translate-x-1 transition-transform" />
                </button>

                <button
                  onClick={() => {
                    navigate("/how-it-works");
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                  className="w-full sm:w-auto px-6 py-4 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-slate-200 text-[14px] font-semibold transition-colors"
                >
                  Explore the Learning Journey
                </button>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs text-slate-400">
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 size={13} className="text-emerald-400" />
                  Free CAT Explorer access
                </span>
                <span className="text-slate-600">•</span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 size={13} className="text-emerald-400" />
                  No credit card required
                </span>
                <span className="text-slate-600">•</span>
                <span>Designed by IIM alumni</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════
          CINEMATIC STYLES — SOURCE OF TRUTH FROM HTML
         ══════════════════════════════════════════════ */}
      <style>{`
        :root {
          --purple: #9b7aff;
          --ink: #070912;
          --white: #f7f6fb;
        }
        .stage {
          position: relative;
          width: 100%;
          height: 100%;
          isolation: isolate;
          background: #070912;
        }
        .frames-container {
          position: absolute;
          inset: 0;
        }
        .frame {
          position: absolute;
          inset: 0;
          opacity: 0;
          transform: scale(1.055);
          transition: opacity 1.1s ease, transform 7s ease;
          overflow: hidden;
          pointer-events: none;
        }
        .frame.active {
          opacity: 1;
          transform: scale(1);
          pointer-events: auto;
        }
        .frame img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center;
          filter: saturate(.88) brightness(.78);
          animation: slowpush 8s ease both;
        }
        @keyframes slowpush {
          from {
            transform: scale(1.08);
          }
          to {
            transform: scale(1.0);
          }
        }
        .shade {
          position: absolute;
          inset: 0;
          background: linear-gradient(90deg, rgba(4,6,13,.82) 0%, rgba(4,6,13,.48) 40%, rgba(4,6,13,.05) 78%),
                      linear-gradient(0deg, rgba(4,6,13,.6), transparent 48%);
        }
        .content {
          position: absolute;
          left: clamp(24px, 7vw, 110px);
          bottom: clamp(78px, 13vh, 130px);
          max-width: min(660px, 82vw);
          z-index: 3;
        }
        .kicker {
          font-size: 11px;
          letter-spacing: .28em;
          text-transform: uppercase;
          color: #c7b8ff;
          margin-bottom: 18px;
          opacity: .9;
        }
        .content h1 {
          font-size: clamp(32px, 5.4vw, 76px);
          line-height: .99;
          letter-spacing: -.045em;
          font-weight: 650;
          margin: 0 0 18px;
          text-wrap: balance;
          text-shadow: 0 3px 28px #0008;
          color: #f7f6fb;
        }
        .line {
          font-size: clamp(16px, 2vw, 24px);
          line-height: 1.42;
          color: #f2effa;
          max-width: 620px;
          text-shadow: 0 2px 18px #000;
        }
        .sub {
          font-size: clamp(12px, 1.15vw, 15px);
          line-height: 1.6;
          color: #d1ccdc;
          margin-top: 14px;
          max-width: 540px;
        }
        .topmark {
          position: absolute;
          z-index: 5;
          top: 28px;
          left: clamp(24px, 4vw, 58px);
          font-size: 11px;
          letter-spacing: .24em;
          text-transform: uppercase;
          color: #eee9ffb8;
        }
        .counter {
          position: absolute;
          right: clamp(24px, 4vw, 58px);
          top: 27px;
          z-index: 5;
          font-size: 12px;
          letter-spacing: .15em;
          color: #ffffffa8;
          font-variant-numeric: tabular-nums;
        }
        .progress {
          position: absolute;
          z-index: 6;
          left: 0;
          right: 0;
          bottom: 0;
          height: 3px;
          background: #ffffff20;
        }
        .bar {
          height: 100%;
          width: 0;
          background: linear-gradient(90deg, #7651db, #c8b5ff);
          box-shadow: 0 0 16px #a58aff;
          transition: width .1s linear;
        }
        .controls {
          position: absolute;
          z-index: 8;
          right: clamp(22px, 4vw, 58px);
          bottom: clamp(25px, 5vh, 44px);
          display: flex;
          gap: 10px;
          align-items: center;
        }
        .control-btn {
          border: 1px solid #ffffff55;
          background: #090b16a8;
          color: #fff;
          border-radius: 999px;
          padding: 10px 15px;
          font-size: 12px;
          letter-spacing: .04em;
          backdrop-filter: blur(12px);
          cursor: pointer;
          transition: background 0.2s;
        }
        .control-btn:hover {
          background: #ffffff22;
        }
        .dots {
          position: absolute;
          z-index: 7;
          left: clamp(24px, 7vw, 110px);
          bottom: 36px;
          display: flex;
          gap: 7px;
        }
        .dot {
          width: 5px;
          height: 5px;
          border-radius: 8px;
          background: #ffffff55;
          border: none;
          padding: 0;
          cursor: pointer;
          transition: all .3s;
        }
        .dot.active {
          width: 24px;
          background: #c5b4ff;
        }
        .vignette {
          position: absolute;
          inset: 0;
          z-index: 2;
          pointer-events: none;
          box-shadow: inset 0 0 180px #0008;
        }
        @media(max-width: 700px) {
          .frame img {
            object-position: center;
          }
          .shade {
            background: linear-gradient(0deg, rgba(3,5,12,.9) 0%, rgba(3,5,12,.54) 48%, rgba(3,5,12,.08) 100%);
          }
          .content {
            left: 24px;
            right: 24px;
            bottom: 105px;
            max-width: none;
          }
          .content h1 {
            font-size: clamp(34px, 10vw, 54px);
          }
          .line {
            font-size: 17px;
          }
          .sub {
            font-size: 12px;
          }
          .dots {
            bottom: 39px;
          }
          .controls {
            bottom: 24px;
          }
        }
        @media(prefers-reduced-motion: reduce) {
          .frame, .frame img {
            transition: none;
            animation: none;
          }
        }
      `}</style>
    </div>
  );
}
