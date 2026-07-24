import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { buildSkillTree } from "@/lib/learn/build-skill-tree";
import { SkillTree } from "@/components/ui/SkillTree";
import { HeartsBar } from "@/components/ui/HeartsBar";
import { XPBar } from "@/components/ui/XPBar";
import { StreakBadge } from "@/components/ui/StreakBadge";

export default async function LearnCoursePage({
  params,
}: {
  params: Promise<{ courseId: string }>;
}) {
  const { courseId } = await params;
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const [{ data: course }, { data: units }, { data: profile }] = await Promise.all([
    supabase.from("courses").select("*").eq("id", courseId).single(),
    supabase.from("units").select("*").eq("course_id", courseId),
    supabase.from("profiles").select("*").eq("id", user.id).single(),
  ]);

  if (!course) redirect("/learn");

  const unitIds = (units ?? []).map((u) => u.id);
  const [{ data: lessons }, { data: progress }] = await Promise.all([
    unitIds.length
      ? supabase.from("lessons").select("*").in("unit_id", unitIds)
      : Promise.resolve({ data: [] }),
    supabase.from("user_progress").select("*").eq("user_id", user.id),
  ]);

  const skillTreeUnits = buildSkillTree(units ?? [], lessons ?? [], progress ?? []);

  return (
    <div className="mx-auto flex w-full max-w-md flex-col gap-8 px-4 py-8">
      <header className="flex items-center justify-between">
        <HeartsBar hearts={profile?.hearts ?? 5} />
        <StreakBadge streak={profile?.streak ?? 0} />
      </header>

      <XPBar xp={profile?.xp ?? 0} />

      <div>
        <h1 className="mb-1 text-2xl font-bold">{course.name}</h1>
        {course.description && (
          <p className="text-sm text-zinc-500">{course.description}</p>
        )}
      </div>

      <SkillTree units={skillTreeUnits} />
    </div>
  );
}
