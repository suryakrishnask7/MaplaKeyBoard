"use client";

import { useState } from "react";

interface CustomLessonFormProps {
  onSave: (title: string, text: string) => void;
}

export default function CustomLessonForm({ onSave }: CustomLessonFormProps) {
  const [title, setTitle] = useState("");
  const [text, setText] = useState("");
  const [isPreviewMode, setIsPreviewMode] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!title.trim()) {
      setError("Please enter a lesson name.");
      return;
    }

    if (!text.trim()) {
      setError("Please enter the lesson text.");
      return;
    }

    if (text.length < 5) {
      setError("Lesson text must be at least 5 characters long.");
      return;
    }

    onSave(title.trim(), text.trim());
    setTitle("");
    setText("");
    setIsPreviewMode(false);
  };

  return (
    <div className="w-full bg-theme-card border border-theme-border/50 rounded-xl p-6 shadow-sm transition-all duration-300">
      <h2 className="text-xl font-sans font-bold text-theme-text mb-4 flex items-center gap-2">
        {/* Document Icon */}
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
            d="M12 9v6m3-3H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
        <span>Create Custom Lesson</span>
      </h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        {error && (
          <div className="p-3 rounded-lg bg-theme-wrong/10 border border-theme-wrong/25 text-theme-wrong text-sm font-semibold flex items-center gap-2">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2}
              stroke="currentColor"
              className="w-4 h-4 shrink-0"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
              />
            </svg>
            <span>{error}</span>
          </div>
        )}

        <div>
          <label
            htmlFor="lesson-name"
            className="block text-xs font-semibold uppercase tracking-wider text-theme-inactive mb-1.5"
          >
            Lesson Name
          </label>
          <input
            id="lesson-name"
            type="text"
            placeholder="e.g. Alternate Hand Practise"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full bg-theme-bg border border-theme-border/50 rounded-lg px-4 py-2.5 text-sm text-theme-text placeholder-theme-inactive/70 focus:outline-none focus:ring-2 focus:ring-theme-accent/50 focus:border-theme-accent transition-all font-sans"
          />
        </div>

        <div>
          <label
            htmlFor="lesson-text"
            className="block text-xs font-semibold uppercase tracking-wider text-theme-inactive mb-1.5 flex justify-between"
          >
            <span>Practice Text</span>
            <span className="font-mono text-[10px] text-theme-inactive lowercase">
              {text.length} chars
            </span>
          </label>
          <textarea
            id="lesson-text"
            rows={4}
            placeholder="hello hello hello asdf jkl; qwer poiu"
            value={text}
            onChange={(e) => setText(e.target.value)}
            className="w-full bg-theme-bg border border-theme-border/50 rounded-lg px-4 py-2.5 text-sm text-theme-text placeholder-theme-inactive/70 focus:outline-none focus:ring-2 focus:ring-theme-accent/50 focus:border-theme-accent transition-all font-mono leading-relaxed"
          />
        </div>

        {isPreviewMode && text.trim().length > 0 && (
          <div className="p-4 bg-theme-bg/60 border border-theme-border/30 rounded-lg">
            <span className="block text-[10px] uppercase font-bold text-theme-inactive tracking-wider mb-2">
              Preview
            </span>
            <div className="font-mono text-lg text-theme-inactive leading-relaxed break-all select-none bg-theme-card/30 p-3 rounded border border-theme-border/10">
              {text.split("").map((char, index) => (
                <span
                  key={index}
                  className={char === " " ? "border-b border-theme-border/30 px-1" : ""}
                >
                  {char === " " ? " " : char}
                </span>
              ))}
            </div>
          </div>
        )}

        <div className="flex gap-3 pt-2">
          <button
            type="submit"
            className="flex-1 bg-theme-accent hover:bg-theme-accent/90 text-[#1e1f22] font-semibold text-sm py-2.5 px-4 rounded-lg shadow-sm transition-all hover:scale-[1.01] active:scale-[0.99] focus:outline-none focus:ring-2 focus:ring-theme-accent/50"
          >
            Save Lesson
          </button>
          <button
            type="button"
            onClick={() => setIsPreviewMode(!isPreviewMode)}
            className="px-4 py-2.5 rounded-lg border border-theme-border/50 hover:bg-theme-bg text-theme-inactive hover:text-theme-text text-sm font-semibold transition-all focus:outline-none"
          >
            {isPreviewMode ? "Hide Preview" : "Preview"}
          </button>
        </div>
      </form>
    </div>
  );
}
