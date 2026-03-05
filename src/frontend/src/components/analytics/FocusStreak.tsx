'use client';

import { useState, useMemo } from 'react';
import { cn } from '@/lib/utils';
import type { StreakData } from '@/lib/types';

interface FocusStreakProps {
  data: StreakData[];
}

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const DAYS = ['Mon', '', 'Wed', '', 'Fri', '', ''];

function getIntensity(count: number): string {
  if (count === 0) return 'bg-[#1a1a1a]';
  if (count <= 1) return 'bg-emerald-900/60';
  if (count <= 3) return 'bg-emerald-700/70';
  if (count <= 5) return 'bg-emerald-500/80';
  return 'bg-emerald-400';
}

export function FocusStreak({ data }: FocusStreakProps) {
  const [year, setYear] = useState(new Date().getFullYear());

  // Build a 52-week x 7-day grid
  const grid = useMemo(() => {
    const dataMap = new Map(data.map((d) => [d.date, d.count]));
    const weeks: { date: string; count: number; dayOfWeek: number }[][] = [];

    // Start from first day of year
    const startDate = new Date(year, 0, 1);
    // Adjust to the first Monday before or on Jan 1
    const startDow = startDate.getDay();
    const offset = startDow === 0 ? -6 : 1 - startDow;
    const gridStart = new Date(year, 0, 1 + offset);

    let currentWeek: { date: string; count: number; dayOfWeek: number }[] = [];

    for (let i = 0; i < 371; i++) {
      const d = new Date(gridStart);
      d.setDate(gridStart.getDate() + i);

      if (d.getFullYear() > year && d.getMonth() > 0) break;

      const dateStr = d.toISOString().split('T')[0];
      const dow = d.getDay();
      const adjustedDow = dow === 0 ? 6 : dow - 1; // Mon=0, Sun=6

      if (adjustedDow === 0 && currentWeek.length > 0) {
        weeks.push(currentWeek);
        currentWeek = [];
      }

      currentWeek.push({
        date: dateStr,
        count: dataMap.get(dateStr) || 0,
        dayOfWeek: adjustedDow,
      });
    }
    if (currentWeek.length > 0) weeks.push(currentWeek);

    return weeks;
  }, [data, year]);

  // Figure out month labels
  const monthLabels = useMemo(() => {
    const labels: { label: string; weekIndex: number }[] = [];
    let lastMonth = -1;

    grid.forEach((week, weekIndex) => {
      const firstDay = week[0];
      if (firstDay) {
        const month = new Date(firstDay.date).getMonth();
        if (month !== lastMonth) {
          labels.push({ label: MONTHS[month], weekIndex });
          lastMonth = month;
        }
      }
    });

    return labels;
  }, [grid]);

  return (
    <div className="bg-card border border-border rounded-xl p-4">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-semibold">Focus Streak</h3>
        <div className="flex items-center gap-3">
          <button
            onClick={() => setYear(year - 1)}
            className="text-text-muted hover:text-text-primary text-xs transition-colors"
            aria-label="Previous year"
          >
            &lt;
          </button>
          <span className="text-sm font-medium text-text-secondary">{year}</span>
          <button
            onClick={() => setYear(year + 1)}
            className="text-text-muted hover:text-text-primary text-xs transition-colors"
            aria-label="Next year"
          >
            &gt;
          </button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <div className="inline-flex flex-col gap-0.5 min-w-[700px]">
          {/* Month labels */}
          <div className="flex ml-8">
            {monthLabels.map((m, i) => (
              <div
                key={`${m.label}-${i}`}
                className="text-[10px] text-text-muted"
                style={{
                  position: 'relative',
                  left: `${m.weekIndex * 14}px`,
                  marginRight: i < monthLabels.length - 1
                    ? `${(monthLabels[i + 1]?.weekIndex - m.weekIndex) * 14 - 24}px`
                    : undefined,
                }}
              >
                {m.label}
              </div>
            ))}
          </div>

          {/* Grid */}
          <div className="flex gap-0.5">
            {/* Day labels */}
            <div className="flex flex-col gap-0.5 mr-1 w-6">
              {DAYS.map((day, i) => (
                <div key={i} className="h-[12px] text-[9px] text-text-muted leading-[12px]">
                  {day}
                </div>
              ))}
            </div>

            {/* Weeks */}
            {grid.map((week, weekIndex) => (
              <div key={weekIndex} className="flex flex-col gap-0.5">
                {Array.from({ length: 7 }).map((_, dayIndex) => {
                  const cell = week.find((c) => c.dayOfWeek === dayIndex);
                  return (
                    <div
                      key={dayIndex}
                      className={cn(
                        'w-[12px] h-[12px] rounded-sm',
                        cell ? getIntensity(cell.count) : 'bg-transparent'
                      )}
                      title={cell ? `${cell.date}: ${cell.count} session${cell.count !== 1 ? 's' : ''}` : ''}
                    />
                  );
                })}
              </div>
            ))}
          </div>

          {/* Legend */}
          <div className="flex items-center justify-end gap-1.5 mt-2">
            <span className="text-[10px] text-text-muted">Less</span>
            <div className="w-[12px] h-[12px] rounded-sm bg-[#1a1a1a]" />
            <div className="w-[12px] h-[12px] rounded-sm bg-emerald-900/60" />
            <div className="w-[12px] h-[12px] rounded-sm bg-emerald-700/70" />
            <div className="w-[12px] h-[12px] rounded-sm bg-emerald-500/80" />
            <div className="w-[12px] h-[12px] rounded-sm bg-emerald-400" />
            <span className="text-[10px] text-text-muted">More</span>
          </div>
        </div>
      </div>
    </div>
  );
}
