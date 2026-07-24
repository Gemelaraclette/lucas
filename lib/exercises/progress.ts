import type { SupabaseClient } from "@supabase/supabase-js";
import type { Database } from "@/types/database";

const XP_PER_CORRECT_ANSWER = 10;

export { XP_PER_CORRECT_ANSWER };

/** Decrements hearts by one (floored at 0) and returns the new count. */
export async function decrementHearts(
  supabase: SupabaseClient<Database>,
  userId: string,
  currentHearts: number,
): Promise<number> {
  const newHearts = Math.max(0, currentHearts - 1);
  await supabase
    .from("profiles")
    .update({ hearts: newHearts })
    .eq("id", userId);
  return newHearts;
}

/** Adds XP and returns the new total. */
export async function addXp(
  supabase: SupabaseClient<Database>,
  userId: string,
  currentXp: number,
  amount: number = XP_PER_CORRECT_ANSWER,
): Promise<number> {
  const newXp = currentXp + amount;
  await supabase.from("profiles").update({ xp: newXp }).eq("id", userId);
  return newXp;
}

/** Marks a lesson as completed with the given score (percentage 0-100). */
export async function completeLesson(
  supabase: SupabaseClient<Database>,
  userId: string,
  lessonId: string,
  score: number,
): Promise<void> {
  await supabase.from("user_progress").upsert({
    user_id: userId,
    lesson_id: lessonId,
    status: "completed",
    score,
    completed_at: new Date().toISOString(),
  });
}
