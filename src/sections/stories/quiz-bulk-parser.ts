import type { StoryQuiz, CorrectAnswer } from 'src/types/story.types';

/**
 * Result of parsing a single question block from the bulk-paste text.
 * `quiz` holds the mapped fields (same shape used by the single-question editor).
 * `errors` are blocking problems (the question can't be imported until fixed),
 * `warnings` are non-blocking advisories (the question still imports).
 */
export interface ParsedQuizItem {
  index: number;
  /** 1-based line number where this question started — shown to guide fixes. */
  lineNumber: number;
  quiz: Omit<StoryQuiz, 'display_order' | 'points_reward'>;
  errors: string[];
  warnings: string[];
  isValid: boolean;
}

/** A problem that isn't tied to a single question (stray/unrecognized lines). */
export interface ParseIssue {
  lineNumber: number;
  text: string;
  message: string;
}

export interface ParseBulkQuizResult {
  items: ParsedQuizItem[];
  /** Lines that couldn't be attached to any question. */
  globalIssues: ParseIssue[];
  validCount: number;
  invalidCount: number;
  /** True when there is text but nothing usable could be parsed from it. */
  isEmpty: boolean;
}

const OPTION_KEYS = {
  A: 'option_a',
  B: 'option_b',
  C: 'option_c',
  D: 'option_d',
} as const;

const LETTERS = ['A', 'B', 'C', 'D'] as const;

// "1." / "1)" at the start of a line begins a new question.
const QUESTION_RE = /^\s*(\d+)\s*[.)]\s*(.*)$/;
// "A." / "A)" / "A -" at the start of a line is an answer option (A-D only).
const OPTION_RE = /^\s*([A-Da-d])\s*[.):-]\s*(.*)$/;
// "Jawaban: B" / "Answer: B" / "Kunci Jawaban - C" etc. supplies the correct answer.
const ANSWER_RE =
  /^\s*(?:jawaban|jawapan|answer|kunci(?:\s*jawaban)?|correct\s*answer)\s*[:.-]?\s*([A-Za-z])\b/i;
// An answer line whose letter we couldn't read (e.g. "Jawaban:" with nothing after).
const ANSWER_LABEL_RE = /^\s*(?:jawaban|jawapan|answer|kunci(?:\s*jawaban)?|correct\s*answer)\b/i;

interface Draft {
  lineNumber: number;
  question: string;
  option_a: string;
  option_b: string;
  option_c: string;
  option_d: string;
  correct_answer: string;
  /** Letters that already received a value, to detect duplicates. */
  optionsSeen: Set<string>;
  /** Letters supplied more than once. */
  duplicateOptions: Set<string>;
  answerSeen: boolean;
  duplicateAnswer: boolean;
}

function emptyDraft(lineNumber: number): Draft {
  return {
    lineNumber,
    question: '',
    option_a: '',
    option_b: '',
    option_c: '',
    option_d: '',
    correct_answer: '',
    optionsSeen: new Set(),
    duplicateOptions: new Set(),
    answerSeen: false,
    duplicateAnswer: false,
  };
}

function truncate(text: string, max = 60): string {
  const t = text.trim();
  return t.length > max ? `${t.slice(0, max)}…` : t;
}

function finalizeDraft(draft: Draft, index: number): ParsedQuizItem {
  const errors: string[] = [];
  const warnings: string[] = [...draftWarnings(draft)];

  const question = draft.question.trim();
  if (!question) {
    errors.push('Question text is missing — add text after the number.');
  }

  const missing = LETTERS.filter((letter) => !draft[OPTION_KEYS[letter]].trim());
  if (missing.length === LETTERS.length) {
    errors.push('No answer options found — add four lines starting with A, B, C and D.');
  } else if (missing.length) {
    errors.push(`Missing option${missing.length > 1 ? 's' : ''} ${missing.join(', ')}.`);
  }

  const correct = draft.correct_answer.toUpperCase();
  if (!correct) {
    errors.push('Correct answer is missing — add a line like "Jawaban: B".');
  } else if (!(LETTERS as readonly string[]).includes(correct)) {
    errors.push(`Correct answer "${draft.correct_answer}" must be A, B, C or D.`);
  } else if (!draft[OPTION_KEYS[correct as keyof typeof OPTION_KEYS]].trim()) {
    // The answer points at an option that has no text — almost always a mistake.
    errors.push(`Correct answer is ${correct}, but option ${correct} has no text.`);
  }

  const validCorrect = (LETTERS as readonly string[]).includes(correct);

  return {
    index,
    lineNumber: draft.lineNumber,
    quiz: {
      question,
      option_a: draft.option_a.trim(),
      option_b: draft.option_b.trim(),
      option_c: draft.option_c.trim(),
      option_d: draft.option_d.trim(),
      correct_answer: (validCorrect ? correct : 'A') as CorrectAnswer,
      explanation: '',
    },
    errors,
    warnings,
    isValid: errors.length === 0,
  };
}

function draftWarnings(draft: Draft): string[] {
  const warnings: string[] = [];
  if (draft.duplicateAnswer) {
    warnings.push('More than one answer line found — the last one was used.');
  }
  if (draft.duplicateOptions.size) {
    const dupes = [...draft.duplicateOptions].sort().join(', ');
    warnings.push(`Option ${dupes} was provided more than once — the last value was used.`);
  }
  return warnings;
}

/**
 * Parse bulk-pasted quiz text into structured questions, collecting detailed
 * diagnostics so the UI can guide the user to fix mistakes.
 *
 * Expected format (Indonesian "Jawaban" or English "Answer" both supported):
 *   1. Question text?
 *   A. Option A
 *   B. Option B
 *   C. Option C
 *   D. Option D
 *   Jawaban: B
 *
 * The parser is line-oriented and lenient: a numbered line starts a new question,
 * A-D lines fill the options, and the answer line sets the correct option. Lines
 * before the first option continue the question text (multi-line questions). Lines
 * that fit nowhere are reported as global issues with their line numbers.
 */
export function parseBulkQuizText(text: string): ParseBulkQuizResult {
  const lines = text.replace(/\r\n/g, '\n').split('\n');

  const items: ParsedQuizItem[] = [];
  const globalIssues: ParseIssue[] = [];
  let draft: Draft | null = null;
  // Tracks whether we have started reading options for the current question,
  // so stray continuation lines are only appended while still in the question.
  let seenOption = false;

  const flush = () => {
    if (draft) {
      items.push(finalizeDraft(draft, items.length));
      draft = null;
      seenOption = false;
    }
  };

  lines.forEach((rawLine, i) => {
    const lineNumber = i + 1;
    const line = rawLine.trim();
    if (!line) return;

    // Order matters: answer line before option line before question line,
    // otherwise "Answer:..." or "A...." could be mis-classified.
    const answerMatch = line.match(ANSWER_RE);
    if (answerMatch) {
      const letter = answerMatch[1].toUpperCase();
      if (!draft) {
        globalIssues.push({
          lineNumber,
          text: truncate(line),
          message: 'Answer line appears before any numbered question.',
        });
        return;
      }
      if (draft.answerSeen) draft.duplicateAnswer = true;
      draft.correct_answer = letter;
      draft.answerSeen = true;
      return;
    }
    // An answer label with no readable letter ("Jawaban:" alone).
    if (ANSWER_LABEL_RE.test(line) && draft) {
      draft.answerSeen = true;
      // Leave correct_answer empty so finalize reports the missing answer clearly.
      return;
    }

    const optionMatch = line.match(OPTION_RE);
    if (optionMatch) {
      const letter = optionMatch[1].toUpperCase() as keyof typeof OPTION_KEYS;
      if (!draft) {
        globalIssues.push({
          lineNumber,
          text: truncate(line),
          message: `Option ${letter} appears before any numbered question.`,
        });
        return;
      }
      // Duplicate option letter — keep the latest value, but flag it as a warning.
      if (draft.optionsSeen.has(letter)) draft.duplicateOptions.add(letter);
      draft[OPTION_KEYS[letter]] = optionMatch[2];
      draft.optionsSeen.add(letter);
      seenOption = true;
      return;
    }

    const questionMatch = line.match(QUESTION_RE);
    if (questionMatch) {
      flush();
      draft = emptyDraft(lineNumber);
      draft.question = questionMatch[2];
      return;
    }

    // Unmatched line. If we're still reading a question's text, treat it as a
    // continuation. Otherwise it's stray text we couldn't place.
    if (draft && !seenOption) {
      draft.question = draft.question ? `${draft.question} ${line}` : line;
    } else {
      globalIssues.push({
        lineNumber,
        text: truncate(line),
        message: draft
          ? 'Line not recognized as an option or answer — it was ignored.'
          : 'Line not recognized as a question, option, or answer — it was ignored.',
      });
    }
  });

  flush();

  const validCount = items.filter((item) => item.isValid).length;

  return {
    items,
    globalIssues,
    validCount,
    invalidCount: items.length - validCount,
    isEmpty: text.trim().length > 0 && items.length === 0,
  };
}
