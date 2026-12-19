/**
 * Pure scoring for Free Resources mock tests.
 * In the backend phase the same rules should run server-side so scores cannot be tampered with;
 * the UI already consumes the result shape returned here.
 */

const round2 = (n) => Math.round(n * 100) / 100;

export function getQuestionMarks(question, scheme) {
  const negative =
    question.type === "TITA" ? scheme.incorrectTita : question.type === "MSQ" ? scheme.incorrectMsq : scheme.incorrectMcq;
  return {
    marks: typeof question.marks === "number" ? question.marks : scheme.correct,
    negativeMarks: typeof question.negativeMarks === "number" ? question.negativeMarks : negative,
  };
}

/** Returns true when a response counts as answered. */
export function isAnswered(response) {
  if (response === undefined || response === null) return false;
  if (Array.isArray(response)) return response.length > 0;
  const text = String(response).trim();
  // A partly typed number ("-", ".", "-.") is not an answer.
  return text !== "" && !/^[-.]+$/.test(text);
}

export function isResponseCorrect(question, response) {
  if (!isAnswered(response)) return false;
  if (question.type === "MSQ") {
    const expected = [...question.answer].sort();
    const got = [...response].sort();
    return expected.length === got.length && expected.every((id, i) => id === got[i]);
  }
  if (question.type === "TITA") {
    const expected = Number(question.answer);
    const got = Number(String(response).trim());
    if (Number.isFinite(expected) && Number.isFinite(got) && String(question.answer).length < 15) {
      return Math.abs(expected - got) <= (question.tolerance || 0) + 1e-9;
    }
    return String(question.answer).trim() === String(response).trim();
  }
  return question.answer === response;
}

/**
 * @param {Array} questions        questions in test order (with answers)
 * @param {Object} responses       { [questionId]: response }
 * @param {Object} markingScheme
 * @param {number} timeTakenSeconds
 */
export function scoreMockAttempt({ questions, responses, markingScheme, timeTakenSeconds }) {
  const blank = () => ({ score: 0, maxScore: 0, correct: 0, incorrect: 0, unanswered: 0, total: 0 });
  const totals = blank();
  const sections = {};
  const perQuestion = {};

  questions.forEach((q) => {
    const { marks, negativeMarks } = getQuestionMarks(q, markingScheme);
    const response = responses[q.id];
    let status = "unanswered";
    let awarded = 0;
    if (isAnswered(response)) {
      if (isResponseCorrect(q, response)) {
        status = "correct";
        awarded = marks;
      } else {
        status = "incorrect";
        awarded = -negativeMarks;
      }
    }
    sections[q.section] = sections[q.section] || blank();
    [totals, sections[q.section]].forEach((b) => {
      b.score += awarded;
      b.maxScore += marks;
      b[status] += 1;
      b.total += 1;
    });
    perQuestion[q.id] = { status, marks: round2(awarded) };
  });

  const finalize = (b) => ({
    ...b,
    score: round2(b.score),
    maxScore: round2(b.maxScore),
    accuracy: b.correct + b.incorrect > 0 ? Math.round((b.correct / (b.correct + b.incorrect)) * 100) : 0,
  });

  return {
    ...finalize(totals),
    timeTakenSeconds,
    sections: Object.fromEntries(Object.entries(sections).map(([k, v]) => [k, finalize(v)])),
    perQuestion,
  };
}

export function formatDuration(totalSeconds) {
  const s = Math.max(0, Math.round(totalSeconds));
  const m = Math.floor(s / 60);
  const r = s % 60;
  if (m === 0) return `${r}s`;
  return r === 0 ? `${m} min` : `${m}m ${String(r).padStart(2, "0")}s`;
}

export function formatClock(totalSeconds) {
  const s = Math.max(0, Math.ceil(totalSeconds));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const r = s % 60;
  const mm = String(m).padStart(2, "0");
  const ss = String(r).padStart(2, "0");
  return h > 0 ? `${h}:${mm}:${ss}` : `${mm}:${ss}`;
}
