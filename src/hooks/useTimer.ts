import { useEffect, useRef, useCallback } from 'react';
import { useStore } from '../store/useStore';

export function useTimer() {
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const {
    testStatus,
    timeLeft,
    setTimeLeft,
    setTestStatus,
  } = useStore();

  const clearTimer = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  const startTimer = useCallback(() => {
    clearTimer();
    intervalRef.current = setInterval(() => {
      const current = useStore.getState().timeLeft;
      if (current <= 1) {
        clearTimer();
        useStore.getState().setTimeLeft(0);
        useStore.getState().setTestStatus('finished');
      } else {
        useStore.getState().setTimeLeft(current - 1);
      }
    }, 1000);
  }, [clearTimer]);

  const pauseTimer = useCallback(() => {
    clearTimer();
  }, [clearTimer]);

  const resumeTimer = useCallback(() => {
    startTimer();
  }, [startTimer]);

  useEffect(() => {
    if (testStatus === 'running') {
      startTimer();
    } else {
      clearTimer();
    }
    return clearTimer;
  }, [testStatus, startTimer, clearTimer]);

  return { timeLeft, startTimer, pauseTimer, resumeTimer };
}
