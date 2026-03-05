// API response types matching the backend schema

export interface Project {
  id: string;
  name: string;
  color: string | null;
  description: string | null;
  isArchived: boolean | null;
  createdAt: string;
  updatedAt: string;
  taskCount: number;
  completedTaskCount: number;
  totalMinutes: number;
}

export interface Task {
  id: string;
  projectId: string | null;
  title: string;
  description: string | null;
  status: string;
  priority: string;
  dueDate: string | null;
  estimatedMin: number | null;
  displayOrder: number | null;
  createdAt: string;
  updatedAt: string;
  projectName?: string | null;
  projectColor?: string | null;
  totalMinutes?: number;
  sessionCount?: number;
}

export interface Session {
  id: string;
  taskId: string;
  type: string;
  duration: number;
  startedAt: string;
  endedAt: string | null;
  completed: boolean | null;
  notes: string | null;
  createdAt: string;
  taskTitle?: string;
  taskStatus?: string;
}

export type TimerMode = 'pomodoro' | 'shortBreak' | 'longBreak';

export interface TimerState {
  mode: TimerMode;
  timeLeft: number;
  isRunning: boolean;
  pomodoroCount: number;
  selectedTaskId: string | null;
}

// Analytics types
export interface DailyWorkData {
  date: string;
  minutes: number;
  label: string;
}

export interface ProjectBreakdown {
  name: string;
  minutes: number;
  color: string;
  percentage: number;
}

export interface WorkingHistoryEntry {
  date: string;
  entries: {
    taskTitle: string;
    projectName: string;
    duration: number;
  }[];
}

export interface StreakData {
  date: string;
  count: number;
}
