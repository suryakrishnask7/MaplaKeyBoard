import { useState, useEffect, useCallback, useRef } from "react";

export type CharState = "correct" | "incorrect" | "pending";

export const useTyping = (targetText: string) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [charStates, setCharStates] = useState<CharState[]>(() =>
    Array(targetText.length).fill("pending")
  );

  const [status, setStatus] = useState<"idle" | "typing" | "completed">("idle");
  const [startTime, setStartTime] = useState<number | null>(null);
  const [elapsedTime, setElapsedTime] = useState(0); // in seconds
  const [totalKeystrokes, setTotalKeystrokes] = useState(0);
  const [errorCount, setErrorCount] = useState(0);

  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const reset = useCallback(() => {
    setCurrentIndex(0);
    setCharStates(Array(targetText.length).fill("pending"));
    setStatus("idle");
    setStartTime(null);
    setElapsedTime(0);
    setTotalKeystrokes(0);
    setErrorCount(0);
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  }, [targetText]);

  // Reset when text changes
  useEffect(() => {
    reset();
    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, [targetText, reset]);

  // Timer runner
  useEffect(() => {
    if (status === "typing") {
      timerRef.current = setInterval(() => {
        setElapsedTime((prev) => prev + 1);
      }, 1000);
    } else if (status === "completed" || status === "idle") {
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
    }
    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [status]);

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      // Escape or Enter to restart
      if (e.key === "Escape" || e.key === "Enter") {
        e.preventDefault();
        reset();
        return;
      }

      if (status === "completed") return;

      // Handle Backspace
      if (e.key === "Backspace") {
        e.preventDefault();
        if (currentIndex > 0) {
          const nextIndex = currentIndex - 1;
          setCurrentIndex(nextIndex);
          setCharStates((prev) => {
            const updated = [...prev];
            updated[nextIndex] = "pending";
            return updated;
          });
        }
        return;
      }

      // Ignore keys that are not single characters (e.g., Shift, Control, Arrow keys)
      if (e.key.length !== 1) {
        return;
      }

      e.preventDefault();

      // Start timer on first keystroke
      let currentStatus = status;
      let actualStartTime = startTime;
      if (status === "idle") {
        currentStatus = "typing";
        setStatus("typing");
        actualStartTime = Date.now();
        setStartTime(actualStartTime);
      }

      const expectedChar = targetText[currentIndex];
      const typedChar = e.key;
      const isCorrect = typedChar === expectedChar;

      setTotalKeystrokes((prev) => prev + 1);
      if (!isCorrect) {
        setErrorCount((prev) => prev + 1);
      }

      setCharStates((prev) => {
        const updated = [...prev];
        updated[currentIndex] = isCorrect ? "correct" : "incorrect";
        return updated;
      });

      const nextIndex = currentIndex + 1;
      setCurrentIndex(nextIndex);

      // Check if finished
      if (nextIndex === targetText.length) {
        setStatus("completed");
        // Calculate exact time elapsed
        if (actualStartTime) {
          const totalMs = Date.now() - actualStartTime;
          setElapsedTime(Math.max(totalMs / 1000, 0.1)); // avoid division by zero or negative
        }
      }
    },
    [currentIndex, status, targetText, startTime, reset]
  );

  // Statistics calculations
  const charactersTyped = currentIndex;
  
  // Accuracy: correct key presses / total key presses
  const accuracy = totalKeystrokes > 0
    ? Math.round(((totalKeystrokes - errorCount) / totalKeystrokes) * 100)
    : 100;

  // WPM = (correct chars typed / 5) / (minutes elapsed)
  const correctCharsCount = charStates.filter((state) => state === "correct").length;
  const minutes = elapsedTime > 0 ? elapsedTime / 60 : 0.0001; // Avoid division by zero
  const wpm = Math.round((correctCharsCount / 5) / minutes);

  const completedPercentage = Math.round((currentIndex / targetText.length) * 100);

  return {
    currentIndex,
    charStates,
    status,
    elapsedTime: Math.round(elapsedTime), // formatted display value
    wpm,
    accuracy,
    charactersTyped,
    errorCount,
    completedPercentage,
    reset,
    handleKeyDown,
  };
};
