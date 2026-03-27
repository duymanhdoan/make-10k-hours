'use client'

import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts'

interface ProjectData {
  project_name: string
  project_color: string
  total_seconds: number
}

export function ProjectBreakdownChart({ data }: { data: ProjectData[] }) {
  const chartData = data.map((d) => ({
    name: d.project_name,
    hours: Number((d.total_seconds / 3600).toFixed(1)),
    color: d.project_color,
  }))

  if (chartData.length === 0) {
    return (
      <p className="text-sm text-muted-foreground text-center py-8">
        No project data for this period.
      </p>
    )
  }

  return (
    <div className="flex items-center gap-4">
      <ResponsiveContainer width="50%" height={200}>
        <PieChart>
          <Pie
            data={chartData}
            dataKey="hours"
            nameKey="name"
            innerRadius={50}
            outerRadius={80}
            paddingAngle={2}
          >
            {chartData.map((entry, i) => (
              <Cell key={i} fill={entry.color} />
            ))}
          </Pie>
          <Tooltip />
        </PieChart>
      </ResponsiveContainer>
      <div className="flex flex-col gap-2">
        {chartData.map((entry) => (
          <div key={entry.name} className="flex items-center gap-2 text-sm">
            <span
              className="size-3 rounded-full shrink-0"
              style={{ backgroundColor: entry.color }}
            />
            <span className="truncate">{entry.name}</span>
            <span className="text-muted-foreground ml-auto">{entry.hours}h</span>
          </div>
        ))}
      </div>
    </div>
  )
}
