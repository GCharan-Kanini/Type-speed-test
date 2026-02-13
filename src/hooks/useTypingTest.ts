import { useCallback, useEffect, useRef } from 'react';
import { useStore } from '../store/useStore';
import type { SessionResult } from '../types';

export function useTypingTest() {
  const {
    quote,
    typedText,
    testStatus,
    timeLimit,
    timeLeft,
    setTypedText,
    setTestStatus,
    setWpm,
    setAccuracy,
    setCorrectChars,
    setIncorrectChars,
    addWpmSnapshot,
    addSession,
    personalBest,
    setPersonalBest,
    difficulty,
  } = useStore();

  const snapshotInterval = useRef<ReturnType<typeof setInterval> | null>(null);

  const calculateStats = useCallback(() => {
    if (!quote || !typedText) return { wpm: 0, accuracy: 100, correct: 0, incorrect: 0 };

    let correct = 0;
    let incorrect = 0;

    for (let i = 0; i < typedText.length; i++) {
      if (i < quote.length && typedText[i] === quote[i]) {
        correct++;
      } else {
        incorrect++;
      }
    }

    const totalTyped = typedText.length;
    const accuracy = totalTyped > 0 ? Math.round((correct / totalTyped) * 100) : 100;
    const elapsedSeconds = timeLimit - useStore.getState().timeLeft;
    const elapsedMinutes = elapsedSeconds / 60;
    const wordCount = correct / 5; // standard: 5 chars = 1 word
    const wpm = elapsedMinutes > 0 ? Math.round(wordCount / elapsedMinutes) : 0;

    return { wpm, accuracy, correct, incorrect };
  }, [quote, typedText, timeLimit]);

  // Update stats on every typed character
  useEffect(() => {
    if (testStatus !== 'running') return;
    const { wpm, accuracy, correct, incorrect } = calculateStats();
    setWpm(wpm);
    setAccuracy(accuracy);
    setCorrectChars(correct);
    setIncorrectChars(incorrect);
  }, [typedText, testStatus, calculateStats, setWpm, setAccuracy, setCorrectChars, setIncorrectChars]);

  // WPM snapshots every 2 seconds for chart
  useEffect(() => {
    if (testStatus === 'running') {
      snapshotInterval.current = setInterval(() => {
        const state = useStore.getState();
        const elapsed = state.timeLimit - state.timeLeft;
        if (elapsed > 0) {
          let correct = 0;
          for (let i = 0; i < state.typedText.length && i < state.quote.length; i++) {
            if (state.typedText[i] === state.quote[i]) correct++;
          }
          const wpm = Math.round((correct / 5) / (elapsed / 60));
          addWpmSnapshot(wpm);
        }
      }, 2000);
    } else {
      if (snapshotInterval.current) {
        clearInterval(snapshotInterval.current);
        snapshotInterval.current = null;
      }
    }
    return () => {
      if (snapshotInterval.current) clearInterval(snapshotInterval.current);
    };
  }, [testStatus, addWpmSnapshot]);

  // Auto-finish when quote completed
  useEffect(() => {
    if (testStatus === 'running' && typedText.length >= quote.length && quote.length > 0) {
      setTestStatus('finished');
    }
  }, [typedText, quote, testStatus, setTestStatus]);

  // Save session on finish
  useEffect(() => {
    if (testStatus === 'finished' && quote.length > 0) {
      const { wpm, accuracy } = calculateStats();
      const session: SessionResult = {
        id: Date.now().toString(),
        wpm,
        accuracy,
        date: new Date().toISOString(),
        difficulty,
        timeLimit,
        quoteLength: quote.length,
      };
      addSession(session);
      if (wpm > personalBest) {
        setPersonalBest(wpm);
      }
    }
  }, [testStatus]);

  const handleInput = useCallback(
    (e: React.ChangeEvent<HTMLTextAreaElement>) => {
      if (testStatus === 'finished' || testStatus === 'paused' || testStatus === 'idle') return;
      setTypedText(e.target.value);
    },
    [testStatus, setTypedText]
  );

  return { handleInput, calculateStats };
}
