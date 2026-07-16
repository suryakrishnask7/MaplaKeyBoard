import Link from "next/link";

interface LessonCardProps {
  id: number | string;
  title: string;
  text: string;
  type: "default" | "custom";
  isActive?: boolean;
  onDelete?: (id: string) => void; // only for custom lessons
}

export default function LessonCard({
  id,
  title,
  text,
  type,
  isActive = false,
  onDelete,
}: LessonCardProps) {
  const practiceUrl = `/practice?type=${type}&id=${id}`;

  return (
    <div
      className={`group relative flex flex-col justify-between overflow-hidden rounded-xl border p-5 bg-theme-card transition-all duration-200 shadow-sm ${
        isActive
          ? "border-theme-accent ring-1 ring-theme-accent/50"
          : "border-theme-border/50 hover:border-theme-accent/50 hover:shadow-md hover:-translate-y-0.5"
      }`}
    >
      <div className="flex-1">
        <div className="flex items-center justify-between gap-2 mb-2">
          <h3 className="font-sans font-bold text-lg text-theme-text group-hover:text-theme-accent transition-colors duration-250">
            {title}
          </h3>
          <span className="text-[10px] uppercase font-mono tracking-widest text-theme-inactive bg-theme-border/30 px-2 py-0.5 rounded">
            {type === "custom" ? "Custom" : "Standard"}
          </span>
        </div>
        
        {/* Lesson text preview */}
        <p className="font-mono text-sm text-theme-inactive leading-relaxed break-all bg-theme-bg/30 p-2.5 rounded-lg border border-theme-border/20 mb-4 select-none">
          {text.length > 80 ? `${text.slice(0, 80)}...` : text}
        </p>
      </div>

      <div className="flex items-center justify-between gap-4 mt-auto">
        <Link
          href={practiceUrl}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-theme-accent hover:underline group/btn focus:outline-none"
        >
          <span>Start Practice</span>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={2}
            stroke="currentColor"
            className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
          </svg>
        </Link>

        {type === "custom" && onDelete && (
          <button
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              onDelete(id.toString());
            }}
            className="p-1.5 rounded-lg text-theme-inactive hover:text-theme-wrong hover:bg-theme-wrong/10 transition-all focus:outline-none"
            title="Delete Custom Lesson"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
              className="w-4 h-4"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0"
              />
            </svg>
          </button>
        )}
      </div>
    </div>
  );
}
