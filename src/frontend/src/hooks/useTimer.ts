'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import type { TimerMode } from '@/lib/types';
import { playNotificationSound } from '@/lib/utils';
import { api } from '@/lib/api';

const DURATIONS: Record<TimerMode, number> = {
  pomodoro: 25 * 60,
  shortBreak: 5 * 60,
  longBreak: 15 * 60,
};

const POMODOROS_BEFORE_LONG_BREAK = 4;

export function useTimer() {
  const [mode, setMode] = useState<TimerMode>('pomodoro');
  const [timeLeft, setTimeLeft] = useState(DURATIONS.pomodoro);
  const [isRunning, setIsRunning] = useState(false);
  const [pomodoroCount, setPomodoroCount] = useState(0);
  const [selectedTaskId, setSelectedTaskId] = useState<string | null>(null);
  const startTimeRef = useRef<Date | null>(null);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // Cleanup interval on unmount
  useEffect(() => {
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, []);

  // Countdown effect
  useEffect(() => {
    if (!isRunning) {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
      return;
    }

    intervalRef.current = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          setIsRunning(false);
          handleComplete();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isRunning, mode]);

  const handleComplete = useCallback(async () => {
    playNotificationSound();

    // Record session if it was a pomodoro and a task was selected
    if (mode === 'pomodoro' && selectedTaskId) {
      const endTime = new Date();
      const startTime = startTimeRef.current || new Date(endTime.getTime() - DURATIONS.pomodoro * 1000);

      try {
        await api.sessions.create({
          taskId: selectedTaskId,
          type: 'pomodoro',
          duration: DURATIONS.pomodoro / 60,
          startedAt: startTime.toISOString(),
          endedAt: endTime.toISOString(),
          completed: true,
        });
      } catch {
        // Silently fail - don't block the timer
      }
    }

    if (mode === 'pomodoro') {
      const newCount = pomodoroCount + 1;
      setPomodoroCount(newCount);

      // After 4 pomodoros, take a long break
      if (newCount % POMODOROS_BEFORE_LONG_BREAK === 0) {
        switchMode('longBreak');
      } else {
        switchMode('shortBreak');
      }
    } else {
      // After break, go back to pomodoro
      switchMode('pomodoro');
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode, pomodoroCount, selectedTaskId]);

  const switchMode = useCallback((newMode: TimerMode) => {
    setMode(newMode);
    setTimeLeft(DURATIONS[newMode]);
    setIsRunning(false);
    startTimeRef.current = null;
  }, []);

  const start = useCallback(() => {
    if (!startTimeRef.current) {
      startTimeRef.current = new Date();
    }
    setIsRunning(true);
  }, []);

  const pause = useCallback(() => {
    setIsRunning(false);
  }, []);

  const toggle = useCallback(() => {
    if (isRunning) {
      pause();
    } else {
      start();
    }
  }, [isRunning, pause, start]);

  const reset = useCallback(() => {
    setIsRunning(false);
    setTimeLeft(DURATIONS[mode]);
    startTimeRef.current = null;
  }, [mode]);

  const skip = useCallback(() => {
    setIsRunning(false);
    handleComplete();
  }, [handleComplete]);

  const selectTask = useCallback((taskId: string | null) => {
    setSelectedTaskId(taskId);
  }, []);

  const totalDuration = DURATIONS[mode];
  const progress = (totalDuration - timeLeft) / totalDuration;

  return {
    mode,
    timeLeft,
    isRunning,
    pomodoroCount,
    selectedTaskId,
    progress,
    totalDuration,
    start,
    pause,
    toggle,
    reset,
    skip,
    switchMode,
    selectTask,
  };
}
