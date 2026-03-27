'use client'

import { useState, useRef, useCallback, useEffect } from 'react'
import { createClient } from '@/lib/supabase/client'

export type TimerStatus = 'idle' | 'running' | 'paused' | 'finished'
export type SessionType = 'pomodoro' | 'short_break' | 'long_break' | 'deep_focus'

export interface TimerState {
  status: TimerStatus
  type: SessionType
  taskId: string | null
  remaining: number
  totalDuration: number
  pomodoroCount: number
  startedAt: string | null
}

export interface TimerPreferences {
  pomodoro_duration: number
  short_break_duration: number
  long_break_duration: number
  long_break_interval: number
  auto_start_breaks: boolean
  auto_start_pomodoros: boolean
}

const DEFAULT_PREFERENCES: TimerPreferences = {
  pomodoro_duration: 1500,
  short_break_duration: 300,
  long_break_duration: 900,
  long_break_interval: 4,
  auto_start_breaks: false,
  auto_start_pomodoros: false,
}

function getDuration(type: SessionType, prefs: TimerPreferences): number {
  switch (type) {
    case 'pomodoro': return prefs.pomodoro_duration
    case 'short_break': return prefs.short_break_duration
    case 'long_break': return prefs.long_break_duration
    case 'deep_focus': return 3600 // 1 hour default
  }
}

const INITIAL_STATE: TimerState = {
  status: 'idle',
  type: 'pomodoro',
  taskId: null,
  remaining: 0,
  totalDuration: 0,
  pomodoroCount: 0,
  startedAt: null,
}

export function useTimer(
  userId: string,
  preferences?: TimerPreferences | null
) {
  const prefs = preferences ?? DEFAULT_PREFERENCES
  const [state, setState] = useState<TimerState>(INITIAL_STATE)
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)
  const wallStartRef = useRef<number>(0)
  const pausedElapsedRef = useRef<number>(0)

  const clearTimer = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current)
      intervalRef.current = null
    }
  }, [])

  // Save session to DB
  const saveSession = useCallback(
    async (finalState: TimerState) => {
      const supabase = createClient()
      const actualDuration = finalState.totalDuration - finalState.remaining

      if (actualDuration < 5) return // Don't save sessions < 5s

      await supabase.from('sessions').insert({
        task_id: finalState.taskId,
        user_id: userId,
        type: finalState.type,
        planned_duration: finalState.totalDuration,
        actual_duration: actualDuration,
        started_at: finalState.startedAt,
        ended_at: new Date().toISOString(),
        is_completed: finalState.remaining <= 0,
      })
    },
    [userId]
  )

  // Tick function using wall clock for drift correction
  const startTicking = useCallback(() => {
    clearTimer()
    wallStartRef.current = Date.now()

    intervalRef.current = setInterval(() => {
      setState((prev) => {
        const elapsed =
          pausedElapsedRef.current +
          Math.floor((Date.now() - wallStartRef.current) / 1000)
        const remaining = Math.max(0, prev.totalDuration - elapsed)

        if (remaining <= 0) {
          clearTimer()
          return { ...prev, remaining: 0, status: 'finished' }
        }
        return { ...prev, remaining }
      })
    }, 1000)
  }, [clearTimer])

  // Handle finished state
  useEffect(() => {
    if (state.status !== 'finished') return

    saveSession(state)

    // Auto-progression
    const isWork = state.type === 'pomodoro' || state.type === 'deep_focus'
    if (isWork) {
      const newCount = state.pomodoroCount + 1
      const isLongBreak = newCount % prefs.long_break_interval === 0
      const nextType = isLongBreak ? 'long_break' : 'short_break'

      if (prefs.auto_start_breaks) {
        const duration = getDuration(nextType, prefs)
        pausedElapsedRef.current = 0
        setState({
          status: 'running',
          type: nextType,
          taskId: state.taskId,
          remaining: duration,
          totalDuration: duration,
          pomodoroCount: newCount,
          startedAt: new Date().toISOString(),
        })
        startTicking()
      } else {
        setState((prev) => ({
          ...prev,
          status: 'idle',
          pomodoroCount: newCount,
        }))
      }
    } else {
      // Break finished
      if (prefs.auto_start_pomodoros) {
        const duration = getDuration('pomodoro', prefs)
        pausedElapsedRef.current = 0
        setState({
          status: 'running',
          type: 'pomodoro',
          taskId: state.taskId,
          remaining: duration,
          totalDuration: duration,
          pomodoroCount: state.pomodoroCount,
          startedAt: new Date().toISOString(),
        })
        startTicking()
      } else {
        setState((prev) => ({ ...prev, status: 'idle' }))
      }
    }
  }, [state.status]) // eslint-disable-line react-hooks/exhaustive-deps

  const start = useCallback(
    (type: SessionType, taskId?: string | null) => {
      const duration = type === 'deep_focus'
        ? 3600
        : getDuration(type, prefs)

      pausedElapsedRef.current = 0
      setState({
        status: 'running',
        type,
        taskId: taskId ?? null,
        remaining: duration,
        totalDuration: duration,
        pomodoroCount: state.pomodoroCount,
        startedAt: new Date().toISOString(),
      })
      startTicking()
    },
    [prefs, state.pomodoroCount, startTicking]
  )

  const pause = useCallback(() => {
    clearTimer()
    pausedElapsedRef.current += Math.floor(
      (Date.now() - wallStartRef.current) / 1000
    )
    setState((prev) => ({ ...prev, status: 'paused' }))
  }, [clearTimer])

  const resume = useCallback(() => {
    setState((prev) => ({ ...prev, status: 'running' }))
    startTicking()
  }, [startTicking])

  const stop = useCallback(async () => {
    clearTimer()
    await saveSession(state)
    pausedElapsedRef.current = 0
    setState((prev) => ({
      ...INITIAL_STATE,
      pomodoroCount: prev.pomodoroCount,
    }))
  }, [clearTimer, saveSession, state])

  // Cleanup on unmount
  useEffect(() => {
    return () => clearTimer()
  }, [clearTimer])

  return { state, start, pause, resume, stop }
}
