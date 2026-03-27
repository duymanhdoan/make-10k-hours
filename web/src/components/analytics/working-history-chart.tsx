'use client'

import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from 'recharts'

interface DailyData {
  date: string
  total_seconds: number
  session_count: number
}

export function WorkingHistoryChart({ data }: { data: DailyData[] }) {
  const chartData = data.map((d) => ({
    date: new Date(d.date).toLocaleDateString('en', { month: 'short', day: 'numeric' }),
    hours: Number((d.total_seconds / 3600).toFixed(1)),
    sessions: d.session_count,
  }))

  if (chartData.length === 0) {
    return (
      <p className="text-sm text-muted-foreground text-center py-8">
        No session data yet. Start a timer to see your history.
      </p>
    )
  }

  return (
    <ResponsiveContainer width="100%" height={250}>
      <BarChart data={chartData}>
        <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
        <XAxis dataKey="date" className="text-xs" />
        <YAxis className="text-xs" />
        <Tooltip
          contentStyle={{ backgroundColor: 'hsl(var(--card))', border: '1px solid hsl(var(--border))' }}
          labelStyle={{ color: 'hsl(var(--foreground))' }}
        />
        <Bar dataKey="hours" fill="#3b82f6" radius={[4, 4, 0, 0]} name="Hours" />
      </BarChart>
    </ResponsiveContainer>
  )
}
