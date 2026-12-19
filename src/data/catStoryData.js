// Source of truth: the five original standalone HTML story files in /public/stories/
import { getStory } from "./storyLibrary";

const direction = getStory("direction");

export const CAT_STORY_SCENES = direction.scenes;
export const STORY_DURATION = direction.duration;

export const FIVE_STORIES = [
  {
    id: "reality",
    badge: "Interactive Animated Story",
    title: "The CAT Aspirant's Reality",
    description:
      "Fixed coaching timings, high fees, long commutes, and scattered study windows. See how a college student or working professional balances real-life commitments with the IIM dream.",
    previewImage: "/stories/coaching/01.jpg",
    previewTitle: "The IIM dream",
    previewLine: "He has a clear ambition: earn a place at a top IIM.",
    ctaLabel: "Is This Your Story?",
    htmlUrl: "/stories/story-1-reality.html",
    isSolution: false,
  },
  {
    id: "motivation",
    badge: "Interactive Animated Story",
    title: "The Motivation Trap",
    description:
      "Intense study marathons followed by days of exhaustion, constant distractions, and no visible milestones. See why willpower alone fades without a structured system.",
    previewImage: "/stories/motivation/01.jpg",
    previewTitle: "A fresh start",
    previewLine: "I started today. This time, I'm really going to do it.",
    ctaLabel: "Have You Felt This Before?",
    htmlUrl: "/stories/story-2-motivation.html",
    isSolution: false,
  },
  {
    id: "smart",
    badge: "Interactive Animated Story",
    title: "Studying Hard. Preparing Smart.",
    description:
      "Sticking to comfort-zone topics, getting trapped on tough mock questions, and staring at scores without knowing what to fix. Studying more hours isn't always preparing better.",
    previewImage: "/stories/smart/01.jpg",
    previewTitle: "The serious start",
    previewLine: "Today, I'm finally going to prepare properly.",
    ctaLabel: "Does This Happen to You Too?",
    htmlUrl: "/stories/story-3-smart.html",
    isSolution: false,
  },
  {
    id: "journey",
    badge: "Interactive Animated Story",
    title: "A CAT Aspirant's Journey",
    description:
      "Most aspirants don't struggle for lack of material. They drown in endless YouTube playlists, PDF hoards, and aimless study bursts. The problem isn't a lack of resources. It's a lack of direction.",
    previewImage: "/stories/direction/01.jpg",
    previewTitle: "The dream",
    previewLine: "A goal that feels close enough to chase.",
    ctaLabel: "Can You Relate to This?",
    htmlUrl: "/stories/story-4-journey.html",
    isSolution: false,
  },
  {
    id: "guided-journey",
    badge: "The TESTRIGHTNOW Solution",
    title: "The Guided CAT Journey",
    description:
      "A realistic daily routine, a 10-milestone roadmap, guided practice with detailed feedback, and purposeful consistency that adapts to your life.",
    previewImage: "/stories/solution/01.jpg",
    previewTitle: "Make a plan that fits real life",
    previewLine: "Start with the time you actually have.",
    ctaLabel: "Ready for a Different Journey?",
    htmlUrl: "/stories/story-5-guided-journey.html",
    isSolution: true,
  },
];
