import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { formatDuration } from '@/lib/format-duration'
import { Clock, Flame, Target, Timer } from 'lucide-react'

interface KpiData {
  totalSecondsToday: number
  sessionsToday: number
  streak: number
  avgSessionSeconds: number
}

export function KpiCards({ data }: { data: KpiData }) {
  const cards = [
    {
      title: 'Today',
      value: formatDuration(data.totalSecondsToday),
      icon: Clock,
    },
    {
      title: 'Streak',
      value: `${data.streak} days`,
      icon: Flame,
    },
    {
      title: 'Sessions Today',
      value: data.sessionsToday.toString(),
      icon: Target,
    },
    {
      title: 'Avg Session',
      value: formatDuration(data.avgSessionSeconds),
      icon: Timer,
    },
  ]

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {cards.map((card) => (
        <Card key={card.title}>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-1">
              <card.icon className="size-4" />
              {card.title}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">{card.value}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
