interface StreakBadgeProps {
  streak: number;
}

export function StreakBadge({ streak }: StreakBadgeProps) {
  return (
    <div className="flex items-center gap-1.5 rounded-full bg-orange-100 px-3 py-1 dark:bg-orange-950">
      <span className="text-lg leading-none">🔥</span>
      <span className="text-sm font-bold text-orange-600 dark:text-orange-400">
        {streak} {streak > 1 ? "jours" : "jour"}
      </span>
    </div>
  );
}
