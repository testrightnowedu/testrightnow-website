import { motion } from "framer-motion";
import { ArrowRight, Play, Film, Compass } from "lucide-react";
import { FIVE_STORIES } from "../data/catStoryData";

function StoryCard({ story, onOpenStory }) {
  const handleOpen = () => {
    if (onOpenStory) {
      onOpenStory(story);
    }
  };

  return (
    <div
      className={`relative rounded-2xl sm:rounded-3xl bg-gradient-to-br from-[#0B0F1E] via-[#0E1327] to-[#161B35] border p-5 sm:p-8 lg:p-14 overflow-hidden shadow-xl shadow-slate-900/10 ${
        story.isSolution ? "border-emerald-400/30 ring-1 ring-emerald-400/20" : "border-purple-500/20"
      }`}
    >
      {/* Subtle Ambient Glows */}
      <div
        className={`absolute -top-24 -right-24 w-96 h-96 rounded-full blur-3xl pointer-events-none ${
          story.isSolution ? "bg-emerald-500/15" : "bg-purple-600/15"
        }`}
      />
      <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-indigo-600/15 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 grid lg:grid-cols-[1.2fr_0.9fr] gap-6 sm:gap-10 lg:gap-12 items-center">
        {/* Left Content */}
        <div className="text-center lg:text-left min-w-0">
          <div
            className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border text-xs font-bold tracking-wider uppercase mb-4 sm:mb-5 ${
              story.isSolution
                ? "bg-emerald-950/80 border-emerald-400/40 text-emerald-300"
                : "bg-purple-950/80 border-purple-500/30 text-purple-300"
            }`}
          >
            {story.isSolution ? (
              <Compass size={13} className="text-emerald-400 shrink-0" />
            ) : (
              <Film size={13} className="text-purple-400 shrink-0" />
            )}
            <span>{story.badge}</span>
          </div>

          <h2 className="text-xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight leading-snug sm:leading-tight">
            {story.title}
          </h2>

          <p className="mt-3 sm:mt-4 text-slate-300 text-[13.5px] sm:text-base leading-relaxed max-w-xl mx-auto lg:mx-0">
            {story.description}
          </p>

          <div className="mt-8 flex justify-center lg:justify-start">
            <button
              type="button"
              onClick={handleOpen}
              className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-gradient-to-r from-[#6954FF] to-[#8B75FF] hover:from-[#5B47FF] hover:to-[#7E65FF] text-white text-[14px] font-bold shadow-lg shadow-purple-600/30 transition-all hover:scale-[1.02] flex items-center justify-center gap-2.5 group cursor-pointer"
            >
              <Play size={15} fill="currentColor" />
              <span>{story.ctaLabel}</span>
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>

        {/* Right Preview Card */}
        <div
          className="relative group cursor-pointer w-full"
          onClick={handleOpen}
          role="button"
          tabIndex={0}
          aria-label={`Watch ${story.title}`}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              handleOpen();
            }
          }}
        >
          <motion.div
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.2 }}
            className="relative rounded-2xl overflow-hidden border border-white/15 bg-black/60 shadow-2xl aspect-[16/10] sm:aspect-[16/9]"
          >
            {/* Original Story Scene 1 Visual Preview */}
            <img
              src={story.previewImage}
              alt={story.title}
              loading="lazy"
              className="w-full h-full object-cover story-preview-zoom"
            />

            {/* Dark Vignette Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-transparent pointer-events-none" />

            {/* Center Play Button Overlay */}
            <div className="absolute inset-0 flex items-center justify-center z-10">
              <div className="w-14 h-14 rounded-full bg-purple-600/90 text-white flex items-center justify-center shadow-lg shadow-purple-600/50 backdrop-blur-md border border-white/20 group-hover:scale-110 group-hover:bg-purple-500 transition-all">
                <Play size={22} fill="currentColor" className="ml-0.5" />
              </div>
            </div>

            {/* Bottom Caption Preview */}
            <div className="absolute bottom-4 left-4 right-4 text-left z-10">
              <div className="text-[11px] font-semibold text-[#c7b8ff] tracking-wider uppercase mb-1">
                {story.previewTitle}
              </div>
              <div className="text-xs sm:text-sm font-medium text-white line-clamp-1">
                &quot;{story.previewLine}&quot;
              </div>
            </div>

            {/* Bottom Teaser Progress Bar */}
            <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/20 z-10">
              <div
                className={`h-full w-1/4 bg-gradient-to-r ${
                  story.isSolution ? "from-emerald-400 to-[#c8b5ff]" : "from-[#7651db] to-[#c8b5ff]"
                }`}
              />
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

export default function StoryTeaserSection({ onOpenStory }) {
  const problemStories = FIVE_STORIES.filter((s) => !s.isSolution);
  const solutionStory = FIVE_STORIES.find((s) => s.isSolution);

  return (
    <section
      id="cat-stories"
      className="py-12 lg:py-16 px-4 sm:px-6 lg:px-12 bg-[#F8FAFC]"
    >
      <div className="max-w-[1240px] mx-auto space-y-8 lg:space-y-10">
        {problemStories.map((story) => (
          <StoryCard key={story.id} story={story} onOpenStory={onOpenStory} />
        ))}

        {solutionStory && (
          <div className="pt-4 lg:pt-6 space-y-6">
            <div className="text-center max-w-2xl mx-auto px-2">
              <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                The problem is not a lack of resources.{" "}
                <span className="text-[#5B4DFF]">It is a lack of direction.</span>
              </h3>
              <p className="mt-2.5 text-sm sm:text-base text-slate-600">
                TESTRIGHTNOW provides the guided preparation system that helps CAT aspirants prepare with clarity, consistency and purpose.
              </p>
            </div>

            <StoryCard story={solutionStory} onOpenStory={onOpenStory} />
          </div>
        )}
      </div>

      <style>{`
        @keyframes storyPreviewSlowZoom {
          0% { transform: scale(1.0); }
          50% { transform: scale(1.05); }
          100% { transform: scale(1.0); }
        }
        .story-preview-zoom {
          animation: storyPreviewSlowZoom 14s ease-in-out infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .story-preview-zoom {
            animation: none;
          }
        }
      `}</style>
    </section>
  );
}
