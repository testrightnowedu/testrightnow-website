import { Compass, Clock, Shuffle, Target, Brain, BarChart3, CalendarOff, Route, Play, ArrowRight } from "lucide-react";
import { ASPIRANT_PROBLEMS } from "../../data/homepageData";
import { FIVE_STORIES } from "../../data/catStoryData";
import { trackMarketingEvent } from "../../utils/analytics";

const PROBLEM_ICONS = [
  Compass,
  Clock,
  Shuffle,
  Target,
  Brain,
  BarChart3,
  CalendarOff,
  Route,
];

export default function ProblemAndStoriesSection({ onOpenStory }) {
  const handleStoryClick = (story) => {
    trackMarketingEvent("story_opened", "Animated Stories", story.title);
    if (onOpenStory) {
      onOpenStory(story);
    }
  };

  return (
    <section className="section-padding bg-[#F7F8FC] px-4 sm:px-6 lg:px-8 border-b border-slate-200/70">
      <div className="max-w-[1240px] mx-auto">
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center">
          <span className="inline-block px-3.5 py-1.5 rounded-full bg-white border border-slate-200 text-[11.5px] font-bold uppercase tracking-wider text-[#252E4B]">
            Understand the Problem
          </span>
          <h2 className="mt-4 text-[clamp(1.75rem,3.4vw,2.65rem)] font-black text-[#252E4B] tracking-[-0.02em] leading-[1.14]">
            The Problem Isn&apos;t Always Your Effort.{" "}
            <span className="text-[#7542E8]">Sometimes, It&apos;s the Lack of Direction.</span>
          </h2>
          <p className="mt-4 text-[15.5px] sm:text-[17px] text-[#475569] leading-[1.65]">
            Most CAT aspirants work hard and gather plenty of books, videos, and PDFs. What slows preparation down isn&apos;t a lack of willingness. It&apos;s trying to manage an entire exam roadmap manually every single day.
          </p>
        </div>

        {/* 8 Aspirant Problems Grid */}
        <div className="mt-11 sm:mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {ASPIRANT_PROBLEMS.map((item, idx) => {
            const Icon = PROBLEM_ICONS[idx % PROBLEM_ICONS.length];
            return (
              <div
                key={item.title}
                className="bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-6 shadow-[0_2px_12px_rgba(37,46,75,0.03)] hover:border-[#DDD6FE] hover:shadow-[0_10px_30px_rgba(117,66,232,0.06)] transition-all"
              >
                <div className="w-10 h-10 rounded-xl bg-[#F5F3FF] text-[#7542E8] flex items-center justify-center mb-4">
                  <Icon size={19} aria-hidden="true" />
                </div>
                <h3 className="text-[15.5px] font-bold text-[#252E4B] leading-snug mb-2">
                  {item.title}
                </h3>
                <p className="text-[13.5px] text-[#475569] leading-relaxed">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Bridge Statement */}
        <div className="mt-10 sm:mt-12 rounded-2xl bg-[#252E4B] text-white px-6 py-7 sm:px-10 sm:py-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-[12px] font-bold uppercase tracking-wider text-[#C4B5FD] mb-2">
              How TESTRIGHTNOW Changes Your Study Day
            </p>
            <p className="text-[16px] sm:text-[18px] font-semibold text-white leading-relaxed">
              Instead of deciding what to watch, what to solve, and when to revise on your own, TESTRIGHTNOW brings your entire CAT 2027 journey into one clear daily system.
            </p>
          </div>
          <div className="shrink-0 text-[13px] font-semibold text-slate-300 border-l-2 border-[#7542E8] pl-4">
            Direction · Progress · Motivation
          </div>
        </div>

        {/* Interactive Animated Stories Strip (Preserves all 5 original interactive stories & personalized CTAs) */}
        {FIVE_STORIES && FIVE_STORIES.length > 0 && (
          <div id="cat-stories" className="mt-12 sm:mt-16">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
              <div>
                <h3 className="text-[19px] sm:text-[22px] font-extrabold text-[#252E4B] tracking-tight">
                  See how this plays out in real CAT preparation
                </h3>
                <p className="text-[13.5px] sm:text-[14.5px] text-[#475569] mt-1">
                  Five short interactive stories: four real aspirant realities and the guided path forward.
                </p>
              </div>
            </div>

            <div className="flex overflow-x-auto snap-x snap-mandatory gap-4 pb-3 -mx-4 px-4 sm:mx-0 sm:px-0 lg:grid lg:grid-cols-5 lg:overflow-visible lg:pb-0 no-scrollbar">
              {FIVE_STORIES.map((story) => (
                <div
                  key={story.id}
                  className={`group shrink-0 w-[82vw] max-w-[300px] lg:w-auto lg:max-w-none snap-start rounded-2xl overflow-hidden flex flex-col justify-between border transition-all ${
                    story.isSolution
                      ? "bg-[#252E4B] border-[#7542E8] text-white shadow-[0_12px_32px_rgba(117,66,232,0.18)]"
                      : "bg-white border-slate-200/90 text-[#252E4B] hover:border-[#7542E8]/50 hover:shadow-md"
                  }`}
                >
                  <div>
                    <div
                      role="button"
                      tabIndex={0}
                      onClick={() => handleStoryClick(story)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          handleStoryClick(story);
                        }
                      }}
                      aria-label={`Watch ${story.title}`}
                      className="relative aspect-[16/10] overflow-hidden bg-slate-900 cursor-pointer"
                    >
                      <img
                        src={story.previewImage}
                        alt={story.title}
                        width="480"
                        height="300"
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-11 h-11 rounded-full bg-[#7542E8]/95 text-white flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                          <Play size={17} fill="currentColor" className="ml-0.5" />
                        </div>
                      </div>
                      {story.isSolution && (
                        <span className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-emerald-500 text-white">
                          TESTRIGHTNOW
                        </span>
                      )}
                    </div>

                    <div className="p-4">
                      <h4
                        className={`text-[14.5px] font-bold leading-snug line-clamp-2 ${
                          story.isSolution ? "text-white" : "text-[#252E4B]"
                        }`}
                      >
                        {story.title}
                      </h4>
                      <p
                        className={`mt-1.5 text-[12.5px] leading-relaxed line-clamp-2 ${
                          story.isSolution ? "text-slate-300" : "text-[#64748B]"
                        }`}
                      >
                        {story.description}
                      </p>
                    </div>
                  </div>

                  <div className="px-4 pb-4 pt-1">
                    <button
                      type="button"
                      onClick={() => handleStoryClick(story)}
                      className={`w-full py-2.5 px-3 rounded-xl text-[12.5px] font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                        story.isSolution
                          ? "bg-[#7542E8] hover:bg-[#6331D8] text-white"
                          : "bg-[#F5F3FF] hover:bg-[#7542E8] text-[#7542E8] hover:text-white"
                      }`}
                    >
                      <span className="truncate">{story.ctaLabel}</span>
                      <ArrowRight size={13} className="shrink-0" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
