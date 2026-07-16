"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { DEFAULT_LESSONS, Lesson } from "@/data/lessons";
import { useTyping } from "@/hooks/useTyping";
import TypingArea from "@/components/TypingArea";
import StatsBar from "@/components/StatsBar";
import ProgressBar from "@/components/ProgressBar";

interface CustomLesson {
  id: string;
  title: string;
  text: string;
}

function PracticeContent() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const type = searchParams.get("type") || "default";
  const id = searchParams.get("id");

  const [lesson, setLesson] = useState<Lesson | CustomLesson | null>(null);
  const [nextLessonUrl, setNextLessonUrl] = useState<string | null>(null);
  const [mounted, setMounted] = useState(false);

  // Load lesson based on search parameters
  useEffect(() => {
    setMounted(true);
    if (type === "custom" && id) {
      const stored = localStorage.getItem("maplakeboard_custom_lessons");
      if (stored) {
        try {
          const customLessons: CustomLesson[] = JSON.parse(stored);
          const found = customLessons.find((l) => l.id === id);
          if (found) {
            setLesson(found);
            // Determine next custom lesson
            const currentIndex = customLessons.findIndex((l) => l.id === id);
            if (currentIndex !== -1 && currentIndex < customLessons.length - 1) {
              const next = customLessons[currentIndex + 1];
              setNextLessonUrl(`/practice?type=custom&id=${next.id}`);
            } else {
              setNextLessonUrl(null);
            }
            return;
          }
        } catch (e) {
          console.error("Error reading custom lessons:", e);
        }
      }
      // Fallback if custom lesson not found
      router.replace("/practice?type=default&id=1");
    } else {
      // Default standard lesson
      const lessonId = id ? parseInt(id, 10) : 1;
      const found = DEFAULT_LESSONS.find((l) => l.id === lessonId) || DEFAULT_LESSONS[0];
      setLesson(found);

      // Determine next standard lesson
      const currentIndex = DEFAULT_LESSONS.findIndex((l) => l.id === found.id);
      if (currentIndex !== -1 && currentIndex < DEFAULT_LESSONS.length - 1) {
        const next = DEFAULT_LESSONS[currentIndex + 1];
        setNextLessonUrl(`/practice?type=default&id=${next.id}`);
      } else {
        setNextLessonUrl(null);
      }
    }
  }, [type, id, router]);

  // Pass active text to typing state hook
  const activeText = lesson?.text || "";
  const {
    charStates,
    currentIndex,
    status,
    elapsedTime,
    wpm,
    accuracy,
    charactersTyped,
    errorCount,
    completedPercentage,
    reset,
    handleKeyDown,
  } = useTyping(activeText);

  // Ensure window key events are delegated when typing is active
  useEffect(() => {
    const handleGlobalKeyDown = (e: KeyboardEvent) => {
      // If completed, check for enter/esc to restart
      if (status === "completed" && (e.key === "Enter" || e.key === "Escape")) {
        reset();
      }
    };
    window.addEventListener("keydown", handleGlobalKeyDown);
    return () => window.removeEventListener("keydown", handleGlobalKeyDown);
  }, [status, reset]);

  if (!mounted || !lesson) {
    return (
      <div className="flex-grow flex flex-col items-center justify-center py-12">
        <span className="text-theme-inactive font-mono animate-pulse">Loading arena...</span>
      </div>
    );
  }

  return (
    <div className="flex-grow flex flex-col justify-center py-6 max-w-3xl mx-auto w-full space-y-6">
      {/* Lesson Info Header */}
      <div className="flex items-center justify-between">
        <div>
          <span className="text-[10px] uppercase font-mono tracking-widest text-theme-inactive bg-theme-border/40 px-2 py-0.5 rounded">
            {type === "custom" ? "Custom Lesson" : `Lesson ${lesson.id}`}
          </span>
          <h1 className="text-2xl font-sans font-black text-theme-text mt-1">
            {lesson.title}
          </h1>
        </div>

        {/* Live status badge */}
        <div className="flex items-center gap-2">
          <span
            className={`w-2.5 h-2.5 rounded-full ${
              status === "completed"
                ? "bg-theme-correct"
                : status === "typing"
                ? "bg-theme-accent animate-pulse"
                : "bg-theme-inactive"
            }`}
          />
          <span className="text-xs font-semibold text-theme-inactive uppercase tracking-wider">
            {status === "completed"
              ? "Completed"
              : status === "typing"
              ? "Typing"
              : "Idle"}
          </span>
        </div>
      </div>

      {/* Progress Bar */}
      <ProgressBar percentage={completedPercentage} />

      {/* Typing Workspace */}
      <TypingArea
        targetText={activeText}
        charStates={charStates}
        currentIndex={currentIndex}
        onKeyDown={handleKeyDown}
        status={status}
      />

      {/* Metrics Dashboard */}
      <StatsBar
        wpm={wpm}
        accuracy={accuracy}
        elapsedTime={elapsedTime}
        charactersTyped={charactersTyped}
        totalCharacters={activeText.length}
        errorCount={errorCount}
      />

      {/* Control Actions Row */}
      <div className="flex flex-wrap items-center justify-between gap-4 pt-4">
        {/* Restart Shortcut indicator */}
        <span className="text-xs text-theme-inactive font-sans hidden sm:inline-block">
          Tip: Press <kbd className="px-1 py-0.5 rounded bg-theme-card border border-theme-border text-theme-text font-mono text-[10px]">esc</kbd> or <kbd className="px-1 py-0.5 rounded bg-theme-card border border-theme-border text-theme-text font-mono text-[10px]">enter</kbd> to restart.
        </span>

        {/* Action buttons */}
        <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
          <button
            onClick={reset}
            className="flex items-center gap-2 px-4 py-2.5 rounded-lg border border-theme-border/50 bg-theme-card hover:bg-theme-bg text-theme-text font-semibold text-sm transition-all active:scale-95 focus:outline-none"
          >
            {/* Reset Icon */}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2}
              stroke="currentColor"
              className="w-4 h-4 text-theme-accent"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182m0-4.991v4.99"
              />
            </svg>
            <span>Restart</span>
          </button>

          {nextLessonUrl ? (
            <button
              onClick={() => router.push(nextLessonUrl)}
              className="flex items-center gap-2 px-5 py-2.5 rounded-lg bg-theme-accent hover:bg-theme-accent/90 text-[#1e1f22] font-bold text-sm shadow-md transition-all hover:scale-[1.01] active:scale-95 focus:outline-none"
            >
              <span>Next Lesson</span>
              {/* Arrow right icon */}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2.5}
                stroke="currentColor"
                className="w-4 h-4"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
              </svg>
            </button>
          ) : (
            <button
              onClick={() => router.push(type === "custom" ? "/custom" : "/lessons")}
              className="flex items-center gap-2 px-5 py-2.5 rounded-lg bg-theme-border/50 text-theme-text font-semibold text-sm border border-theme-border transition-all hover:bg-theme-card active:scale-95 focus:outline-none"
            >
              <span>Back to List</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default function PracticePage() {
  return (
    <Suspense
      fallback={
        <div className="flex-grow flex flex-col items-center justify-center py-12">
          <span className="text-theme-inactive font-mono animate-pulse">Loading practice...</span>
        </div>
      }
    >
      <PracticeContent />
    </Suspense>
  );
}
