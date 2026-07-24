import Link from "next/link";
import type { LessonStatus } from "@/types/database";

interface LessonCardProps {
  lessonId: string;
  title: string;
  status: LessonStatus;
}

const STATUS_STYLES: Record<LessonStatus, string> = {
  locked: "border-zinc-200 bg-zinc-100 text-zinc-400 dark:border-zinc-800 dark:bg-zinc-900",
  available:
    "border-emerald-500 bg-emerald-50 text-emerald-900 hover:bg-emerald-100 dark:bg-emerald-950 dark:text-emerald-100",
  completed:
    "border-amber-400 bg-amber-50 text-amber-900 hover:bg-amber-100 dark:bg-amber-950 dark:text-amber-100",
};

const STATUS_ICON: Record<LessonStatus, string> = {
  locked: "🔒",
  available: "▶️",
  completed: "⭐",
};

export function LessonCard({ lessonId, title, status }: LessonCardProps) {
  const content = (
    <div
      className={`flex items-center gap-3 rounded-2xl border-2 px-4 py-4 font-semibold transition-colors ${STATUS_STYLES[status]}`}
    >
      <span className="text-2xl leading-none">{STATUS_ICON[status]}</span>
      <span>{title}</span>
    </div>
  );

  if (status === "locked") {
    return <div aria-disabled="true">{content}</div>;
  }

  return <Link href={`/lesson/${lessonId}`}>{content}</Link>;
}
