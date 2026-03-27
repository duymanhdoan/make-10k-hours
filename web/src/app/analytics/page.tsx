import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { KpiCards } from '@/components/analytics/kpi-cards'
import { WorkingHistoryChart } from '@/components/analytics/working-history-chart'
import { ProjectBreakdownChart } from '@/components/analytics/project-breakdown-chart'

export default async function AnalyticsPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/login')

  const today = new Date().toISOString().split('T')[0]
  const weekAgo = new Date(Date.now() - 30 * 86400000).toISOString().split('T')[0]

  // Fetch all analytics data in parallel
  const [dailyResult, breakdownResult, streakResult, todayResult] = await Promise.all([
    supabase.rpc('get_daily_stats', {
      p_user_id: user.id,
      p_start: weekAgo,
      p_end: today,
    }),
    supabase.rpc('get_project_breakdown', {
      p_user_id: user.id,
      p_start: weekAgo,
      p_end: today,
    }),
    supabase.rpc('get_focus_streak', { p_user_id: user.id }),
    supabase.rpc('get_daily_stats', {
      p_user_id: user.id,
      p_start: today,
      p_end: today,
    }),
  ])

  const dailyStats = dailyResult.data ?? []
  const todayStats = todayResult.data?.[0]
  const breakdown = breakdownResult.data ?? []
  const streak = streakResult.data ?? 0

  // Calculate avg session length this period
  const totalSessions = dailyStats.reduce(
    (sum: number, d: { completed_sessions: number }) => sum + Number(d.completed_sessions),
    0
  )
  const totalSeconds = dailyStats.reduce(
    (sum: number, d: { total_seconds: number }) => sum + Number(d.total_seconds),
    0
  )
  const avgSessionSeconds = totalSessions > 0
    ? Math.round(totalSeconds / totalSessions)
    : 0

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold mb-6">Analytics</h1>

      <div className="grid gap-6">
        <KpiCards
          data={{
            totalSecondsToday: Number(todayStats?.total_seconds ?? 0),
            sessionsToday: Number(todayStats?.completed_sessions ?? 0),
            streak: Number(streak),
            avgSessionSeconds,
          }}
        />

        <div className="grid gap-6 lg:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Working History (30 days)</CardTitle>
            </CardHeader>
            <CardContent>
              <WorkingHistoryChart data={dailyStats} />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Project Breakdown</CardTitle>
            </CardHeader>
            <CardContent>
              <ProjectBreakdownChart data={breakdown} />
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
