/**
 * Single Source of Truth for TESTRIGHTNOW Marketing Website Content (CAT 2027)
 * Every feature, plan entitlement, reward category, and platform claim is
 * verified against the actual TESTRIGHTNOW Student App codebase.
 */

export const HERO_APP_VIEWS = [
  {
    id: "dashboard",
    label: "Daily Dashboard",
    caption: "Today's active mission, streak, readiness progress, and next recommended activity, ready the moment you log in.",
    desktopImage: "/images/app-screens/dashboard-web.webp",
    mobileImage: "/images/app-screens/android-dashboard.webp",
    alt: "TESTRIGHTNOW Student App Dashboard showing active learning task, streak, and CAT preparation progress",
  },
  {
    id: "mastery-map",
    label: "Mastery Map",
    caption: "See your Preparation Readiness score, QA/DILR/VARC learning balance, and topic-by-topic strength across the syllabus.",
    desktopImage: "/images/app-screens/mastery-map-web.webp",
    mobileImage: "/images/app-screens/android-guided-learning.webp",
    alt: "TESTRIGHTNOW Mastery Map displaying preparation readiness and topic coverage across QA, DILR, and VARC",
  },
  {
    id: "daily-tasks",
    label: "Daily Sessions",
    caption: "Each session sequences concept refreshers, targeted practice drills, and spaced reviews so you never waste time planning.",
    desktopImage: "/images/app-screens/session-activities-web.webp",
    mobileImage: "/images/app-screens/android-roadmap.webp",
    alt: "TESTRIGHTNOW Daily Session Activities showing structured concepts, practice sets, and spaced reviews",
  },
  {
    id: "progress-rewards",
    label: "Progress & Rewards",
    caption: "Track your Learning Momentum score, weekly consistency highlights, and Scratch & Win self-rewards in one place.",
    desktopImage: "/images/app-screens/progress-rewards-desktop.webp",
    mobileImage: "/images/app-screens/progress-rewards-mobile.webp",
    alt: "TESTRIGHTNOW Progress and Rewards Dashboard displaying learning momentum, streak, and Scratch and Win Hub",
  },
];

export const ASPIRANT_PROBLEMS = [
  {
    title: "Not knowing what to study today",
    description: "Opening your desk with good intentions, only to spend the first 30 minutes deciding where to begin.",
  },
  {
    title: "Decision fatigue every morning",
    description: "Constantly planning schedules, adjusting spreadsheets, and rewriting timetables instead of learning.",
  },
  {
    title: "Jumping across scattered playlists",
    description: "Switching between YouTube lectures, Telegram PDFs, and random notes with no cohesive thread.",
  },
  {
    title: "Unclear topic priorities",
    description: "Not knowing which high-yield CAT areas deserve deep focus first and which can wait.",
  },
  {
    title: "Forgetting concepts you already studied",
    description: "Moving ahead to new chapters while earlier arithmetic or LRDI fundamentals quietly fade away.",
  },
  {
    title: "Practising without performance clarity",
    description: "Solving questions mechanically without understanding accuracy patterns, time traps, or weak subtopics.",
  },
  {
    title: "Losing consistency after two weeks",
    description: "Starting motivated, missing a few busy college or office days, and struggling to regain rhythm.",
  },
  {
    title: "No structured path to CAT readiness",
    description: "Working hard in isolation without a clear view of how far you have come or what milestone comes next.",
  },
];

export const LEARNING_SYSTEM_STAGES = [
  {
    step: "01",
    title: "Know What To Study",
    shortLabel: "Daily Direction",
    benefit: "Log in and see your exact active milestone, session, and next activity with zero morning guesswork.",
    image: "/images/app-screens/dashboard-web.webp",
    imageType: "desktop",
    alt: "Student dashboard displaying daily recommended study activity",
  },
  {
    step: "02",
    title: "Learn With Guidance",
    shortLabel: "Concept Lessons",
    benefit: "Build clear fundamentals through structured, bite-sized concept lessons designed for active understanding.",
    image: "/images/app-screens/concept-lesson-web.webp",
    imageType: "desktop",
    alt: "Interactive Ratio Basics concept lesson inside TESTRIGHTNOW",
  },
  {
    step: "03",
    title: "Practise With Purpose",
    shortLabel: "Smart Practice",
    benefit: "Apply every concept immediately with curated QA, VARC, and DILR drills organized by level and topic.",
    image: "/images/app-screens/session-activities-web.webp",
    imageType: "desktop",
    alt: "Session activities pairing concept refreshers with immediate practice sets",
  },
  {
    step: "04",
    title: "Revise Intelligently",
    shortLabel: "Spaced Revision",
    benefit: "Spaced review activities reappear in upcoming sessions so earlier concepts stay sharp through CAT 2027.",
    image: "/images/app-screens/milestones-web.webp",
    imageType: "desktop",
    alt: "Sequential sessions with built-in revision checkpoints",
  },
  {
    step: "05",
    title: "Analyse Your Performance",
    shortLabel: "Mock & Diagnostics",
    benefit: "Review sectional accuracy, time spent per section, and specific weak topics after every test.",
    image: "/images/app-screens/android-analytics.webp",
    imageType: "mobile",
    alt: "Detailed mock test analytics showing sectional performance and time breakdown",
  },
  {
    step: "06",
    title: "Track Your Progress",
    shortLabel: "Momentum Hub",
    benefit: "Monitor Learning Momentum, streaks, weekly highlights, and roadmap readiness in one unified dashboard.",
    image: "/images/app-screens/progress-rewards-desktop.webp",
    imageType: "desktop",
    alt: "Unified Progress and Rewards screen tracking momentum score and streak",
  },
  {
    step: "07",
    title: "Celebrate Your Achievements",
    shortLabel: "Scratch & Win",
    benefit: "Complete verified learning goals to unlock personalized Scratch & Win self-rewards that reinforce daily habits.",
    image: "/images/app-screens/self-reward-scratch-win.webp",
    imageType: "mobile",
    alt: "Scratch and Win screen unlocking a personalized earned study break",
  },
];

export const GUIDED_STAGES = [
  {
    stage: "Stage 01",
    name: "Foundation",
    milestones: "Foundational Milestones",
    focus: "Core arithmetic, reading fundamentals, data interpretation basics, and building a daily study rhythm.",
    accent: "#7542E8",
  },
  {
    stage: "Stage 02",
    name: "Intermediate",
    milestones: "Core Skill Milestones",
    focus: "Algebra, verbal reasoning, multi-constraint DILR sets, and structured application across topics.",
    accent: "#6366F1",
  },
  {
    stage: "Stage 03",
    name: "Advanced",
    milestones: "Competitive Milestones",
    focus: "Higher-difficulty CAT problem types, question selection discipline, and timed sectional stamina.",
    accent: "#0EA5E9",
  },
  {
    stage: "Stage 04",
    name: "CAT Readiness",
    milestones: "Final Readiness Stage",
    focus: "Full-length mock tests, targeted weak-area recovery, systematic revision, and exam-day composure.",
    accent: "#10B981",
  },
];

export const SELF_REWARD_CATEGORIES = [
  {
    id: "food_drinks",
    name: "Food & Drinks",
    themeLabel: "Coral / Soft Pink",
    primary: "#F45B69",
    softBg: "#FFF1F2",
    border: "#FECDD3",
    deepText: "#BE123C",
    examples: ["Tea / Chai", "Coffee", "Pizza", "Favourite Snack", "Sweet Treat"],
    sampleReward: "Specialty Coffee & Snack · 20 min break",
  },
  {
    id: "entertainment",
    name: "Entertainment",
    themeLabel: "Lavender / Violet",
    primary: "#7542E8",
    softBg: "#F5F3FF",
    border: "#DDD6FE",
    deepText: "#5B21B6",
    examples: ["Favourite Music", "Movies & Shows", "Gaming", "Podcasts", "Light Reading"],
    sampleReward: "3 Favourite Songs Break · 10 min break",
  },
  {
    id: "relaxation",
    name: "Relaxation",
    themeLabel: "Mint Green",
    primary: "#10B981",
    softBg: "#ECFDF5",
    border: "#A7F3D0",
    deepText: "#047857",
    examples: ["Evening Walk", "Power Nap", "Quiet Unwind", "Journaling", "Fresh Air"],
    sampleReward: "25-Min Sunset Stroll · 25 min break",
  },
  {
    id: "wellness",
    name: "Wellness",
    themeLabel: "Sky Blue",
    primary: "#0EA5E9",
    softBg: "#F0F9FF",
    border: "#BAE6FD",
    deepText: "#0369A1",
    examples: ["Stretch & Mobility", "Quick Workout", "Box Breathing", "Hydration Reset", "Outdoor Ride"],
    sampleReward: "Stretch & Reset Break · 10 min break",
  },
  {
    id: "experience",
    name: "Experience",
    themeLabel: "Golden Amber",
    primary: "#D97706",
    softBg: "#FFFBEB",
    border: "#FDE68A",
    deepText: "#B45309",
    examples: ["Creative Hobbies", "Call a Friend", "Café Study Break", "Cooking", "Evening Hangout"],
    sampleReward: "Call a Friend & Unwind · 20 min break",
  },
];

export const SCRATCH_WIN_FLOW_STEPS = [
  {
    step: "01",
    title: "Complete a Meaningful Learning Goal",
    description: "Finish a verified guided session, daily mission, weekly target, or milestone to qualify under platform eligibility rules.",
    image: "/images/app-screens/self-reward-mission-complete.webp",
    screenLabel: "Achievement Unlocked",
  },
  {
    step: "02",
    title: "Unlock & Scratch Your Card",
    description: "Receive a category-matched scratch card in your Scratch & Win Hub and rub across the card with your finger or cursor.",
    image: "/images/app-screens/self-reward-scratch-win.webp",
    screenLabel: "Scratch & Win",
  },
  {
    step: "03",
    title: "Reveal Your Personalized Break",
    description: "Uncover an earned break matched to your preferences. Take it right away or save it for later in My Rewards.",
    image: "/images/app-screens/self-reward-revealed.webp",
    screenLabel: "Reward Revealed",
  },
  {
    step: "04",
    title: "Tailor Your Interests Anytime",
    description: "Choose your preferred categories, pick specific interests (tea, music, walking, gaming), or add your own custom self-rewards.",
    image: "/images/app-screens/self-reward-preferences.webp",
    screenLabel: "Reward Preferences",
  },
  {
    step: "05",
    title: "Track Available Breaks & History",
    description: "View pending scratch cards, saved rewards, and every break you have enjoyed in one clean timeline before returning to study.",
    image: "/images/app-screens/self-reward-my-rewards.webp",
    screenLabel: "My Rewards & History",
  },
];

export const PHILOSOPHY_PRINCIPLES = [
  {
    title: "High-Probability CAT Focus",
    description: "Prioritize concepts and question archetypes that carry consistent weight in CAT instead of chasing obscure edge cases.",
  },
  {
    title: "Strategic Prioritization",
    description: "Study in an intentional sequence so foundational arithmetic, reading clarity, and logic unlock harder topics naturally.",
  },
  {
    title: "Conceptual Understanding First",
    description: "Learn why methods work through crisp interactive lessons rather than memorizing fragile shortcuts.",
  },
  {
    title: "Consistent Deliberate Practice",
    description: "Pair every concept with immediate practice and clear explanations so learning turns into exam-ready execution.",
  },
  {
    title: "Built-In Spaced Revision",
    description: "Revisit earlier topics at scheduled intervals so months of preparation stay fresh right through exam day.",
  },
  {
    title: "Sustainable Habits & Self-Rewards",
    description: "Track measurable momentum and celebrate real learning milestones with guilt-free personal breaks that prevent burnout.",
  },
];

export const TARGET_AUDIENCES = [
  {
    id: "final-year",
    title: "Final-Year Students",
    subtitle: "Balance college & CAT 2027",
    description: "Prepare steadily alongside lectures, projects, and semester exams with bite-sized daily sessions that fit real college schedules.",
  },
  {
    id: "working-professionals",
    title: "Working Professionals",
    subtitle: "Structured prep around work",
    description: "Follow a clear guided study path before or after office hours without being locked into fixed coaching batch timings.",
  },
  {
    id: "self-preparing",
    title: "Self-Preparing Aspirants",
    subtitle: "Replace chaos with direction",
    description: "Keep the independence of self-study while gaining a structured curriculum, Mastery Map, revision schedule, and mock diagnostics.",
  },
  {
    id: "first-time",
    title: "First-Time CAT Aspirants",
    subtitle: "Start with complete clarity",
    description: "Know exactly where to begin across QA, VARC, and DILR, how milestones progress, and how to measure genuine readiness.",
  },
];

export const PLAN_COMPARISON_ROWS = [
  {
    feature: "Guided Learning Roadmap & Missions",
    explorer: "Foundational missions",
    focuser: "All missions & milestones (all 4 stages)",
    explorerIncluded: "partial",
    focuserIncluded: true,
  },
  {
    feature: "Daily Study Planner & Next-Step Direction",
    explorer: "Overview",
    focuser: "Full daily study planner",
    explorerIncluded: "partial",
    focuserIncluded: true,
  },
  {
    feature: "Concept Lessons (QA, VARC, DILR)",
    explorer: "Initial foundational lessons",
    focuser: "Complete concept library",
    explorerIncluded: "partial",
    focuserIncluded: true,
  },
  {
    feature: "Daily Practice Questions & Drills",
    explorer: "Daily quota",
    focuser: "Unlimited daily questions",
    explorerIncluded: "partial",
    focuserIncluded: true,
  },
  {
    feature: "Sectional Practice Tests",
    explorer: "Selected tests",
    focuser: "Full sectional test suite",
    explorerIncluded: "partial",
    focuserIncluded: true,
  },
  {
    feature: "Full-Length CAT Mock Tests",
    explorer: "Not included",
    focuser: "Full mock test access",
    explorerIncluded: false,
    focuserIncluded: true,
  },
  {
    feature: "Intelligent Revision & Revision Tests",
    explorer: "Not included",
    focuser: "Included",
    explorerIncluded: false,
    focuserIncluded: true,
  },
  {
    feature: "Retests per Test / Mission",
    explorer: "1 retest per test",
    focuser: "Unlimited retests",
    explorerIncluded: "partial",
    focuserIncluded: true,
  },
  {
    feature: "Performance Analytics & Insights",
    explorer: "Basic overview & recent history",
    focuser: "Advanced reports, full history & insights",
    explorerIncluded: "partial",
    focuserIncluded: true,
  },
  {
    feature: "Momentum Tracking & Personalized Self-Rewards",
    explorer: "Included",
    focuser: "Full Momentum & Scratch & Win Hub",
    explorerIncluded: true,
    focuserIncluded: true,
  },
  {
    feature: "Cross-Device Web App Access",
    explorer: "Desktop & mobile browsers",
    focuser: "Desktop & mobile browsers",
    explorerIncluded: true,
    focuserIncluded: true,
  },
];

export const FAQ_ITEMS = [
  {
    q: "What is TESTRIGHTNOW?",
    a: "TESTRIGHTNOW is a structured, guided CAT 2027 preparation platform built to eliminate daily study confusion. It combines a daily study planner, milestone-based Guided Learning, a Mastery Map, Smart Practice across QA, VARC and DILR, Intelligent Revision, Mock Analysis, Momentum Tracking, and Personalized Self-Rewards in one unified system.",
  },
  {
    q: "How is it different from CAT coaching?",
    a: "Conventional coaching often revolves around fixed lecture schedules, hundreds of hours of passive video recordings, and scattered PDFs that leave you figuring out your daily study routine alone. TESTRIGHTNOW is built around active daily direction, telling you what concept to learn, what to practise, when to revise, and which weak areas to fix next, at your own pace and at a fraction of coaching costs. It is designed as a complete self-preparation companion, though learners who want live classroom doubt-solving can pair it alongside their own study setup.",
  },
  {
    q: "What is Guided Learning?",
    a: "Guided Learning organizes the entire CAT syllabus into four progressive stages (Foundation, Intermediate, Advanced, and CAT Readiness), broken down into milestones, sessions, and bite-sized activities. Instead of wondering which chapter to open, you simply follow the next activity in your active session.",
  },
  {
    q: "How does the daily study planner work?",
    a: "When you log into the Student App, your dashboard highlights your active milestone, current session, and next recommended activity. Each session thoughtfully mixes concept refreshers, practice drills, and spaced review checkpoints so every study day has a clear starting point and completion goal.",
  },
  {
    q: "What is the difference between CAT Explorer and CAT Focuser?",
    a: "CAT Explorer is our free plan (₹0) that lets you experience the platform with access to foundational missions, selected sectional practice, a daily practice quota, and a basic analytics overview. CAT Focuser (₹1,000 one-time payment) unlocks the full preparation system: all missions and milestones across all four stages, full-length CAT mock tests, revision tests, unlimited daily questions and retests, advanced performance reports, full analytics history, and the complete study planner.",
  },
  {
    q: "Is CAT Focuser a subscription?",
    a: "No. CAT Focuser is a single, transparent one-time payment of ₹1,000 processed securely via Razorpay. There are no monthly recurring fees, no automatic renewals, and no hidden charges.",
  },
  {
    q: "How does Personalized Self-Reward work?",
    a: "Whenever you complete a verified, meaningful learning achievement such as finishing a guided session, daily mission, weekly target, or milestone, you become eligible to unlock a Scratch & Win card under the platform's eligibility rules. Scratching the card reveals a personalized break suggestion matched to your interests. Self-rewards are optional motivational breaks to reinforce healthy study consistency, not cash prizes, lotteries, or monetary giveaways.",
  },
  {
    q: "Can I customize my rewards?",
    a: "Yes. Inside your Student App Profile or the My Rewards screen, you can open Personal Reward Preferences to choose from five reward categories (Food & Drinks, Entertainment, Relaxation, Wellness, and Experience), select specific interests like chai, coffee, music, walking, or gaming, and even add your own custom personal rewards.",
  },
  {
    q: "Can working professionals use the platform?",
    a: "Yes. TESTRIGHTNOW is specifically structured for working professionals and college students who have limited daily hours. Activities are modular and self-paced so you can make consistent progress before work, during breaks, or in the evenings without missing fixed live batches.",
  },
  {
    q: "Does the platform support QA, VARC and DILR?",
    a: "Yes. All three CAT sections, Quantitative Aptitude (QA), Verbal Ability & Reading Comprehension (VARC), and Data Interpretation & Logical Reasoning (DILR), are integrated into Guided Learning, the Mastery Map, topic/subtopic practice, revision, and mock analysis.",
  },
  {
    q: "Can I access my preparation across devices?",
    a: "Yes. Your account, study progress, Mastery Map, streaks, momentum, and self-rewards sync automatically through your TESTRIGHTNOW Student Web App at app.testrightnow.com across laptops, desktops, Android phones, and iPhones/iPads.",
  },
  {
    q: "How do I begin?",
    a: "Click Start Free to create your free CAT Explorer account on app.testrightnow.com. Complete quick onboarding, inspect your Guided Learning roadmap, and finish your first learning activity in minutes with zero upfront payment required.",
  },
];
