import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Globe } from 'lucide-react'
import { formatDuration } from '@/lib/format-duration'

export default async function SiteUsagePage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/login')

  const today = new Date().toISOString().split('T')[0]
  const weekAgo = new Date(Date.now() - 7 * 86400000).toISOString().split('T')[0]

  const { data: logs } = await supabase
    .from('site_usage_logs')
    .select('domain, category, duration_seconds')
    .eq('user_id', user.id)
    .gte('started_at', weekAgo)
    .lte('started_at', today)
    .order('duration_seconds', { ascending: false })

  // Aggregate by domain
  const domainMap = new Map<string, { seconds: number; category: string }>()
  for (const log of logs ?? []) {
    const existing = domainMap.get(log.domain)
    if (existing) {
      existing.seconds += log.duration_seconds
    } else {
      domainMap.set(log.domain, {
        seconds: log.duration_seconds,
        category: log.category,
      })
    }
  }

  const domains = Array.from(domainMap.entries())
    .sort((a, b) => b[1].seconds - a[1].seconds)
    .slice(0, 20)

  const categoryColors: Record<string, string> = {
    productive: 'text-green-500',
    neutral: 'text-muted-foreground',
    distracting: 'text-red-500',
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold mb-6">Site Usage</h1>

      <Card>
        <CardHeader>
          <CardTitle>Top Sites (7 days)</CardTitle>
        </CardHeader>
        <CardContent>
          {domains.length === 0 ? (
            <div className="text-center py-12">
              <Globe className="size-12 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground">
                No usage data yet. Install the Chrome extension to start tracking.
              </p>
            </div>
          ) : (
            <div className="divide-y">
              {domains.map(([domain, data]) => (
                <div
                  key={domain}
                  className="flex items-center justify-between py-2"
                >
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium">{domain}</span>
                    <span
                      className={`text-xs ${categoryColors[data.category] ?? 'text-muted-foreground'}`}
                    >
                      {data.category}
                    </span>
                  </div>
                  <span className="text-sm text-muted-foreground">
                    {formatDuration(data.seconds)}
                  </span>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
