/**
 * FREE RESOURCES — FRONTEND DEMONSTRATION DATA
 * ------------------------------------------------------------------
 * Everything in this file is placeholder content written by the TESTRIGHTNOW team
 * to demonstrate the Free Resources experience. None of these questions are
 * actual CAT previous-year questions.
 *
 * Only `src/services/freeResourcesService.js` reads this file. In the backend
 * phase, replace that service with Firebase / Admin Portal data and delete this file.
 *
 * Shapes (kept close to the Admin Portal question model so migration is simple):
 *   question: { id, section: "VARC"|"DILR"|"QA", topic, difficulty, type: "MCQ"|"MSQ"|"TITA",
 *               setId?, text, options: [{ id, text }], answer, tolerance?, explanation }
 *     - MCQ answer:  "B"
 *     - MSQ answer:  ["B", "D"]   (all-or-nothing)
 *     - TITA answer: "47"         (numeric, optional absolute `tolerance`)
 *   questionSet: { id, title, passage }          (RC passage / DILR caselet)
 *   mockTest: { slug, kind: "quick"|"daily", title, description, section, difficulty,
 *               durationSeconds, questionIds, markingScheme }
 *   pyqItem: { id, questionId, year, slot }       (demo metadata only)
 */

export const IS_DEMO_CONTENT = true;

export const DEMO_CONTENT_NOTICE =
  "Demo content: these practice questions were written by TESTRIGHTNOW to preview this feature. They are not official CAT questions.";

/** CAT-style marking: +3 for correct, −1 for a wrong MCQ/MSQ, no negative marks for TITA. */
export const DEFAULT_MARKING_SCHEME = {
  correct: 3,
  incorrectMcq: 1,
  incorrectMsq: 1,
  incorrectTita: 0,
};

export const DEMO_QUESTION_SETS = [
  {
    id: "set-varc-attention",
    title: "Reading Comprehension · Passage 1",
    passage: [
      "For most of the twentieth century, expertise was treated as a by-product of time. A surgeon with twenty years of practice was assumed to be better than one with five, and a chess player who had played ten thousand games was assumed to be stronger than one who had played a thousand. Researchers who studied performance closely found the relationship to be far weaker than expected. Many professionals stopped improving within a few years of entering their field, and some measurably declined.",
      "What separated those who kept improving was not the quantity of their experience but its structure. They worked on tasks slightly beyond their current ability, received quick and specific feedback, and repeated the difficult parts rather than the comfortable ones. This kind of practice is rarely enjoyable. It exposes weakness, and the natural human response to discomfort is to drift back towards what we already do well.",
      "The implication for learners is uncomfortable but useful. Hours logged are a poor measure of progress. A student who spends forty minutes on a carefully chosen set of problems, checks every error, and returns to the same weakness the next day is likely to gain more than one who spends three hours solving problems they already know how to solve.",
    ].join("\n\n"),
  },
  {
    id: "set-dilr-scores",
    title: "Data Interpretation & Logical Reasoning · Set 1",
    passage: [
      "Four students, Arun, Bina, Chirag and Divya, took the same test. Their scores were 62, 70, 78 and 85, in some order, and no two students had the same score.",
      "• Bina scored more than Arun but less than Divya.",
      "• Arun did not have the lowest score.",
      "• The difference between Divya's score and Arun's score was 15.",
    ].join("\n"),
  },
];

export const DEMO_QUESTIONS = [
  // ── Quantitative Ability ──────────────────────────────────────────
  {
    id: "demo-qa-01",
    section: "QA",
    topic: "Profit & Loss",
    difficulty: "Easy",
    type: "MCQ",
    text: "A shopkeeper marks an article 40% above its cost price and then offers a discount of 15% on the marked price. What is the profit percentage?",
    options: [
      { id: "A", text: "17%" },
      { id: "B", text: "19%" },
      { id: "C", text: "21%" },
      { id: "D", text: "25%" },
    ],
    answer: "B",
    explanation:
      "Let the cost price be 100. Marked price = 140. Selling price = 140 × 0.85 = 119. Profit = 19 on a cost of 100, so the profit is 19%.",
  },
  {
    id: "demo-qa-02",
    section: "QA",
    topic: "Number System",
    difficulty: "Medium",
    type: "TITA",
    text: "How many integers from 1 to 100 (both inclusive) are divisible by 3 or by 5?",
    options: [],
    answer: "47",
    explanation:
      "Multiples of 3: ⌊100/3⌋ = 33. Multiples of 5: ⌊100/5⌋ = 20. Multiples of both (that is, of 15): ⌊100/15⌋ = 6. By inclusion–exclusion, 33 + 20 − 6 = 47.",
  },
  {
    id: "demo-qa-03",
    section: "QA",
    topic: "Logarithms",
    difficulty: "Medium",
    type: "MCQ",
    text: "If log₂(x) + log₂(x − 2) = 3, what is the value of x?",
    options: [
      { id: "A", text: "2" },
      { id: "B", text: "4" },
      { id: "C", text: "−2" },
      { id: "D", text: "8" },
    ],
    answer: "B",
    explanation:
      "log₂[x(x − 2)] = 3, so x(x − 2) = 8, giving x² − 2x − 8 = 0, or (x − 4)(x + 2) = 0. Since x must be greater than 2 for both logarithms to be defined, x = 4.",
  },
  {
    id: "demo-qa-04",
    section: "QA",
    topic: "Time & Work",
    difficulty: "Easy",
    type: "MCQ",
    text: "Pipe P can fill a tank in 12 hours and pipe Q can fill it in 18 hours. If both pipes are opened together, how long will they take to fill the empty tank?",
    options: [
      { id: "A", text: "6 hours" },
      { id: "B", text: "7.2 hours" },
      { id: "C", text: "7.5 hours" },
      { id: "D", text: "8 hours" },
    ],
    answer: "B",
    explanation:
      "Together they fill 1/12 + 1/18 = 3/36 + 2/36 = 5/36 of the tank per hour. Time = 36/5 = 7.2 hours.",
  },
  {
    id: "demo-qa-05",
    section: "QA",
    topic: "Number System",
    difficulty: "Medium",
    type: "MSQ",
    text: "Which of the following numbers are prime? Select all that apply.",
    options: [
      { id: "A", text: "91" },
      { id: "B", text: "97" },
      { id: "C", text: "119" },
      { id: "D", text: "101" },
    ],
    answer: ["B", "D"],
    explanation:
      "91 = 7 × 13 and 119 = 7 × 17, so both are composite. 97 and 101 have no prime factor up to their square roots (about 9.8 and 10.05), so both are prime.",
  },
  {
    id: "demo-qa-06",
    section: "QA",
    topic: "Ratio & Ages",
    difficulty: "Medium",
    type: "TITA",
    text: "The present ages of A and B are in the ratio 3 : 5. Six years from now, the ratio of their ages will be 2 : 3. What is B's present age in years?",
    options: [],
    answer: "30",
    explanation:
      "Let the ages be 3x and 5x. Then (3x + 6)/(5x + 6) = 2/3, so 9x + 18 = 10x + 12, which gives x = 6. B's present age = 5 × 6 = 30 years.",
  },
  {
    id: "demo-qa-07",
    section: "QA",
    topic: "Averages",
    difficulty: "Easy",
    type: "MCQ",
    text: "The average of five consecutive even numbers is 36. What is the largest of these numbers?",
    options: [
      { id: "A", text: "38" },
      { id: "B", text: "40" },
      { id: "C", text: "42" },
      { id: "D", text: "44" },
    ],
    answer: "B",
    explanation:
      "For an odd count of consecutive even numbers, the average is the middle number. The numbers are 32, 34, 36, 38 and 40, so the largest is 40.",
  },

  // ── Verbal Ability & Reading Comprehension ─────────────────────────
  {
    id: "demo-varc-01",
    section: "VARC",
    topic: "Reading Comprehension",
    difficulty: "Medium",
    type: "MCQ",
    setId: "set-varc-attention",
    text: "Which of the following best captures the central idea of the passage?",
    options: [
      { id: "A", text: "Experience is irrelevant to the development of expertise." },
      { id: "B", text: "How practice is structured matters more for improvement than how long one practises." },
      { id: "C", text: "Most professionals decline in skill after their first few years of work." },
      { id: "D", text: "Enjoyable practice is the most reliable route to mastery." },
    ],
    answer: "B",
    explanation:
      "The passage argues that improvement depends on the structure of practice (difficulty, feedback, repetition of weak areas), not on the quantity of experience. A overstates the claim, C is a supporting detail, and D contradicts the passage.",
  },
  {
    id: "demo-varc-02",
    section: "VARC",
    topic: "Reading Comprehension",
    difficulty: "Medium",
    type: "MCQ",
    setId: "set-varc-attention",
    text: "According to the passage, why do people tend to avoid the kind of practice that leads to improvement?",
    options: [
      { id: "A", text: "It requires expensive coaching and feedback." },
      { id: "B", text: "It takes far more hours than ordinary practice." },
      { id: "C", text: "It exposes their weaknesses and is uncomfortable." },
      { id: "D", text: "Its benefits appear only after twenty years." },
    ],
    answer: "C",
    explanation:
      "The second paragraph states that this practice \"exposes weakness, and the natural human response to discomfort is to drift back towards what we already do well.\"",
  },
  {
    id: "demo-varc-03",
    section: "VARC",
    topic: "Reading Comprehension",
    difficulty: "Hard",
    type: "MCQ",
    setId: "set-varc-attention",
    text: "The author would most likely agree with which of the following statements?",
    options: [
      { id: "A", text: "A student's total study hours are a reliable indicator of their preparation." },
      { id: "B", text: "Reviewing every error and revisiting a weak area the next day is time well spent." },
      { id: "C", text: "Solving familiar problems quickly is the best way to build confidence and skill." },
      { id: "D", text: "Feedback is useful only when it comes from an expert." },
    ],
    answer: "B",
    explanation:
      "The final paragraph praises the student who \"checks every error, and returns to the same weakness the next day\". A and C are directly contradicted, and D is never discussed.",
  },
  {
    id: "demo-varc-04",
    section: "VARC",
    topic: "Para Jumbles",
    difficulty: "Medium",
    type: "TITA",
    text: [
      "The four sentences below, labelled 1, 2, 3 and 4, form a coherent paragraph when arranged correctly. Enter the correct order as a four-digit number (for example, 1234).",
      "",
      "1. Within a decade, the same streets were lined with cafés, and rents had tripled.",
      "2. Twenty years ago, the old mill district was a place most residents avoided after dark.",
      "3. The long-time residents who had stayed through the difficult years could no longer afford to live there.",
      "4. Then a handful of artists, drawn by cheap studio space, began converting the empty warehouses.",
    ].join("\n"),
    options: [],
    answer: "2413",
    explanation:
      "Sentence 2 sets the starting point (\"Twenty years ago\"). Sentence 4 introduces the change (\"Then… artists\"). Sentence 1 describes the outcome (\"Within a decade\"), and sentence 3 gives the consequence for residents. The order is 2-4-1-3.",
  },

  // ── Data Interpretation & Logical Reasoning ────────────────────────
  {
    id: "demo-dilr-01",
    section: "DILR",
    topic: "Ordering & Arrangement",
    difficulty: "Easy",
    type: "MCQ",
    setId: "set-dilr-scores",
    text: "Who scored 78?",
    options: [
      { id: "A", text: "Arun" },
      { id: "B", text: "Bina" },
      { id: "C", text: "Chirag" },
      { id: "D", text: "Divya" },
    ],
    answer: "B",
    explanation:
      "Bina is above Arun and below Divya. Arun is not the lowest, so Chirag must be below Arun. The order from lowest to highest is Chirag (62), Arun (70), Bina (78), Divya (85). This also satisfies Divya − Arun = 15.",
  },
  {
    id: "demo-dilr-02",
    section: "DILR",
    topic: "Ordering & Arrangement",
    difficulty: "Easy",
    type: "TITA",
    setId: "set-dilr-scores",
    text: "What is the sum of Arun's and Chirag's scores?",
    options: [],
    answer: "132",
    explanation: "Arun scored 70 and Chirag scored 62, so the sum is 132.",
  },
  {
    id: "demo-dilr-03",
    section: "DILR",
    topic: "Ordering & Arrangement",
    difficulty: "Medium",
    type: "MSQ",
    setId: "set-dilr-scores",
    text: "Which of the following statements are true? Select all that apply.",
    options: [
      { id: "A", text: "Divya had the highest score." },
      { id: "B", text: "Chirag scored 70." },
      { id: "C", text: "Bina scored 8 more than Arun." },
      { id: "D", text: "Arun had the lowest score." },
    ],
    answer: ["A", "C"],
    explanation:
      "From the solved order (Chirag 62, Arun 70, Bina 78, Divya 85): A is true, B is false (Chirag scored 62), C is true (78 − 70 = 8), and D is false.",
  },
];

export const DEMO_MOCK_TESTS = [
  {
    slug: "5-minute-cat-challenge",
    kind: "quick",
    title: "5-Minute CAT Challenge",
    description: "A short mixed sprint with one question from each section's core skill. Good for a quick warm-up.",
    section: "Mixed",
    difficulty: "Easy",
    durationSeconds: 5 * 60,
    questionIds: ["demo-qa-01", "demo-qa-04", "demo-dilr-01", "demo-varc-01"],
    markingScheme: DEFAULT_MARKING_SCHEME,
  },
  {
    slug: "10-minute-cat-challenge",
    kind: "quick",
    title: "10-Minute CAT Challenge",
    description: "A balanced mini-mock across QA, VARC and DILR, including numerical and multiple-select questions.",
    section: "Mixed",
    difficulty: "Medium",
    durationSeconds: 10 * 60,
    questionIds: [
      "demo-qa-03", "demo-qa-06",
      "demo-varc-01", "demo-varc-02", "demo-varc-03",
      "demo-dilr-01", "demo-dilr-02", "demo-dilr-03",
    ],
    markingScheme: DEFAULT_MARKING_SCHEME,
  },
  {
    slug: "qa-quick-practice",
    kind: "quick",
    title: "QA Quick Practice",
    description: "Arithmetic, algebra and number system questions in CAT format, including TITA questions.",
    section: "QA",
    difficulty: "Medium",
    durationSeconds: 10 * 60,
    questionIds: ["demo-qa-01", "demo-qa-02", "demo-qa-03", "demo-qa-04", "demo-qa-05", "demo-qa-06", "demo-qa-07"],
    markingScheme: DEFAULT_MARKING_SCHEME,
  },
  {
    slug: "varc-quick-practice",
    kind: "quick",
    title: "VARC Quick Practice",
    description: "One reading comprehension passage with three questions, plus a para-jumble.",
    section: "VARC",
    difficulty: "Medium",
    durationSeconds: 8 * 60,
    questionIds: ["demo-varc-01", "demo-varc-02", "demo-varc-03", "demo-varc-04"],
    markingScheme: DEFAULT_MARKING_SCHEME,
  },
  {
    slug: "dilr-quick-practice",
    kind: "quick",
    title: "DILR Quick Practice",
    description: "A short arrangement set solved in the split-screen layout used for CAT sets.",
    section: "DILR",
    difficulty: "Easy",
    durationSeconds: 6 * 60,
    questionIds: ["demo-dilr-01", "demo-dilr-02", "demo-dilr-03"],
    markingScheme: DEFAULT_MARKING_SCHEME,
  },
  {
    slug: "daily-cat-challenge",
    kind: "daily",
    title: "Daily CAT Challenge",
    description: "Three questions, five minutes. A new set every day once publishing is connected.",
    section: "Mixed",
    difficulty: "Medium",
    durationSeconds: 5 * 60,
    questionIds: ["demo-qa-02", "demo-qa-05", "demo-varc-04"],
    markingScheme: DEFAULT_MARKING_SCHEME,
  },
];

/** Demo library entries. Year/slot labels only exercise the filters; these are NOT real CAT questions. */
export const DEMO_PYQ_ITEMS = [
  { id: "pyq-demo-1", questionId: "demo-qa-01", year: 2025, slot: 1 },
  { id: "pyq-demo-2", questionId: "demo-qa-02", year: 2025, slot: 2 },
  { id: "pyq-demo-3", questionId: "demo-qa-03", year: 2024, slot: 1 },
  { id: "pyq-demo-4", questionId: "demo-qa-06", year: 2024, slot: 3 },
  { id: "pyq-demo-5", questionId: "demo-varc-02", year: 2025, slot: 1 },
  { id: "pyq-demo-6", questionId: "demo-varc-04", year: 2024, slot: 2 },
  { id: "pyq-demo-7", questionId: "demo-dilr-01", year: 2023, slot: 3 },
  { id: "pyq-demo-8", questionId: "demo-dilr-03", year: 2023, slot: 1 },
];
