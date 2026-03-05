'use client';

import { formatTime } from '@/lib/utils';
import type { TimerMode } from '@/lib/types';

interface TimerRingProps {
  timeLeft: number;
  progress: number;
  mode: TimerMode;
  isRunning: boolean;
}

const MODE_LABELS: Record<TimerMode, string> = {
  pomodoro: '',
  shortBreak: 'SHORT BREAK',
  longBreak: 'LONG BREAK',
};

const RING_SIZE = 300;
const STROKE_WIDTH = 8;
const RADIUS = (RING_SIZE - STROKE_WIDTH) / 2;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

export function TimerRing({ timeLeft, progress, mode, isRunning }: TimerRingProps) {
  const dashOffset = CIRCUMFERENCE * (1 - progress);
  const label = MODE_LABELS[mode];

  return (
    <div className="relative flex items-center justify-center" style={{ width: RING_SIZE, height: RING_SIZE }}>
      <svg
        width={RING_SIZE}
        height={RING_SIZE}
        viewBox={`0 0 ${RING_SIZE} ${RING_SIZE}`}
        className="transform -rotate-90"
        role="progressbar"
        aria-valuenow={Math.round(progress * 100)}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={`Timer: ${formatTime(timeLeft)} remaining`}
      >
        {/* Background ring */}
        <circle
          cx={RING_SIZE / 2}
          cy={RING_SIZE / 2}
          r={RADIUS}
          fill="none"
          stroke="rgba(255, 255, 255, 0.15)"
          strokeWidth={STROKE_WIDTH}
        />
        {/* Progress ring */}
        <circle
          cx={RING_SIZE / 2}
          cy={RING_SIZE / 2}
          r={RADIUS}
          fill="none"
          stroke="rgba(255, 255, 255, 0.9)"
          strokeWidth={STROKE_WIDTH}
          strokeLinecap="round"
          strokeDasharray={CIRCUMFERENCE}
          strokeDashoffset={dashOffset}
          className="transition-[stroke-dashoffset] duration-1000 ease-linear"
        />
      </svg>

      {/* Center text */}
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span
          className={`font-mono font-light tracking-wider ${isRunning ? '' : 'timer-pulse'}`}
          style={{ fontSize: '4.5rem', lineHeight: 1 }}
        >
          {formatTime(timeLeft)}
        </span>
        {label && (
          <span className="text-xs tracking-[0.3em] text-white/60 mt-2 uppercase">
            {label}
          </span>
        )}
      </div>
    </div>
  );
}
