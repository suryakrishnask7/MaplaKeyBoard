interface ProgressBarProps {
  percentage: number;
}

export default function ProgressBar({ percentage }: ProgressBarProps) {
  return (
    <div className="w-full bg-theme-border/30 h-1.5 rounded-full overflow-hidden transition-colors">
      <div
        className="bg-theme-accent h-full rounded-full transition-all duration-300 ease-out"
        style={{ width: `${Math.min(Math.max(percentage, 0), 100)}%` }}
      />
    </div>
  );
}
