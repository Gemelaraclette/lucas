"use client";

import { useState } from "react";
import type { ExerciseComponentProps } from "@/types/exercises";

export function QcmExercise({ exercise, onAnswer, disabled }: ExerciseComponentProps) {
  const [selected, setSelected] = useState<string | null>(null);
  const options = (exercise.options as string[] | null) ?? [];

  function handleSelect(option: string) {
    if (disabled) return;
    setSelected(option);
    onAnswer(option);
  }

  return (
    <div className="flex flex-col gap-4">
      <p className="text-xl font-semibold text-zinc-900 dark:text-zinc-50">
        {exercise.prompt}
      </p>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {options.map((option) => (
          <button
            key={option}
            type="button"
            disabled={disabled}
            onClick={() => handleSelect(option)}
            className={`rounded-2xl border-2 px-4 py-3 text-left text-base font-medium transition-colors disabled:cursor-not-allowed ${
              selected === option
                ? "border-emerald-500 bg-emerald-50 dark:bg-emerald-950"
                : "border-zinc-200 bg-white hover:border-zinc-300 dark:border-zinc-700 dark:bg-zinc-900 dark:hover:border-zinc-600"
            }`}
          >
            {option}
          </button>
        ))}
      </div>
    </div>
  );
}
