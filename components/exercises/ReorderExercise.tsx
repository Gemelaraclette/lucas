"use client";

import { useMemo, useState } from "react";
import type { ExerciseComponentProps } from "@/types/exercises";

interface Token {
  id: string;
  word: string;
}

function toTokens(words: string[]): Token[] {
  return words.map((word, index) => ({ id: `${word}-${index}`, word }));
}

export function ReorderExercise({ exercise, onAnswer, disabled }: ExerciseComponentProps) {
  const scrambledWords = useMemo(
    () => (exercise.options as string[] | null) ?? [],
    [exercise.options],
  );
  const [available, setAvailable] = useState<Token[]>(() => toTokens(scrambledWords));
  const [selected, setSelected] = useState<Token[]>([]);

  function moveToSelected(token: Token) {
    if (disabled) return;
    setAvailable((prev) => prev.filter((t) => t.id !== token.id));
    setSelected((prev) => [...prev, token]);
  }

  function moveToAvailable(token: Token) {
    if (disabled) return;
    setSelected((prev) => prev.filter((t) => t.id !== token.id));
    setAvailable((prev) => [...prev, token]);
  }

  function handleSubmit() {
    if (disabled || selected.length === 0) return;
    onAnswer(selected.map((t) => t.word).join(" "));
  }

  return (
    <div className="flex flex-col gap-4">
      <p className="text-xl font-semibold text-zinc-900 dark:text-zinc-50">
        {exercise.prompt}
      </p>

      <div className="min-h-14 flex flex-wrap gap-2 rounded-2xl border-2 border-dashed border-zinc-300 p-3 dark:border-zinc-700">
        {selected.length === 0 && (
          <span className="text-sm text-zinc-400">Touchez les mots ci-dessous</span>
        )}
        {selected.map((token) => (
          <button
            key={token.id}
            type="button"
            disabled={disabled}
            onClick={() => moveToAvailable(token)}
            className="rounded-xl border-2 border-emerald-500 bg-emerald-50 px-3 py-2 text-base font-medium disabled:cursor-not-allowed dark:bg-emerald-950"
          >
            {token.word}
          </button>
        ))}
      </div>

      <div className="flex flex-wrap gap-2">
        {available.map((token) => (
          <button
            key={token.id}
            type="button"
            disabled={disabled}
            onClick={() => moveToSelected(token)}
            className="rounded-xl border-2 border-zinc-200 bg-white px-3 py-2 text-base font-medium disabled:cursor-not-allowed dark:border-zinc-700 dark:bg-zinc-900"
          >
            {token.word}
          </button>
        ))}
      </div>

      <button
        type="button"
        disabled={disabled || selected.length === 0}
        onClick={handleSubmit}
        className="mt-2 self-start rounded-2xl bg-emerald-600 px-6 py-2.5 font-bold text-white transition-colors hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-40"
      >
        Vérifier
      </button>
    </div>
  );
}
