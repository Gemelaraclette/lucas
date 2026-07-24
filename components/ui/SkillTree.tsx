import { LessonCard } from "@/components/ui/LessonCard";
import type { LessonStatus } from "@/types/database";

export interface SkillTreeLesson {
  id: string;
  title: string;
  status: LessonStatus;
}

export interface SkillTreeUnit {
  id: string;
  title: string;
  lessons: SkillTreeLesson[];
}

interface SkillTreeProps {
  units: SkillTreeUnit[];
}

export function SkillTree({ units }: SkillTreeProps) {
  return (
    <div className="mx-auto flex w-full max-w-md flex-col gap-8">
      {units.map((unit) => (
        <section key={unit.id} className="flex flex-col gap-3">
          <h2 className="text-lg font-bold text-zinc-700 dark:text-zinc-200">{unit.title}</h2>
          <div className="flex flex-col gap-3">
            {unit.lessons.map((lesson) => (
              <LessonCard
                key={lesson.id}
                lessonId={lesson.id}
                title={lesson.title}
                status={lesson.status}
              />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
