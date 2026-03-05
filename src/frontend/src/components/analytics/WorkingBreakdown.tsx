'use client';

import { useState } from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import type { DailyWorkData } from '@/lib/types';

interface WorkingBreakdownProps {
  data: DailyWorkData[];
}

function formatYAxisTick(value: number): string {
  if (value === 0) return '0m';
  if (value < 60) return `${value}m`;
  const h = Math.floor(value / 60);
  const m = value % 60;
  return m === 0 ? `${h}h` : `${h}h ${m}m`;
}

interface TooltipPayloadEntry {
  value: number;
  payload: DailyWorkData;
}

function CustomTooltip({ active, payload }: { active?: boolean; payload?: TooltipPayloadEntry[] }) {
  if (!active || !payload?.length) return null;
  const data = payload[0];
  return (
    <div className="bg-card border border-border rounded-lg px-3 py-2 text-xs shadow-lg">
      <p className="text-text-secondary">{data.payload.label}</p>
      <p className="text-text-primary font-medium mt-0.5">
        {formatYAxisTick(data.value)}
      </p>
    </div>
  );
}

export function WorkingBreakdown({ data }: WorkingBreakdownProps) {
  const [period, setPeriod] = useState<'daily' | 'weekly'>('daily');

  return (
    <div className="bg-card border border-border rounded-xl p-4">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-semibold">Working Breakdown</h3>
        <select
          value={period}
          onChange={(e) => setPeriod(e.target.value as 'daily' | 'weekly')}
          className="bg-surface border border-border rounded-lg px-3 py-1.5 text-xs text-text-secondary focus:outline-none focus:border-accent/50"
        >
          <option value="daily">Daily</option>
          <option value="weekly">Weekly</option>
        </select>
      </div>

      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} barCategoryGap="30%">
            <CartesianGrid strokeDasharray="3 3" stroke="#3a3a3a" vertical={false} />
            <XAxis
              dataKey="label"
              tick={{ fontSize: 10, fill: '#71717A' }}
              tickLine={false}
              axisLine={{ stroke: '#3a3a3a' }}
            />
            <YAxis
              tickFormatter={formatYAxisTick}
              tick={{ fontSize: 10, fill: '#71717A' }}
              tickLine={false}
              axisLine={false}
              width={45}
            />
            <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(245, 158, 11, 0.05)' }} />
            <Bar dataKey="minutes" fill="#F59E0B" radius={[4, 4, 0, 0]} maxBarSize={32} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Legend */}
      <div className="flex items-center gap-2 mt-3">
        <span className="w-3 h-3 rounded-sm bg-accent" />
        <span className="text-xs text-text-muted">Focus sessions</span>
      </div>
    </div>
  );
}
