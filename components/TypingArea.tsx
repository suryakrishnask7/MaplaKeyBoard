"use client";

import { useEffect, useRef, useState } from "react";
import { CharState } from "@/hooks/useTyping";

interface TypingAreaProps {
  targetText: string;
  charStates: CharState[];
  currentIndex: number;
  onKeyDown: (e: KeyboardEvent) => void;
  status: "idle" | "typing" | "completed";
}

export default function TypingArea({
  targetText,
  charStates,
  currentIndex,
  onKeyDown,
  status,
}: TypingAreaProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [isFocused, setIsFocused] = useState(false);

  // Automatically focus on mount
  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.focus();
    }
  }, []);

  const handleContainerClick = () => {
    if (inputRef.current) {
      inputRef.current.focus();
    }
  };

  const handleFocus = () => {
    setIsFocused(true);
  };

  const handleBlur = () => {
    setIsFocused(false);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    // We don't read value directly, we let the onKeyDown key listener do the work.
    // However, we reset the value to keep it empty for next keystroke.
    e.target.value = "";
  };

  const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    // Pass the native keyboard event to our useTyping handler
    onKeyDown(e.nativeEvent);
  };

  return (
    <div
      ref={containerRef}
      onClick={handleContainerClick}
      className="relative w-full min-h-[160px] flex items-center justify-center p-6 bg-theme-card rounded-2xl border border-theme-border/50 shadow-md cursor-text transition-all duration-300 overflow-hidden"
    >
      {/* Hidden input to capture keyboard events */}
      <input
        ref={inputRef}
        type="text"
        className="absolute opacity-0 pointer-events-none w-0 h-0"
        onFocus={handleFocus}
        onBlur={handleBlur}
        onChange={handleInputChange}
        onKeyDown={handleInputKeyDown}
        autoComplete="off"
        autoCapitalize="off"
        autoCorrect="off"
        spellCheck={false}
      />

      {/* Blur Overlay when not focused */}
      {!isFocused && status !== "completed" && (
        <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-theme-card/85 backdrop-blur-[2px] transition-all duration-300 animate-fade-in">
          <div className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-theme-bg border border-theme-border shadow-sm text-theme-accent font-semibold text-sm animate-pulse">
            {/* Keyboard Icon */}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2}
              stroke="currentColor"
              className="w-4 h-4"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M4.5 10.5h15M4.5 13.5h15m-15 3h15M3.75 6H20.25C21.244 6 22 6.756 22 7.75v10.5c0 .994-.756 1.75-1.75 1.75H3.75A1.75 1.75 0 012 18.25V7.75C2 6.756 2.756 6 3.75 6z"
              />
            </svg>
            <span>Click here or press any key to focus</span>
          </div>
        </div>
      )}

      {/* Typing Characters */}
      <div className="flex flex-wrap font-mono text-2xl md:text-3xl tracking-wider select-none leading-relaxed max-w-full justify-start items-center">
        {targetText.split("").map((char, index) => {
          const state = charStates[index];
          const isCurrent = index === currentIndex;
          const isTyped = index < currentIndex;

          let colorClass = "text-theme-inactive"; // Default pending
          if (isTyped) {
            colorClass =
              state === "correct"
                ? "text-theme-correct"
                : "text-theme-wrong border-b-2 border-theme-wrong";
          }

          // Special styling for spaces
          const isSpace = char === " ";
          const displayChar = isSpace ? " " : char;

          return (
            <span
              key={index}
              className={`relative inline-block transition-colors duration-150 ${colorClass} ${
                isCurrent ? "text-theme-text" : ""
              } ${isSpace ? "w-3" : ""}`}
            >
              {/* Caret */}
              {isCurrent && isFocused && (
                <span className="absolute left-0 top-[10%] bottom-[10%] w-[3px] bg-theme-accent rounded-full animate-caret-blink" />
              )}
              {/* Extra Caret at the end of the text */}
              {index === targetText.length - 1 &&
                currentIndex === targetText.length &&
                isFocused && (
                  <span className="absolute right-0 top-[10%] bottom-[10%] w-[3px] bg-theme-accent rounded-full animate-caret-blink" />
                )}
              {displayChar}
            </span>
          );
        })}
      </div>
    </div>
  );
}
