"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import type { ExerciseWithVocabulary } from "@/types/exercises";
import { checkAnswer, checkReorderAnswer } from "@/lib/exercises/answer-check";
import { addXp, completeLesson, decrementHearts, XP_PER_CORRECT_ANSWER } from "@/lib/exercises/progress";
import { HeartsBar } from "@/components/ui/HeartsBar";
import { XPBar } from "@/components/ui/XPBar";
import { QcmExercise } from "@/components/exercises/QcmExercise";
import { ReorderExercise } from "@/components/exercises/ReorderExercise";

interface ExerciseRunnerProps {
  userId: string;
  lessonId: string;
  exercises: ExerciseWithVocabulary[];
  initialHearts: number;
  initialXp: number;
}

interface Feedback {
  isCorrect: boolean;
  mutationNote: string | null;
  correctAnswer: string;
}

export function ExerciseRunner({
  userId,
  lessonId,
  exercises,
  initialHearts,
  initialXp,
}: ExerciseRunnerProps) {
  const router = useRouter();
  const [supabase] = useState(() => createClient());
  const [index, setIndex] = useState(0);
  const [hearts, setHearts] = useState(initialHearts);
  const [xp, setXp] = useState(initialXp);
  const [correctCount, setCorrectCount] = useState(0);
  const [feedback, setFeedback] = useState<Feedback | null>(null);
  const [finished, setFinished] = useState(false);

  const exercise = exercises[index];
  const outOfHearts = hearts <= 0;

  async function handleAnswer(userAnswer: string) {
    if (feedback) return;

    const result =
      exercise.type === "reorder"
        ? checkReorderAnswer(userAnswer.split(" "), exercise.correct_answer)
        : checkAnswer(userAnswer, exercise.correct_answer, exercise.vocabulary?.mutation_notes);

    setFeedback({
      isCorrect: result.isCorrect,
      mutationNote: result.mutationNote,
      correctAnswer: exercise.correct_answer,
    });

    if (result.isCorrect) {
      const newXp = await addXp(supabase, userId, xp, XP_PER_CORRECT_ANSWER);
      setXp(newXp);
      setCorrectCount((c) => c + 1);
    } else {
      const newHearts = await decrementHearts(supabase, userId, hearts);
      setHearts(newHearts);
    }
  }

  async function handleContinue() {
    const isLast = index === exercises.length - 1;
    setFeedback(null);

    if (isLast) {
      const score = Math.round((correctCount / exercises.length) * 100);
      await completeLesson(supabase, userId, lessonId, score);
      setFinished(true);
      return;
    }

    setIndex((i) => i + 1);
  }

  if (outOfHearts && !finished) {
    return (
      <div className="flex flex-col items-center gap-4 py-16 text-center">
        <p className="text-4xl">💔</p>
        <h2 className="text-2xl font-bold">Plus de cœurs !</h2>
        <p className="text-zinc-500">Reviens plus tard pour continuer la leçon.</p>
        <button
          type="button"
          onClick={() => router.push("/learn")}
          className="mt-2 rounded-2xl bg-zinc-900 px-6 py-2.5 font-bold text-white dark:bg-zinc-100 dark:text-zinc-900"
        >
          Retour à l&apos;arbre de compétences
        </button>
      </div>
    );
  }

  if (finished) {
    return (
      <div className="flex flex-col items-center gap-4 py-16 text-center">
        <p className="text-4xl">🎉</p>
        <h2 className="text-2xl font-bold">Leçon terminée !</h2>
        <p className="text-zinc-500">
          {correctCount} / {exercises.length} bonnes réponses · +{xp - initialXp} XP
        </p>
        <button
          type="button"
          onClick={() => router.push("/learn")}
          className="mt-2 rounded-2xl bg-emerald-600 px-6 py-2.5 font-bold text-white hover:bg-emerald-700"
        >
          Continuer
        </button>
      </div>
    );
  }

  return (
    <div className="mx-auto flex w-full max-w-xl flex-col gap-6 px-4 py-6">
      <div className="flex items-center gap-4">
        <div className="h-2 flex-1 overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800">
          <div
            className="h-full rounded-full bg-emerald-500 transition-all"
            style={{ width: `${(index / exercises.length) * 100}%` }}
          />
        </div>
        <HeartsBar hearts={hearts} />
      </div>

      <XPBar xp={xp} />

      {exercise.type === "reorder" ? (
        <ReorderExercise exercise={exercise} onAnswer={handleAnswer} disabled={!!feedback} />
      ) : (
        <QcmExercise exercise={exercise} onAnswer={handleAnswer} disabled={!!feedback} />
      )}

      {feedback && (
        <div
          className={`flex flex-col gap-2 rounded-2xl border-2 p-4 ${
            feedback.isCorrect
              ? "border-emerald-500 bg-emerald-50 dark:bg-emerald-950"
              : "border-rose-500 bg-rose-50 dark:bg-rose-950"
          }`}
        >
          <p className="font-bold">
            {feedback.isCorrect ? "Mat eo ! (Correct !)" : "Faziek (Incorrect)"}
          </p>
          {!feedback.isCorrect && (
            <p className="text-sm">
              Réponse attendue : <span className="font-semibold">{feedback.correctAnswer}</span>
            </p>
          )}
          {feedback.mutationNote && (
            <p className="text-sm text-zinc-600 dark:text-zinc-300">
              💡 {feedback.mutationNote}
            </p>
          )}
          <button
            type="button"
            onClick={handleContinue}
            className="mt-2 self-start rounded-2xl bg-zinc-900 px-6 py-2.5 font-bold text-white dark:bg-zinc-100 dark:text-zinc-900"
          >
            Continuer
          </button>
        </div>
      )}
    </div>
  );
}
