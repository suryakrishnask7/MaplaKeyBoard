import { DEFAULT_LESSONS } from "@/data/lessons";
import LessonCard from "@/components/LessonCard";

export const metadata = {
  title: "MaplaKeyBoard | Typing Lessons",
  description: "Browse structured lessons from Home Row basics to Mixed Row practices to build keyboard muscle memory.",
};

export default function LessonsPage() {
  return (
    <div className="flex-grow flex flex-col py-6">
      <div className="mb-8">
        <h1 className="text-3xl font-sans font-black tracking-wider text-theme-text mb-2 flex items-center gap-2">
          {/* Graduation Cap Icon */}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={2}
            stroke="currentColor"
            className="w-8 h-8 text-theme-accent"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M4.26 10.147a60.438 60.438 0 00-.491 6.347A48.62 48.62 0 0112 20.9c4.756 0 8.773-3.162 10.065-7.498a60.78 60.78 0 00-.49-6.353M12 4.5l10.065 4.314a1.75 1.75 0 010 3.228L12 16.5 1.935 12.042a1.75 1.75 0 010-3.228L12 4.5z"
            />
          </svg>
          <span>Standard Lessons</span>
        </h1>
        <p className="text-theme-inactive text-sm font-sans max-w-xl">
          Follow these structured touch typing practice modules. Begin with the Home Row, and work your way up to full mixed keyboard layouts.
        </p>
      </div>

      {/* Grid List */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {DEFAULT_LESSONS.map((lesson) => (
          <LessonCard
            key={lesson.id}
            id={lesson.id}
            title={lesson.title}
            text={lesson.text}
            type="default"
          />
        ))}
      </div>
    </div>
  );
}
