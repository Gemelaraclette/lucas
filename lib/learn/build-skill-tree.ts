import type { Lesson, Unit, UserProgress } from "@/types/database";
import type { SkillTreeUnit } from "@/components/ui/SkillTree";

/**
 * Determines lesson status from scratch: the first lesson (in course order)
 * that isn't completed yet is "available", everything before it is
 * "completed", and everything after it is "locked".
 */
export function buildSkillTree(
  units: Unit[],
  lessons: Lesson[],
  progress: UserProgress[],
): SkillTreeUnit[] {
  const sortedUnits = [...units].sort((a, b) => a.order_index - b.order_index);
  const progressByLesson = new Map(progress.map((p) => [p.lesson_id, p]));

  const lessonsByUnit = new Map<string, Lesson[]>();
  for (const lesson of lessons) {
    const list = lessonsByUnit.get(lesson.unit_id) ?? [];
    list.push(lesson);
    lessonsByUnit.set(lesson.unit_id, list);
  }
  for (const list of lessonsByUnit.values()) {
    list.sort((a, b) => a.order_index - b.order_index);
  }

  let nextAvailableAssigned = false;

  return sortedUnits.map((unit) => ({
    id: unit.id,
    title: unit.title,
    lessons: (lessonsByUnit.get(unit.id) ?? []).map((lesson) => {
      const isCompleted = progressByLesson.get(lesson.id)?.status === "completed";
      if (isCompleted) {
        return { id: lesson.id, title: lesson.title, status: "completed" as const };
      }
      if (!nextAvailableAssigned) {
        nextAvailableAssigned = true;
        return { id: lesson.id, title: lesson.title, status: "available" as const };
      }
      return { id: lesson.id, title: lesson.title, status: "locked" as const };
    }),
  }));
}
