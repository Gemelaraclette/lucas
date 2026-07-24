import type { Exercise, Vocabulary } from "@/types/database";

export interface ExerciseAnswerResult {
  isCorrect: boolean;
  /** Set when the raw answer matched only after applying a known mutation rule. */
  mutationNote: string | null;
}

export interface ExerciseWithVocabulary extends Exercise {
  vocabulary: Vocabulary | null;
}

export interface ExerciseComponentProps {
  exercise: ExerciseWithVocabulary;
  onAnswer: (userAnswer: string) => void;
  disabled: boolean;
}
