import Link from "next/link";

export default function Home() {
  return (
    <div className="flex-1 flex flex-col items-center justify-center py-12 md:py-20 max-w-3xl mx-auto text-center">
      {/* Visual Accent Keyboard Graphic */}
      <div className="mb-6 inline-flex items-center justify-center p-4 bg-theme-card/60 border border-theme-border/40 rounded-full shadow-inner animate-fade-in">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={1.5}
          stroke="currentColor"
          className="w-12 h-12 text-theme-accent animate-pulse"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M4.5 10.5h15M4.5 13.5h15m-15 3h15M3.75 6H20.25C21.244 6 22 6.756 22 7.75v10.5c0 .994-.756 1.75-1.75 1.75H3.75A1.75 1.75 0 012 18.25V7.75C2 6.756 2.756 6 3.75 6z"
          />
        </svg>
      </div>

      {/* Main Headers */}
      <h1 className="font-mono text-5xl md:text-6xl font-black tracking-wider text-theme-text mb-4">
        Mapla<span className="text-theme-accent">KeyBoard</span>
      </h1>
      <p className="text-lg md:text-xl text-theme-inactive max-w-xl mx-auto leading-relaxed font-sans mb-12">
        Learn touch typing one lesson at a time.
      </p>

      {/* CTA Buttons */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 w-full max-w-2xl px-4 mb-16">
        <Link
          href="/practice"
          className="group flex flex-col items-center justify-between p-6 bg-theme-accent hover:bg-theme-accent/90 text-[#1e1f22] rounded-xl font-bold shadow-md transition-all hover:scale-[1.03] active:scale-[0.98]"
        >
          <span className="text-lg mb-1">Start Practice</span>
          <span className="text-xs font-normal opacity-80 group-hover:opacity-100 transition-opacity">
            Jump into active lesson
          </span>
        </Link>

        <Link
          href="/lessons"
          className="group flex flex-col items-center justify-between p-6 bg-theme-card border border-theme-border/50 hover:border-theme-accent/50 text-theme-text rounded-xl font-bold shadow-sm transition-all hover:scale-[1.03] active:scale-[0.98]"
        >
          <span className="text-lg mb-1">Lessons</span>
          <span className="text-xs font-normal text-theme-inactive group-hover:text-theme-text transition-colors">
            8 touch typing modules
          </span>
        </Link>

        <Link
          href="/custom"
          className="group flex flex-col items-center justify-between p-6 bg-theme-card border border-theme-border/50 hover:border-theme-accent/50 text-theme-text rounded-xl font-bold shadow-sm transition-all hover:scale-[1.03] active:scale-[0.98]"
        >
          <span className="text-lg mb-1">Custom Lessons</span>
          <span className="text-xs font-normal text-theme-inactive group-hover:text-theme-text transition-colors">
            Practice your own text
          </span>
        </Link>
      </div>

      {/* Keyboard Shortcuts Hint box */}
      <div className="p-4 bg-theme-card/30 border border-theme-border/20 rounded-xl max-w-md w-full mx-auto select-none font-sans text-xs text-theme-inactive flex items-center justify-center gap-4">
        <div>
          Press <kbd className="px-1.5 py-0.5 rounded bg-theme-card border border-theme-border text-theme-text font-mono text-[10px]">esc</kbd> or <kbd className="px-1.5 py-0.5 rounded bg-theme-card border border-theme-border text-theme-text font-mono text-[10px]">enter</kbd> to restart practice
        </div>
      </div>
    </div>
  );
}
