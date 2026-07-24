const XP_PER_LEVEL = 100;

interface XPBarProps {
  xp: number;
}

export function XPBar({ xp }: XPBarProps) {
  const level = Math.floor(xp / XP_PER_LEVEL) + 1;
  const progressInLevel = xp % XP_PER_LEVEL;

  return (
    <div className="flex w-full items-center gap-3">
      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-amber-400 text-sm font-bold text-amber-950">
        {level}
      </span>
      <div className="h-3 flex-1 overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800">
        <div
          className="h-full rounded-full bg-amber-400 transition-all"
          style={{ width: `${progressInLevel}%` }}
        />
      </div>
      <span className="shrink-0 text-sm font-semibold text-zinc-500">{xp} XP</span>
    </div>
  );
}
