'use client'

import { Button } from '@/components/ui/button'
import type { TimerStatus } from '@/hooks/use-timer'
import { Pause, Play, Square } from 'lucide-react'

export function TimerControls({
  status,
  onStart,
  onPause,
  onResume,
  onStop,
}: {
  status: TimerStatus
  onStart: () => void
  onPause: () => void
  onResume: () => void
  onStop: () => void
}) {
  if (status === 'idle' || status === 'finished') {
    return (
      <Button size="lg" onClick={onStart} className="gap-2 px-8">
        <Play className="size-5" />
        Start
      </Button>
    )
  }

  return (
    <div className="flex gap-3">
      {status === 'running' ? (
        <Button size="lg" variant="outline" onClick={onPause} className="gap-2">
          <Pause className="size-5" />
          Pause
        </Button>
      ) : (
        <Button size="lg" onClick={onResume} className="gap-2">
          <Play className="size-5" />
          Resume
        </Button>
      )}
      <Button
        size="lg"
        variant="destructive"
        onClick={() => {
          if (confirm('Stop this session? Progress will be saved.')) {
            onStop()
          }
        }}
        className="gap-2"
      >
        <Square className="size-5" />
        Stop
      </Button>
    </div>
  )
}
