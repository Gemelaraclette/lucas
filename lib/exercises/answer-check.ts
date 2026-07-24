import type { ExerciseAnswerResult } from "@/types/exercises";
import { detectMutation } from "@/lib/exercises/mutations";

/**
 * Normalizes an answer for comparison: lowercase, trimmed, collapsed
 * whitespace, unified apostrophes (Breton uses both "'" and the typographic
 * "’" interchangeably, e.g. "c'h" / "c’h"), and stripped trailing punctuation.
 */
export function normalizeAnswer(raw: string): string {
  return raw
    .toLowerCase()
    .trim()
    .replace(/[’ʼ]/g, "'")
    .replace(/[.,!?]/g, "")
    .replace(/\s+/g, " ");
}

/**
 * Compares a user's answer against the expected answer.
 *
 * If the answer doesn't match verbatim but matches once a known Breton
 * consonant mutation is applied, it's still accepted — the returned
 * `mutationNote` explains which rule was recognized so the UI can surface
 * it instead of just marking the attempt wrong.
 */
export function checkAnswer(
  userAnswer: string,
  correctAnswer: string,
  vocabularyMutationNote?: string | null,
): ExerciseAnswerResult {
  const normalizedUser = normalizeAnswer(userAnswer);
  const normalizedCorrect = normalizeAnswer(correctAnswer);

  if (normalizedUser === normalizedCorrect) {
    return { isCorrect: true, mutationNote: null };
  }

  const detectedRule = detectMutation(normalizedCorrect, normalizedUser);
  if (detectedRule) {
    return {
      isCorrect: true,
      mutationNote: vocabularyMutationNote ?? detectedRule,
    };
  }

  return { isCorrect: false, mutationNote: null };
}

/** Normalizes a reorder exercise answer expressed as space-separated words. */
export function checkReorderAnswer(
  userWords: string[],
  correctAnswer: string,
): ExerciseAnswerResult {
  return checkAnswer(userWords.join(" "), correctAnswer);
}
