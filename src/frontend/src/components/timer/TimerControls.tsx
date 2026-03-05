'use client';

import { cn } from '@/lib/utils';

interface TimerControlsProps {
  isRunning: boolean;
  onToggle: () => void;
  onReset: () => void;
  onSkip: () => void;
}

export function TimerControls({ isRunning, onToggle, onReset, onSkip }: TimerControlsProps) {
  return (
    <div className="flex items-center gap-3 bg-white/10 backdrop-blur-sm rounded-full px-6 py-3">
      {/* Start/Pause Button */}
      <button
        onClick={onToggle}
        className={cn(
          'flex items-center gap-2 px-6 py-2.5 rounded-full font-medium text-sm transition-all',
          isRunning
            ? 'bg-white/20 hover:bg-white/30 text-white'
            : 'bg-success hover:bg-success/90 text-white'
        )}
        aria-label={isRunning ? 'Pause timer' : 'Start timer'}
      >
        {isRunning ? (
          <>
            {/* Pause icon */}
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <rect x="6" y="4" width="4" height="16" rx="1" />
              <rect x="14" y="4" width="4" height="16" rx="1" />
            </svg>
            Pause
          </>
        ) : (
          <>
            {/* Play icon */}
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <polygon points="5 3 19 12 5 21 5 3" />
            </svg>
            Start
          </>
        )}
      </button>

      {/* Reset Button */}
      <button
        onClick={onReset}
        className="p-2.5 rounded-full hover:bg-white/10 text-white/70 hover:text-white transition-colors"
        aria-label="Reset timer"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
          <path d="M3 3v5h5" />
        </svg>
      </button>

      {/* Skip Button */}
      <button
        onClick={onSkip}
        className="p-2.5 rounded-full hover:bg-white/10 text-white/70 hover:text-white transition-colors"
        aria-label="Skip to next"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="5 4 15 12 5 20 5 4" />
          <line x1="19" y1="5" x2="19" y2="19" />
        </svg>
      </button>
    </div>
  );
}
