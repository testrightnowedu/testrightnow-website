/**
 * TESTRIGHTNOW — Cinematic Story Library
 *
 * Source of truth: the five user-supplied story HTML files
 *   cat_aspirant_animated_story.html                    → "direction"
 *   cat_aspirant_motivation_story_complete.html         → "motivation"
 *   cat_aspirant_coaching_constraints_story.html        → "coaching"
 *   cat_aspirant_studying_hard_preparing_smart.html     → "smart"
 *   testrightnow_solution_story_cinematic_animation.html → "solution"
 *
 * Scene copy is reproduced verbatim. Character artwork has been extracted from the
 * HTML files into /public/stories/<id>/NN.jpg so it is lazy-loaded per scene instead
 * of being inlined (base64) into the main JavaScript bundle.
 *
 * Panels are the animated information overlays from the source files.
 */

const img = (id, n) => `/stories/${id}/${String(n).padStart(2, "0")}.jpg`;

/* ── Reusable panel definitions (motivation story "visual" types) ── */
const P = {
  distraction: {
    title: "Attention pulled in every direction",
    chips: ["📱 Notifications", "▶ Videos", "🎮 Games", "💬 Messages", "🌐 Browsing"],
    note: "The study session keeps getting interrupted.",
  },
  motivation: {
    title: "Motivation meter",
    big: "…",
    meter: { value: 24, tone: "bad" },
    note: "The intention is there. The energy to begin keeps dropping.",
  },
  overstudy: {
    title: "One-day study marathon",
    big: "6+ hours",
    note: "A huge burst of effort in one day — difficult to repeat tomorrow.",
    meter: { value: 94 },
  },
  skip: {
    title: "Study rhythm",
    big: "1 day on · 2 days off",
    bigTone: "bad",
    chart: "inconsistent",
    note: "A burst, a gap, then another restart.",
  },
  noreward: {
    title: "Achievement not recognised",
    rewards: [
      { icon: "✓", title: "Topic completed", note: "No celebration. No reward. No feedback." },
      { icon: "☆", title: "Next target", note: "Nothing to look forward to.", dim: true },
    ],
  },
  nogame: {
    title: "Same routine every day",
    chips: ["Read", "Solve", "Repeat"],
    note: "No missions · No challenges · No milestones · No sense of play",
  },
  levels: {
    title: "Where is the learning path?",
    steps: [{ label: "Beginner" }, { label: "?" }, { label: "Advanced" }],
    note: "A jump to difficult questions without knowing the steps in between.",
  },
  difficulty: {
    title: "A gradual difficulty ladder",
    steps: [
      { label: "Easy", on: true },
      { label: "Moderate", on: true },
      { label: "Difficult", on: true },
    ],
    note: "Build confidence first. Increase challenge as mastery grows.",
  },
  consequences: {
    title: "The downward cycle",
    chips: ["Demotivation", "Less persistence", "Laziness", "Procrastination", "Low efficiency"],
    chart: "inconsistent",
  },
  deadline: {
    title: "The deadline keeps approaching",
    big: "CAT is coming",
    bigTone: "bad",
    meter: { value: 91, tone: "bad" },
    note: "Days pass. Unfinished targets remain. Finally, the CAT exam is over.",
  },
  guide: {
    title: "What if someone guided me?",
    chips: ["🎯 Daily targets", "🧭 Clear guidance", "💬 Encouragement", "🔔 Reminders"],
    note: "A clear next step instead of facing the whole syllabus alone.",
  },
  reward: {
    title: "Small wins deserve recognition",
    rewards: [
      { icon: "★", title: "Daily target completed", note: "Achievement unlocked" },
      { icon: "🏅", title: "Milestone reached", note: "Celebrate the progress you earned" },
    ],
  },
  game: {
    title: "Make learning feel like a journey",
    steps: [
      { label: "Mission 1", on: true },
      { label: "Mission 2", on: true },
      { label: "Mission 3" },
    ],
    chips: ["🔥 Streak", "🏆 Badge", "⭐ XP"],
    note: "Purposeful game-like feedback — not distraction for its own sake.",
  },
  finish: {
    title: "A visible path to progress",
    chart: "steady",
    steps: [
      { label: "Beginner", on: true },
      { label: "Intermediate", on: true },
      { label: "Advanced", on: true },
    ],
    note: "Daily targets · Gradual difficulty · Review · Rewards · Consistency",
  },
};

export const STORY_LIBRARY = [
  /* ───────────────────────── 1. DIRECTION (original film) ───────────────────────── */
  {
    id: "direction",
    title: "The Problem Isn't a Lack of Resources",
    shortTitle: "Lack of direction",
    persona: "The aspirant overwhelmed by too many resources",
    topmark: "A CAT Aspirant's Journey",
    duration: 5600,
    ending: {
      kicker: "The Way Forward",
      headline: "You don't need more resources.",
      highlight: "You need a better way to prepare.",
      copy: "A clear plan. Small daily steps. Regular self-checks. Meaningful reviews. Consistent improvement.",
    },
    scenes: [
      { title: "The dream", line: "A goal that feels close enough to chase.", sub: "He starts with ambition and a picture of his future." },
      { title: "Everything looks useful", line: "YouTube. Telegram. Classes. Books. AI. PDFs. Mock tests.", sub: "There is no shortage of resources. The hard part is choosing." },
      { title: "Saved for later", line: "One more video. One more playlist. One more promise to start tomorrow.", sub: "The Watch Later list grows while preparation stands still." },
      { title: "Time slips away", line: "Hours pass. The day is gone.", sub: "Consuming content starts replacing actual learning." },
      { title: "Too many questions", line: "What should I study? What should I skip? What comes next?", sub: "Without direction, even good resources create confusion." },
      { title: "The broken rhythm", line: "A few intense days. Then a gap. Then starting over.", sub: "No manageable daily plan means consistency becomes difficult." },
      { title: "Effort without direction", line: "Busy does not always mean progress.", sub: "He works hard, but cannot see what is improving." },
      { title: "Motivation fades", line: "No small wins. No reward. No reason to keep going.", sub: "Without visible progress, persistence gets harder." },
      { title: "No real feedback loop", line: "No proper review. No self-check. The same mistakes return.", sub: "Practice only helps when he checks, learns and improves." },
      { title: "A clearer way forward", line: "Know what to study. Take small steps. Check. Review. Improve.", sub: "A guided daily path turns scattered effort into steady progress." },
    ].map((s, i) => ({ ...s, image: img("direction", i + 1) })),
  },

  /* ───────────────────────── 2. COACHING CONSTRAINTS ───────────────────────── */
  {
    id: "coaching",
    title: "The CAT Aspirant's Reality",
    shortTitle: "College & work",
    persona: "The college student and working professional",
    topmark: "The CAT aspirant's reality",
    duration: 5600,
    ending: {
      kicker: "A path that fits real life",
      headline: "Your college or career doesn't have to pause.",
      highlight: "Make every study window count.",
      copy: "Flexible learning. Clear daily priorities. Personalised review.",
    },
    scenes: [
      { title: "The IIM dream", line: "He has a clear ambition: earn a place at a top IIM.", sub: "But the path to that dream has to fit into the life he already has." },
      { title: "Coaching feels out of reach", line: "High fees. Fixed class timings. Hours of daily commitment.", sub: "A traditional coaching schedule may not work for every serious aspirant." },
      { title: "Two lives. One ambition.", line: "A final-year student. Or a working professional.", sub: "College, assignments, deadlines and work already fill the day." },
      { title: "When can I actually study?", line: "The commute. A bus ride. An auto ride. A small window between commitments.", sub: "His available time is scattered — not a free block of four or six hours." },
      { title: "The day is already long", line: "By the time he gets home, he is tired.", sub: "Late-night study becomes difficult to sustain day after day." },
      { title: "But where do I stand?", line: "Which topics are weak? Which are strong? Am I improving?", sub: "Without meaningful feedback, he is left guessing about his own preparation." },
      { title: "No personal attention", line: "In a crowded class, individual doubts and needs can get missed.", sub: "He needs guidance that understands his pace and current level." },
      { title: "No clear performance review", line: "No clear diagnosis. No focused next step. No progress visibility.", sub: "He needs to know what to improve — not just receive more material." },
      { title: "A path that fits real life", line: "Flexible learning. Clear daily priorities. Personalised review.", sub: "Make every available study window count — and keep moving towards the IIM dream." },
    ].map((s, i) => ({ ...s, image: img("coaching", i + 1) })),
  },

  /* ───────────────────────── 3. MOTIVATION TRAP ───────────────────────── */
  {
    id: "motivation",
    title: "The Motivation Trap",
    shortTitle: "Staying consistent",
    persona: "The student struggling with consistency",
    topmark: "The CAT motivation journey",
    duration: 5400,
    ending: {
      kicker: "A better way to keep going",
      headline: "Motivation may get you started.",
      highlight: "A good system helps you keep going.",
      copy: "Clear targets. Step-by-step learning. Engaging challenges. Small rewards. Visible progress. Guidance when you need it. One achievable step today. A stronger aspirant tomorrow.",
    },
    scenes: [
      { title: "A fresh start", line: "I started today. This time, I'm really going to do it.", sub: "He opens his books, arranges his desk and begins with genuine hope." },
      { title: "Everything pulls my attention", line: "A notification. A video. Friends. Games. So many interesting things…", sub: "His focus keeps drifting from the open book to everything happening around him.", panel: P.distraction },
      { title: "Motivation starts fading", line: "I want to study… but I don't feel like starting.", sub: "The longer he delays, the harder it feels to begin. The book stays open and untouched.", panel: P.motivation },
      { title: "One day, too much", line: "I'll study for hours today and cover everything.", sub: "He pushes himself through an unusually long study session, trying to make up for lost time.", panel: P.overstudy },
      { title: "The next day, nothing", line: "I'm exhausted. Maybe I'll skip today.", sub: "After yesterday's marathon, he avoids the desk. One skipped day turns into another.", panel: P.skip },
      { title: "No small rewards", line: "I finished a topic. But… nothing happened.", sub: "There is no celebration, no acknowledgement and no small reward to make progress feel meaningful.", panel: P.noreward },
      { title: "Studying doesn't feel engaging", line: "It feels like a task. Not a journey I want to return to.", sub: "The routine feels repetitive. There are no missions, milestones, challenges or sense of play.", panel: P.nogame },
      { title: "Where is my learning path?", line: "I'm a beginner. How do I move towards advanced questions?", sub: "He sees difficult material without a visible progression from fundamentals to mastery.", panel: P.levels },
      { title: "Easy to difficult — step by step", line: "First easy. Then moderate. Then difficult. I need to build up.", sub: "A gradual path makes the next challenge achievable instead of overwhelming.", panel: P.difficulty },
      { title: "What all this creates", line: "I feel demotivated. My persistence is fading.", sub: "Without structure and reinforcement, procrastination, avoidance and inefficient study habits grow.", panel: P.consequences },
      { title: "The days keep passing", line: "I'll do it tomorrow…", sub: "The calendar moves forward. The CAT exam date gets closer while preparation remains incomplete.", panel: P.deadline },
      { title: "What if someone guided me?", line: "What if I had clear targets and someone to encourage me?", sub: "He imagines a preparation companion setting realistic daily goals and showing him exactly what comes next.", panel: P.guide },
      { title: "Small achievements matter", line: "One session done. One milestone unlocked. I made progress!", sub: "A completed target earns a visible reward. Small wins make him want to return tomorrow.", panel: P.reward },
      { title: "A journey that feels like a game", line: "Missions. Streaks. Milestones. Challenges. Progress!", sub: "Learning becomes interactive and rewarding, with meaningful milestones rather than empty points.", panel: P.game },
      { title: "From beginner to confident", line: "A clear path. Gradual difficulty. Daily targets. Review. Keep going.", sub: "He follows a guided progression, celebrates progress and builds consistency one day at a time.", panel: P.finish },
    ].map((s, i) => ({ ...s, image: img("motivation", i + 1) })),
  },

  /* ───────────────────────── 4. STUDYING HARD, PREPARING SMART ───────────────────────── */
  {
    id: "smart",
    title: "Studying Hard. Preparing Smart.",
    shortTitle: "Practice & review",
    persona: "The student learning to improve accuracy through practice and review",
    topmark: "The CAT preparation journey",
    duration: 5900,
    ending: {
      kicker: "A smarter preparation mindset",
      headline: "Studying more isn't always",
      highlight: "preparing better.",
      copy: "Know what matters. Know what to do. Know how to improve. Make every study session and every mock test count.",
    },
    scenes: [
      { title: "The serious start", line: "Today, I'm finally going to prepare properly.", sub: "A book is open. The laptop is ready. The intention is real." },
      { title: "One distraction becomes many", line: "A quick notification. One more video. Another tab.", sub: "The study session keeps getting interrupted before real learning begins." },
      { title: "What should I do today?", line: "QA? VARC? DILR? Practice? PYQs? A mock?", sub: "Too many choices. No clear priority. Time disappears just deciding." },
      { title: "Comfort-zone preparation", line: "I'll finish QA first. I'll get to the others later.", sub: "One section keeps taking over while VARC and DILR are repeatedly postponed." },
      { title: "The entire syllabus?", line: "Is this important? Has CAT asked it before? How much time deserves it?", sub: "Without topic priorities, every chapter looks equally urgent." },
      { title: "The mock-test time trap", line: "This question is taking too long. Should I stay or skip?", sub: "He keeps wrestling with one question without a clear attempt-and-move-on decision." },
      { title: "The clock keeps moving", line: "Too much time on a few questions. Not enough time for the rest.", sub: "He needs to notice time spent, question difficulty and when to move on." },
      { title: "A score is not an explanation", line: "The mock is over. But what does this result tell me?", sub: "A score alone cannot show the specific habits and topics that need attention." },
      { title: "The same mistakes return", line: "Weak areas remain. Time-management errors repeat.", sub: "Without reviewing wrong answers, skipped questions and time usage, the next mock can repeat the same pattern." },
      { title: "Prepare with better decisions", line: "Prioritise. Balance sections. Practise. Analyse. Improve.", sub: "A clear plan helps him focus on relevant topics, manage each question and turn every mock into feedback." },
    ].map((s, i) => ({ ...s, image: img("smart", i + 1) })),
  },

  /* ───────────────────────── 5. THE GUIDED JOURNEY (solution) ───────────────────────── */
  {
    id: "solution",
    title: "The Guided CAT Journey",
    shortTitle: "Building confidence",
    persona: "The aspirant building confidence through a structured system",
    topmark: "A guided CAT preparation journey",
    duration: 7600,
    ending: {
      kicker: "The final reveal",
      headline: "Know what to study.",
      highlight: "Every single day.",
      copy: "A realistic routine. A clear learning path. Practice with feedback. Smart repetition. Rewards that motivate. Insights that guide your next step.",
    },
    scenes: [
      {
        kicker: "Build a routine", title: "Make a plan that fits real life", line: "Start with the time you actually have.",
        sub: "Choose a convenient study time and set realistic hours per day. Your preparation should fit around college, work and life—not compete with all of it.",
        image: img("solution", 1),
        panel: { title: "Your daily routine", chips: ["Morning", "Evening", "Flexible"], big: "60 min / day", meter: { value: 68 }, note: "A manageable target. A repeatable routine." },
      },
      {
        kicker: "Use the time you have", title: "Turn travel time into learning time", line: "A commute can become a learning moment.",
        sub: "Open the app on your phone while travelling or between commitments. Even a short focused session keeps your preparation moving.",
        image: img("solution", 2),
        panel: { title: "Learn wherever you are", chips: ["On the bus", "Between classes", "At home"], big: "Small time. Real progress.", note: "Pick up where you left off." },
      },
      {
        kicker: "Beginner to advanced", title: "Start from the basics", line: "From understanding CAT to your first concept.",
        sub: "Understand CAT, build basic concepts topic by topic, and progress in a planned sequence. No need to jump straight into advanced questions.",
        image: img("solution", 3), appshot: img("solution", 4),
        panel: { title: "Your learning start", steps: [{ label: "CAT basics", on: true }, { label: "Concept", on: true }, { label: "Practice", on: true }], meter: { value: 32 }, note: "A guided beginning—not random lessons." },
      },
      {
        kicker: "The big picture", title: "Ten milestones. One clear journey.", line: "Know where you are—and what comes next.",
        sub: "The full preparation path is organised into 10 milestones. Each milestone contains levels, turning a long CAT journey into achievable stages.",
        image: img("solution", 5), appshot: img("solution", 6),
        panel: { title: "The 10-milestone roadmap", chips: ["01 Foundation", "02 Momentum", "03 Strengthen", "04 Problem Solving", "05 Advanced", "06–10 CAT readiness"], meter: { value: 18 }, note: "Build the foundation before moving higher." },
      },
      {
        kicker: "Today's focus", title: "One level is one focused day", line: "A clear set of activities. In the right order.",
        sub: "Open today's level and see exactly what to do. Each level contains concepts, practice and tests—so you spend less time planning and more time learning.",
        image: img("solution", 7), appshot: img("solution", 8),
        panel: { title: "Today's level", rewards: [{ icon: "①", title: "Concept", note: "Understand the idea" }, { icon: "②", title: "Practice", note: "Apply what you learned" }, { icon: "③", title: "Review", note: "Check and improve" }] },
      },
      {
        kicker: "Feedback that helps", title: "Learn. Practise. Understand.", line: "Every attempt should teach you something.",
        sub: "Review detailed results: accuracy, time, correct answers and explanations. Understand why an answer was right or wrong—and what to do differently next time.",
        image: img("solution", 9), appshot: img("solution", 10),
        panel: { title: "Practice → feedback", big: "Accuracy + Time", meter: { value: 74 }, chips: ["Answer review", "Explanations", "Time taken"], note: "Not just a score. A useful diagnosis." },
      },
      {
        kicker: "Scientific repetition", title: "The right concepts return", line: "Repetition turns learning into lasting understanding.",
        sub: "QA, VARC and DILR concepts are logically arranged. Important concepts return through planned repetition and retests, helping strengthen recall and fix gaps.",
        image: img("solution", 11),
        panel: { title: "A reinforcement cycle", steps: [{ label: "Learn", on: true }, { label: "Practise", on: true }, { label: "Retest", on: true }], chips: ["QA", "VARC", "DILR"], note: "Revisit. Recall. Strengthen." },
      },
      {
        kicker: "Smart prioritisation", title: "Study strategically—not endlessly", line: "Prioritise topics by difficulty and frequency.",
        sub: "Use previous-year question trends and your own performance to decide where effort matters most. Prioritise easier, frequently repeated topics; be selective with hard, low-frequency areas.",
        image: img("solution", 12),
        panel: { title: "Topic priority map", matrix: true, note: "Use verified CAT PYQ trends—not guesswork." },
      },
      {
        kicker: "Rewards that motivate", title: "Your effort deserves recognition", line: "Small achievements create momentum.",
        sub: "Complete a level and earn badges, XP and rewards based on performance, including completion, accuracy and timing. Surprise rewards make progress exciting.",
        image: img("solution", 13), appshot: img("solution", 14),
        panel: { title: "Achievement unlocked", rewards: [{ icon: "🏅", title: "Level completed" }, { icon: "⚡", title: "Momentum gained" }, { icon: "🎁", title: "Surprise reward" }] },
      },
      {
        kicker: "Guidance that adapts", title: "Your preparation keeps learning about you", line: "Daily reminders. Weak-area insights. Better next steps.",
        sub: "Get reminders for today's topics and insights about weak areas. Use analytics and mock-test analysis to decide what needs attention next.",
        image: img("solution", 15), appshot: img("solution", 16),
        panel: { title: "Your next best step", chips: ["Today's topics", "Weak areas", "Mock analysis"], big: "Review → Improve", meter: { value: 82 }, note: "Let evidence guide the next session." },
      },
    ],
  },
];

export const DEFAULT_STORY_ID = "direction";

export function getStory(id) {
  return STORY_LIBRARY.find((s) => s.id === id) || STORY_LIBRARY[0];
}
