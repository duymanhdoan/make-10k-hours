'use client'

import type { SessionType, TimerStatus } from '@/hooks/use-timer'

const COLOR_MAP: Record<SessionType, string> = {
  pomodoro: '#ef4444',
  short_break: '#22c55e',
  long_break: '#3b82f6',
  deep_focus: '#a855f7',
}

const TYPE_LABELS: Record<SessionType, string> = {
  pomodoro: 'Pomodoro',
  short_break: 'Short Break',
  long_break: 'Long Break',
  deep_focus: 'Deep Focus',
}

function formatTime(seconds: number): string {
  const m = Math.floor(seconds / 60)
  const s = seconds % 60
  return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`
}

export function TimerRing({
  remaining,
  total,
  status,
  type,
}: {
  remaining: number
  total: number
  status: TimerStatus
  type: SessionType
}) {
  const progress = total > 0 ? remaining / total : 1
  const radius = 120
  const circumference = 2 * Math.PI * radius
  const offset = circumference * (1 - progress)

  return (
    <div className="relative w-72 h-72">
      <svg viewBox="0 0 260 260" className="transform -rotate-90">
        <circle
          cx="130" cy="130" r={radius}
          fill="none" stroke="currentColor" strokeWidth="8"
          className="text-muted"
        />
        <circle
          cx="130" cy="130" r={radius}
          fill="none" stroke={COLOR_MAP[type]} strokeWidth="8"
          strokeDasharray={circumference} strokeDashoffset={offset}
          strokeLinecap="round"
          className="transition-all duration-1000"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-5xl font-mono font-bold">
          {status === 'idle' ? '--:--' : formatTime(remaining)}
        </span>
        <span className="text-sm text-muted-foreground mt-1">
          {TYPE_LABELS[type]}
        </span>
      </div>
    </div>
  )
}
