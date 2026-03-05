'use client';

import { formatDuration } from '@/lib/utils';
import type { WorkingHistoryEntry } from '@/lib/types';

interface WorkingHistoryProps {
  data: WorkingHistoryEntry[];
}

export function WorkingHistory({ data }: WorkingHistoryProps) {
  return (
    <div className="bg-card border border-border rounded-xl p-4">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-semibold">Working History</h3>
        <button className="text-xs text-text-muted bg-surface border border-border rounded-lg px-3 py-1.5 hover:text-text-secondary">
          By Date
        </button>
      </div>

      <div className="space-y-4 max-h-80 overflow-y-auto">
        {data.length === 0 ? (
          <p className="text-xs text-text-muted text-center py-4">No working history yet</p>
        ) : (
          data.map((group) => (
            <div key={group.date}>
              <p className="text-xs text-text-muted font-medium mb-2">{group.date}</p>
              <div className="space-y-2">
                {group.entries.map((entry, i) => (
                  <div
                    key={`${group.date}-${i}`}
                    className="flex items-start gap-3 py-2 border-b border-border/50 last:border-0"
                  >
                    <div className="w-5 h-5 rounded bg-accent/10 flex items-center justify-center shrink-0 mt-0.5">
                      <span className="text-[10px] text-accent font-medium">{i + 1}</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-text-primary truncate">{entry.taskTitle}</p>
                      <p className="text-xs text-text-muted mt-0.5">
                        {entry.projectName} &bull; {formatDuration(entry.duration)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
