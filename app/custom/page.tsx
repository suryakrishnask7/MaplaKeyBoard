"use client";

import { useEffect, useState } from "react";
import CustomLessonForm from "@/components/CustomLessonForm";
import LessonCard from "@/components/LessonCard";

export interface CustomLesson {
  id: string;
  title: string;
  text: string;
}

export default function CustomLessonsPage() {
  const [lessons, setLessons] = useState<CustomLesson[]>([]);
  const [mounted, setMounted] = useState(false);

  // Load lessons from localStorage on mount
  useEffect(() => {
    setMounted(true);
    const stored = localStorage.getItem("maplakeboard_custom_lessons");
    if (stored) {
      try {
        setLessons(JSON.parse(stored));
      } catch (e) {
        console.error("Failed to parse custom lessons:", e);
      }
    }
  }, []);

  const handleSaveLesson = (title: string, text: string) => {
    const newLesson: CustomLesson = {
      id: Date.now().toString(),
      title,
      text,
    };

    const updated = [newLesson, ...lessons];
    setLessons(updated);
    localStorage.setItem("maplakeboard_custom_lessons", JSON.stringify(updated));
  };

  const handleDeleteLesson = (id: string) => {
    const updated = lessons.filter((lesson) => lesson.id !== id);
    setLessons(updated);
    localStorage.setItem("maplakeboard_custom_lessons", JSON.stringify(updated));
  };

  // Prevent hydration discrepancies
  if (!mounted) {
    return (
      <div className="flex-grow flex flex-col py-6 items-center justify-center">
        <span className="text-theme-inactive font-sans animate-pulse">Loading lessons...</span>
      </div>
    );
  }

  return (
    <div className="flex-grow flex flex-col py-6">
      <div className="mb-8">
        <h1 className="text-3xl font-sans font-black tracking-wider text-theme-text mb-2 flex items-center gap-2">
          {/* Custom Settings Icon */}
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
              d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
            />
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
          <span>Custom Lessons</span>
        </h1>
        <p className="text-theme-inactive text-sm font-sans max-w-xl">
          Create, manage, and practice your own texts. These lessons are stored locally in your browser and are ready for practice anytime.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Form Column */}
        <div className="lg:col-span-1">
          <CustomLessonForm onSave={handleSaveLesson} />
        </div>

        {/* List Column */}
        <div className="lg:col-span-2 space-y-4">
          <h2 className="text-xl font-sans font-bold text-theme-text mb-4 flex items-center gap-2">
            {/* List Icon */}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2}
              stroke="currentColor"
              className="w-5 h-5 text-theme-accent"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M8.25 6.75h12M8.25 12h12m-12 5.25h12M3.75 6.75h.007v.008H3.75V6.75zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zM3.75 12h.007v.008H3.75V12zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm-.375 5.25h.007v.008H3.75v-.008zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z"
              />
            </svg>
            <span>Saved Custom Lessons</span>
          </h2>

          {lessons.length === 0 ? (
            <div className="flex flex-col items-center justify-center p-8 bg-theme-card/40 border border-theme-border/30 rounded-xl text-center">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
                className="w-10 h-10 text-theme-inactive mb-2"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z"
                />
              </svg>
              <h3 className="font-sans font-semibold text-theme-text text-base mb-1">No custom lessons yet</h3>
              <p className="text-theme-inactive text-xs max-w-xs">
                Fill in the form on the left to add your first custom typing lesson.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {lessons.map((lesson) => (
                <LessonCard
                  key={lesson.id}
                  id={lesson.id}
                  title={lesson.title}
                  text={lesson.text}
                  type="custom"
                  onDelete={handleDeleteLesson}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
