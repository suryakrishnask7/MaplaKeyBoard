interface StatsBarProps {
  wpm: number;
  accuracy: number;
  elapsedTime: number;
  charactersTyped: number;
  totalCharacters: number;
  errorCount: number;
}

export default function StatsBar({
  wpm,
  accuracy,
  elapsedTime,
  charactersTyped,
  totalCharacters,
  errorCount,
}: StatsBarProps) {
  return (
    <div className="grid grid-cols-2 gap-4 md:grid-cols-4 w-full bg-theme-card border border-theme-border/50 rounded-xl p-6 transition-all duration-300 shadow-sm">
      {/* WPM */}
      <div className="flex flex-col items-center justify-center p-2">
        <span className="text-3xl md:text-4xl font-mono font-bold text-theme-accent transition-all">
          {wpm}
        </span>
        <span className="text-xs uppercase tracking-wider text-theme-inactive mt-1 font-semibold">
          WPM
        </span>
      </div>

      {/* Accuracy */}
      <div className="flex flex-col items-center justify-center p-2">
        <span className="text-3xl md:text-4xl font-mono font-bold text-theme-accent transition-all">
          {accuracy}%
        </span>
        <span className="text-xs uppercase tracking-wider text-theme-inactive mt-1 font-semibold">
          Accuracy
        </span>
      </div>

      {/* Time */}
      <div className="flex flex-col items-center justify-center p-2">
        <span className="text-3xl md:text-4xl font-mono font-bold text-theme-accent transition-all">
          {elapsedTime}s
        </span>
        <span className="text-xs uppercase tracking-wider text-theme-inactive mt-1 font-semibold">
          Time
        </span>
      </div>

      {/* Progress & Errors */}
      <div className="flex flex-col items-center justify-center p-2">
        <span className="text-xl md:text-2xl font-mono font-bold text-theme-accent transition-all flex flex-col items-center">
          <div>
            {charactersTyped} <span className="text-sm text-theme-inactive">/ {totalCharacters}</span>
          </div>
          {errorCount > 0 && (
            <span className="text-xs text-theme-wrong font-semibold mt-0.5">
              {errorCount} {errorCount === 1 ? "error" : "errors"}
            </span>
          )}
        </span>
        <span className="text-xs uppercase tracking-wider text-theme-inactive mt-1 font-semibold">
          Progress
        </span>
      </div>
    </div>
  );
}
