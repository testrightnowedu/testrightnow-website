/**
 * Free Resources data service.
 *
 * The ONLY module that knows where Free Resources content comes from. Today it reads the
 * frontend demonstration file; in the backend phase, replace these functions with Firebase /
 * Cloud Function calls that return the same shapes. Every function is async so callers
 * already handle loading and error states.
 *
 * Planned backend mapping:
 *   listMockTests / getMockTest   -> published mocks from the Admin Portal
 *   getAttemptQuestions           -> questions WITHOUT answers (answers only after submission)
 *   submitAttempt                 -> trusted server-side scoring + attempt storage
 *   listPyqItems                  -> Admin Question Bank entries tagged as PYQs
 */

import {
  DEMO_MOCK_TESTS,
  DEMO_QUESTIONS,
  DEMO_QUESTION_SETS,
  DEMO_PYQ_ITEMS,
  DEMO_CONTENT_NOTICE,
  IS_DEMO_CONTENT,
} from "../data/freeResourcesDemoData";
import { scoreMockAttempt } from "../utils/mockScoring";

const questionById = new Map(DEMO_QUESTIONS.map((q) => [q.id, q]));
const setById = new Map(DEMO_QUESTION_SETS.map((s) => [s.id, s]));

function summarize(mock) {
  const questions = mock.questionIds.map((id) => questionById.get(id)).filter(Boolean);
  return {
    slug: mock.slug,
    kind: mock.kind,
    title: mock.title,
    description: mock.description,
    section: mock.section,
    difficulty: mock.difficulty,
    durationSeconds: mock.durationSeconds,
    questionCount: questions.length,
    markingScheme: mock.markingScheme,
    questionTypes: [...new Set(questions.map((q) => q.type))],
  };
}

/** Question as shown during a test: never includes the answer or explanation. */
function toExamQuestion(q) {
  const set = q.setId ? setById.get(q.setId) : null;
  return {
    id: q.id,
    section: q.section,
    topic: q.topic,
    difficulty: q.difficulty,
    type: q.type,
    text: q.text,
    options: q.options,
    setId: q.setId || null,
    setTitle: set ? set.title : null,
    passage: set ? set.passage : null,
  };
}

export const contentInfo = { isDemo: IS_DEMO_CONTENT, notice: DEMO_CONTENT_NOTICE };

/**
 * Feature switches for the public Free Resources page.
 * pyqLibrary stays off until genuine, verified CAT previous-year questions come from the backend
 * (Admin Question Bank entries tagged as PYQs). Turning it on shows the "Previous year questions" tab again.
 */
export const freeResourcesFeatures = { pyqLibrary: false };

export async function listMockTests({ kind } = {}) {
  return DEMO_MOCK_TESTS.filter((m) => !kind || m.kind === kind).map(summarize);
}

export async function getMockTest(slug) {
  const mock = DEMO_MOCK_TESTS.find((m) => m.slug === slug);
  return mock ? summarize(mock) : null;
}

export async function getAttemptQuestions(slug) {
  const mock = DEMO_MOCK_TESTS.find((m) => m.slug === slug);
  if (!mock) throw new Error("This test is not available.");
  return mock.questionIds.map((id) => questionById.get(id)).filter(Boolean).map(toExamQuestion);
}

/**
 * Scores a finished attempt and returns the result plus solutions.
 * Backend phase: send { slug, responses, timeSpent } to a trusted function instead.
 */
export async function submitAttempt({ slug, responses, timeSpent, timeTakenSeconds }) {
  const mock = DEMO_MOCK_TESTS.find((m) => m.slug === slug);
  if (!mock) throw new Error("This test is not available.");
  const questions = mock.questionIds.map((id) => questionById.get(id)).filter(Boolean);
  const result = scoreMockAttempt({ questions, responses, markingScheme: mock.markingScheme, timeTakenSeconds });
  const solutions = questions.map((q) => ({
    ...toExamQuestion(q),
    answer: q.answer,
    explanation: q.explanation,
    response: responses[q.id] ?? null,
    timeSpentSeconds: Math.round((timeSpent && timeSpent[q.id]) || 0),
    ...result.perQuestion[q.id],
  }));
  return { result, solutions };
}

export async function listPyqItems() {
  if (!freeResourcesFeatures.pyqLibrary) return [];
  return DEMO_PYQ_ITEMS.map((item) => {
    const q = questionById.get(item.questionId);
    if (!q) return null;
    return {
      ...toExamQuestion(q),
      itemId: item.id,
      year: item.year,
      slot: item.slot,
      answer: q.answer,
      explanation: q.explanation,
    };
  }).filter(Boolean);
}
