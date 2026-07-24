const MAX_HEARTS = 5;

interface HeartsBarProps {
  hearts: number;
}

export function HeartsBar({ hearts }: HeartsBarProps) {
  return (
    <div className="flex items-center gap-1" aria-label={`${hearts} cœurs restants`}>
      {Array.from({ length: MAX_HEARTS }, (_, i) => (
        <span key={i} className="text-xl leading-none">
          {i < hearts ? "❤️" : "🖤"}
        </span>
      ))}
    </div>
  );
}
