import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { ExerciseRunner } from "@/components/exercises/ExerciseRunner";
import type { ExerciseWithVocabulary } from "@/types/exercises";

export default async function LessonPage({
  params,
}: {
  params: Promise<{ lessonId: string }>;
}) {
  const { lessonId } = await params;
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const [{ data: exercises }, { data: profile }] = await Promise.all([
    supabase
      .from("exercises")
      .select("*, vocabulary(*)")
      .eq("lesson_id", lessonId)
      .order("order_index", { ascending: true }),
    supabase.from("profiles").select("*").eq("id", user.id).single(),
  ]);

  if (!exercises || exercises.length === 0) {
    redirect("/learn");
  }

  return (
    <ExerciseRunner
      userId={user.id}
      lessonId={lessonId}
      exercises={exercises as unknown as ExerciseWithVocabulary[]}
      initialHearts={profile?.hearts ?? 5}
      initialXp={profile?.xp ?? 0}
    />
  );
}
