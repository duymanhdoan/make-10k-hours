'use client';

import { useState, useEffect } from 'react';
import type { Task } from '@/lib/types';
import { api } from '@/lib/api';

interface TaskSelectorProps {
  selectedTaskId: string | null;
  onOpenPanel: () => void;
}

export function TaskSelector({ selectedTaskId, onOpenPanel }: TaskSelectorProps) {
  const [task, setTask] = useState<Task | null>(null);

  useEffect(() => {
    if (!selectedTaskId) {
      setTask(null);
      return;
    }
    async function fetchTask() {
      try {
        const data = await api.tasks.get(selectedTaskId!);
        setTask(data);
      } catch {
        setTask(null);
      }
    }
    fetchTask();
  }, [selectedTaskId]);

  if (!task) {
    return (
      <div className="text-center mt-6">
        <p className="text-white/60 text-sm">Select a task to start working</p>
        <button
          onClick={onOpenPanel}
          className="mt-2 text-sm text-white/40 hover:text-white/70 transition-colors underline underline-offset-2"
        >
          No project selected - Go...
        </button>
      </div>
    );
  }

  return (
    <div className="mt-6 bg-white/10 backdrop-blur-sm rounded-xl px-5 py-3 max-w-sm mx-auto">
      <div className="flex items-center gap-3">
        <div
          className="w-3 h-3 rounded-full shrink-0"
          style={{ backgroundColor: task.projectColor || '#3B82F6' }}
        />
        <div className="min-w-0 flex-1">
          <p className="text-sm font-medium text-white truncate">{task.title}</p>
          {task.projectName && (
            <p className="text-xs text-white/50 truncate">{task.projectName}</p>
          )}
        </div>
        <button
          onClick={onOpenPanel}
          className="text-xs text-white/40 hover:text-white/70 transition-colors"
          aria-label="Change task"
        >
          Change
        </button>
      </div>
    </div>
  );
}
