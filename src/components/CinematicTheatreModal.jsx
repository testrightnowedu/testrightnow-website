import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

function StoryIframeWindow({ story, onClose }) {
  // Lock body scroll while open; restoring original overflow keeps exact scroll position
  useEffect(() => {
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = originalOverflow;
    };
  }, []);

  // Listen for Escape key and postMessage close events from the story iframe
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      }
    };

    const handleMessage = (event) => {
      if (event?.data?.type === "TESTRIGHTNOW_CLOSE_STORY") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("message", handleMessage);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("message", handleMessage);
    };
  }, [onClose]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="fixed inset-0 z-[400] flex items-center justify-center p-0 sm:p-6 lg:p-10 bg-black/95 sm:bg-black/80 backdrop-blur-md"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={story.title}
    >
      {/* Cinematic Theatre Window — Full-screen immersive on mobile, 16:9 floating theatre on desktop */}
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 12 }}
        transition={{ duration: 0.22, ease: "easeOut" }}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full h-full h-[100dvh] sm:h-auto sm:w-[90vw] sm:max-w-[1200px] sm:aspect-video sm:rounded-3xl rounded-none overflow-hidden bg-[#05070e] sm:border sm:border-white/15 border-0 shadow-[0_25px_90px_rgba(0,0,0,0.85)]"
      >
        {/* Prominent Floating Close Button (Safe-area aware with 44px touch target on mobile) */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-[max(12px,env(safe-area-inset-top,12px))] right-[max(12px,env(safe-area-inset-right,12px))] sm:top-4 sm:right-4 z-30 w-11 h-11 sm:w-9 sm:h-9 rounded-full bg-black/75 hover:bg-black/90 text-white/95 hover:text-white border border-white/25 backdrop-blur-md flex items-center justify-center transition-all cursor-pointer shadow-xl active:scale-95 touch-manipulation"
          aria-label="Close animated story"
        >
          <X size={20} className="sm:w-[17px] sm:h-[17px]" />
        </button>

        {/* Isolated Original HTML Story (lazy-loaded on open, destroyed on close) */}
        <iframe
          key={story.id}
          src={story.htmlUrl}
          title={story.title}
          className="w-full h-full border-0 block"
          allow="autoplay"
        />
      </motion.div>
    </motion.div>
  );
}

export default function CinematicTheatreModal({ isOpen, story, onClose }) {
  return (
    <AnimatePresence>
      {isOpen && story && (
        <StoryIframeWindow story={story} onClose={onClose} />
      )}
    </AnimatePresence>
  );
}
