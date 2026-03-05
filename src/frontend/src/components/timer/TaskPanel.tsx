'use client';

import { useState, useEffect } from 'react';
import { cn, formatDuration } from '@/lib/utils';
import type { Task } from '@/lib/types';
import { api } from '@/lib/api';

interface TaskPanelProps {
  selectedTaskId: string | null;
  onSelectTask: (taskId: string | null) => void;
  isOpen: boolean;
  onToggle: () => void;
}

export function TaskPanel({ selectedTaskId, onSelectTask, isOpen, onToggle }: TaskPanelProps) {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => {
    async function fetchTasks() {
      try {
        const data = await api.tasks.list({ status: 'todo' });
        setTasks(data);
      } catch {
        // API not available, use empty state
        setTasks([]);
      } finally {
        setLoading(false);
      }
    }
    fetchTasks();
  }, []);

  const filteredTasks = tasks.filter((t) =>
    t.title.toLowerCase().includes(search.toLowerCase())
  );

  const totalMinutes = tasks.reduce((sum, t) => sum + (t.totalMinutes || 0), 0);

  return (
    <>
      {/* Toggle button (visible when panel is closed) */}
      {!isOpen && (
        <button
          onClick={onToggle}
          className="fixed right-4 top-1/2 -translate-y-1/2 z-30 bg-card border border-border rounded-l-lg p-2 hover:bg-surface transition-colors"
          aria-label="Open task list"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="8" y1="6" x2="21" y2="6" />
            <line x1="8" y1="12" x2="21" y2="12" />
            <line x1="8" y1="18" x2="21" y2="18" />
            <line x1="3" y1="6" x2="3.01" y2="6" />
            <line x1="3" y1="12" x2="3.01" y2="12" />
            <line x1="3" y1="18" x2="3.01" y2="18" />
          </svg>
        </button>
      )}

      {/* Panel */}
      <div
        className={cn(
          'fixed right-0 top-0 h-full w-80 bg-surface border-l border-border z-40',
          'transform transition-transform duration-300 ease-in-out',
          isOpen ? 'translate-x-0' : 'translate-x-full'
        )}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-border">
          <div>
            <h2 className="font-semibold text-sm">Task list</h2>
            <p className="text-xs text-text-muted mt-0.5">
              Total time spent: {formatDuration(totalMinutes)}
            </p>
          </div>
          <button
            onClick={onToggle}
            className="p-1.5 rounded hover:bg-card text-text-secondary transition-colors"
            aria-label="Close task list"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        {/* Search */}
        <div className="p-3 border-b border-border">
          <input
            type="text"
            placeholder="Search tasks..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full px-3 py-2 bg-card border border-border rounded-lg text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:border-accent/50"
          />
        </div>

        {/* Task List */}
        <div className="flex-1 overflow-y-auto p-2" style={{ maxHeight: 'calc(100vh - 160px)' }}>
          {loading ? (
            <div className="flex items-center justify-center py-8">
              <div className="w-5 h-5 border-2 border-accent border-t-transparent rounded-full animate-spin" />
            </div>
          ) : filteredTasks.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-text-muted text-sm">No task found</p>
              <p className="text-text-muted text-xs mt-1">Create tasks from your projects</p>
            </div>
          ) : (
            <div className="space-y-1">
              {filteredTasks.map((task) => (
                <button
                  key={task.id}
                  onClick={() => onSelectTask(selectedTaskId === task.id ? null : task.id)}
                  className={cn(
                    'w-full text-left p-3 rounded-lg transition-colors',
                    selectedTaskId === task.id
                      ? 'bg-accent/10 border border-accent/30'
                      : 'hover:bg-card border border-transparent'
                  )}
                >
                  <div className="flex items-start gap-2">
                    <div
                      className={cn(
                        'w-4 h-4 rounded-full border-2 mt-0.5 shrink-0 transition-colors',
                        selectedTaskId === task.id
                          ? 'border-accent bg-accent'
                          : 'border-border'
                      )}
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate">{task.title}</p>
                      <div className="flex items-center gap-2 mt-1">
                        {task.projectName && (
                          <span className="flex items-center gap-1 text-xs text-text-muted">
                            <span
                              className="w-2 h-2 rounded-full"
                              style={{ backgroundColor: task.projectColor || '#3B82F6' }}
                            />
                            {task.projectName}
                          </span>
                        )}
                        {(task.totalMinutes ?? 0) > 0 && (
                          <span className="text-xs text-text-muted">
                            {formatDuration(task.totalMinutes || 0)}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Add task link */}
        <div className="p-3 border-t border-border">
          <button className="flex items-center gap-2 text-accent text-sm hover:text-accent-light transition-colors">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="12" y1="5" x2="12" y2="19" />
              <line x1="5" y1="12" x2="19" y2="12" />
            </svg>
            Add new task
          </button>
        </div>
      </div>
    </>
  );
}
