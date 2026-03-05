'use client';

import { useState, useMemo } from 'react';
import { cn } from '@/lib/utils';
import { useTimer } from '@/hooks/useTimer';
import { useKeyboardShortcuts } from '@/hooks/useKeyboardShortcuts';
import { TimerRing } from './TimerRing';
import { TimerControls } from './TimerControls';
import { TaskSelector } from './TaskSelector';
import { TaskPanel } from './TaskPanel';
import type { TimerMode } from '@/lib/types';

// Background gradients per mode (simulating the nature scene backgrounds from Figma)
const MODE_BACKGROUNDS: Record<TimerMode, string> = {
  pomodoro:
    'bg-gradient-to-br from-emerald-950 via-green-900/80 to-teal-950',
  shortBreak:
    'bg-gradient-to-br from-sky-950 via-blue-900/80 to-indigo-950',
  longBreak:
    'bg-gradient-to-br from-violet-950 via-purple-900/60 to-sky-950',
};

// Subtle forest/sky overlay textures via radial gradients
const MODE_OVERLAYS: Record<TimerMode, string> = {
  pomodoro:
    'radial-gradient(ellipse at 30% 80%, rgba(34, 197, 94, 0.1) 0%, transparent 70%), radial-gradient(ellipse at 70% 20%, rgba(6, 78, 59, 0.3) 0%, transparent 60%)',
  shortBreak:
    'radial-gradient(ellipse at 50% 30%, rgba(56, 189, 248, 0.08) 0%, transparent 70%), radial-gradient(ellipse at 20% 80%, rgba(30, 58, 138, 0.2) 0%, transparent 60%)',
  longBreak:
    'radial-gradient(ellipse at 60% 20%, rgba(167, 139, 250, 0.08) 0%, transparent 70%), radial-gradient(ellipse at 30% 70%, rgba(88, 28, 135, 0.15) 0%, transparent 60%)',
};

export function WorkingSpace() {
  const timer = useTimer();
  const [isPanelOpen, setIsPanelOpen] = useState(false);
  const [deepFocusEnabled, setDeepFocusEnabled] = useState(false);

  // Keyboard shortcuts
  const shortcuts = useMemo(
    () => ({
      ' ': timer.toggle,
      r: timer.reset,
    }),
    [timer.toggle, timer.reset]
  );
  useKeyboardShortcuts(shortcuts);

  return (
    <div className="relative h-screen w-full overflow-hidden">
      {/* Background */}
      <div
        className={cn(
          'absolute inset-0 transition-all duration-1000',
          MODE_BACKGROUNDS[timer.mode]
        )}
        style={{ backgroundImage: MODE_OVERLAYS[timer.mode] }}
      />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center h-full">
        {/* Header */}
        <div className="w-full flex items-center justify-between px-6 py-4">
          <h1 className="text-lg font-semibold text-white">Working Space</h1>
          <button
            onClick={() => setDeepFocusEnabled(!deepFocusEnabled)}
            className={cn(
              'flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-medium transition-all',
              deepFocusEnabled
                ? 'bg-success/20 text-success border border-success/30'
                : 'bg-white/10 text-white/50 border border-white/10'
            )}
          >
            <span className={cn(
              'w-2 h-2 rounded-full',
              deepFocusEnabled ? 'bg-success' : 'bg-white/30'
            )} />
            Deep Focus
          </button>
        </div>

        {/* Mode tabs */}
        <div className="flex items-center gap-1 bg-white/10 backdrop-blur-sm rounded-full p-1 mt-4">
          {(['pomodoro', 'shortBreak', 'longBreak'] as TimerMode[]).map((m) => (
            <button
              key={m}
              onClick={() => timer.switchMode(m)}
              className={cn(
                'px-4 py-1.5 rounded-full text-xs font-medium transition-all',
                timer.mode === m
                  ? 'bg-white/20 text-white'
                  : 'text-white/50 hover:text-white/70'
              )}
            >
              {m === 'pomodoro' ? 'Pomodoro' : m === 'shortBreak' ? 'Short Break' : 'Long Break'}
            </button>
          ))}
        </div>

        {/* Timer */}
        <div className="flex-1 flex flex-col items-center justify-center -mt-8">
          <TimerRing
            timeLeft={timer.timeLeft}
            progress={timer.progress}
            mode={timer.mode}
            isRunning={timer.isRunning}
          />

          {/* Controls */}
          <div className="mt-8">
            <TimerControls
              isRunning={timer.isRunning}
              onToggle={timer.toggle}
              onReset={timer.reset}
              onSkip={timer.skip}
            />
          </div>

          {/* Pomodoro counter */}
          <div className="flex items-center gap-2 mt-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <div
                key={i}
                className={cn(
                  'w-2.5 h-2.5 rounded-full transition-colors',
                  i < (timer.pomodoroCount % 4)
                    ? 'bg-white'
                    : 'bg-white/20'
                )}
              />
            ))}
            <span className="text-xs text-white/40 ml-1">
              #{timer.pomodoroCount + 1}
            </span>
          </div>

          {/* Task selector */}
          <TaskSelector
            selectedTaskId={timer.selectedTaskId}
            onOpenPanel={() => setIsPanelOpen(true)}
          />
        </div>

        {/* Keyboard hint */}
        <div className="pb-4 text-center">
          <p className="text-[10px] text-white/20">
            Space = Start/Pause | R = Reset
          </p>
        </div>
      </div>

      {/* Task panel */}
      <TaskPanel
        selectedTaskId={timer.selectedTaskId}
        onSelectTask={timer.selectTask}
        isOpen={isPanelOpen}
        onToggle={() => setIsPanelOpen(!isPanelOpen)}
      />

      {/* Backdrop when panel is open */}
      {isPanelOpen && (
        <div
          className="fixed inset-0 bg-black/30 z-30"
          onClick={() => setIsPanelOpen(false)}
        />
      )}
    </div>
  );
}
