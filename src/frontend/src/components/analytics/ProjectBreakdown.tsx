'use client';

import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
} from 'recharts';
import { formatDuration } from '@/lib/utils';
import type { ProjectBreakdown as ProjectBreakdownData } from '@/lib/types';

interface ProjectBreakdownProps {
  data: ProjectBreakdownData[];
}

const COLORS = ['#F59E0B', '#3B82F6', '#22C55E', '#EF4444', '#8B5CF6', '#EC4899', '#06B6D4'];

export function ProjectBreakdown({ data }: ProjectBreakdownProps) {
  const totalMinutes = data.reduce((sum, d) => sum + d.minutes, 0);

  return (
    <div className="bg-card border border-border rounded-xl p-4">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-semibold">Project Breakdown</h3>
        <div className="flex items-center gap-1 bg-surface rounded-lg p-0.5">
          <button className="px-2 py-1 text-xs rounded bg-card text-text-primary">By Time</button>
          <button className="px-2 py-1 text-xs rounded text-text-muted hover:text-text-secondary">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="20" x2="18" y2="10" />
              <line x1="12" y1="20" x2="12" y2="4" />
              <line x1="6" y1="20" x2="6" y2="14" />
            </svg>
          </button>
        </div>
      </div>

      <div className="flex items-center justify-center">
        <div className="relative" style={{ width: 200, height: 200 }}>
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data.length > 0 ? data : [{ name: 'No data', minutes: 1 }]}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={85}
                paddingAngle={data.length > 1 ? 3 : 0}
                dataKey="minutes"
                stroke="none"
              >
                {data.length > 0 ? (
                  data.map((entry, index) => (
                    <Cell key={entry.name} fill={entry.color || COLORS[index % COLORS.length]} />
                  ))
                ) : (
                  <Cell fill="#3a3a3a" />
                )}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
          {/* Center text */}
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-xl font-semibold">
              {totalMinutes > 0 ? '100%' : '0%'}
            </span>
            <span className="text-xs text-text-muted">
              {formatDuration(totalMinutes)}
            </span>
          </div>
        </div>
      </div>

      {/* Legend */}
      <div className="mt-4 space-y-2">
        {data.map((entry, index) => (
          <div key={entry.name} className="flex items-center justify-between text-xs">
            <div className="flex items-center gap-2">
              <span
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: entry.color || COLORS[index % COLORS.length] }}
              />
              <span className="text-text-secondary">{entry.name}</span>
            </div>
            <span className="text-text-muted">{formatDuration(entry.minutes)}</span>
          </div>
        ))}
        {data.length === 0 && (
          <p className="text-xs text-text-muted text-center">No project data yet</p>
        )}
      </div>
    </div>
  );
}
