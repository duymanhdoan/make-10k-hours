'use client'

import { useTimer, type SessionType, type TimerPreferences } from '@/hooks/use-timer'
import { TimerRing } from '@/components/timer/timer-ring'
import { TimerControls } from '@/components/timer/timer-controls'
import { SessionTypeSelector } from '@/components/timer/session-type-selector'
import { TaskSelector } from '@/components/timer/task-selector'
import type { Task } from '@/lib/types/task'
import { useState } from 'react'

interface TaskWithProject {
  task: Task
  projectName: string
  projectColor: string
}

export function TimerClient({
  userId,
  preferences,
  tasks,
}: {
  userId: string
  preferences: TimerPreferences | null
  tasks: TaskWithProject[]
}) {
  const { state, start, pause, resume, stop } = useTimer(userId, preferences)
  const [selectedType, setSelectedType] = useState<SessionType>('pomodoro')
  const [selectedTaskId, setSelectedTaskId] = useState<string | null>(null)

  const isActive = state.status === 'running' || state.status === 'paused'

  return (
    <div className="flex flex-col items-center gap-8 py-12">
      <SessionTypeSelector
        selected={isActive ? state.type : selectedType}
        onSelect={setSelectedType}
        disabled={isActive}
      />

      <TimerRing
        remaining={state.remaining}
        total={state.totalDuration || (preferences?.pomodoro_duration ?? 1500)}
        status={state.status}
        type={isActive ? state.type : selectedType}
      />

      <TimerControls
        status={state.status}
        onStart={() => start(selectedType, selectedTaskId)}
        onPause={pause}
        onResume={resume}
        onStop={stop}
      />

      <TaskSelector
        tasks={tasks}
        selectedTaskId={isActive ? state.taskId : selectedTaskId}
        onSelect={setSelectedTaskId}
        disabled={isActive}
      />

      {state.pomodoroCount > 0 && (
        <p className="text-sm text-muted-foreground">
          Pomodoros completed: {state.pomodoroCount}
        </p>
      )}
    </div>
  )
}
