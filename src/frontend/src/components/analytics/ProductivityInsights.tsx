'use client';

import { useState, useEffect } from 'react';
import { cn, formatDurationLong } from '@/lib/utils';
import { api } from '@/lib/api';
import { KpiCard } from './KpiCard';
import { WorkingBreakdown } from './WorkingBreakdown';
import { ProjectBreakdown } from './ProjectBreakdown';
import { FocusStreak } from './FocusStreak';
import { WorkingHistory } from './WorkingHistory';
import type {
  Project,
  Session,
  DailyWorkData,
  ProjectBreakdown as ProjectBreakdownData,
  WorkingHistoryEntry,
  StreakData,
} from '@/lib/types';

type TimePeriod = 'last7' | 'last30' | 'lastMonth';

function getPeriodLabel(period: TimePeriod): string {
  switch (period) {
    case 'last7': return 'Last 7 Days';
    case 'last30': return 'Last 30 Days';
    case 'lastMonth': return 'Last Month';
  }
}

export function ProductivityInsights() {
  const [period, setPeriod] = useState<TimePeriod>('lastMonth');
  const [deepFocusEnabled, setDeepFocusEnabled] = useState(false);
  const [loading, setLoading] = useState(true);

  // Data states
  const [totalWorkMinutes, setTotalWorkMinutes] = useState(0);
  const [todayMinutes, setTodayMinutes] = useState(0);
  const [tasksCompleted, setTasksCompleted] = useState(0);
  const [totalTasks, setTotalTasks] = useState(0);
  const [currentStreak, setCurrentStreak] = useState(0);
  const [longestStreak, setLongestStreak] = useState(0);
  const [dailyData, setDailyData] = useState<DailyWorkData[]>([]);
  const [projectData, setProjectData] = useState<ProjectBreakdownData[]>([]);
  const [historyData, setHistoryData] = useState<WorkingHistoryEntry[]>([]);
  const [streakData, setStreakData] = useState<StreakData[]>([]);

  useEffect(() => {
    async function fetchData() {
      setLoading(true);
      try {
        const [sessions, projects, tasks] = await Promise.all([
          api.sessions.recent(),
          api.projects.list(),
          api.tasks.list(),
        ]);

        // Calculate KPIs
        const totalMin = sessions.reduce((sum: number, s: Session) => sum + s.duration, 0);
        setTotalWorkMinutes(totalMin);

        const today = new Date().toISOString().split('T')[0];
        const todayMin = sessions
          .filter((s: Session) => s.startedAt.startsWith(today))
          .reduce((sum: number, s: Session) => sum + s.duration, 0);
        setTodayMinutes(todayMin);

        const completed = tasks.filter((t) => t.status === 'done').length;
        setTasksCompleted(completed);
        setTotalTasks(tasks.length);

        // Calculate daily breakdown from sessions
        const dailyMap = new Map<string, number>();
        sessions.forEach((s: Session) => {
          const date = s.startedAt.split('T')[0];
          dailyMap.set(date, (dailyMap.get(date) || 0) + s.duration);
        });

        const sortedDays = Array.from(dailyMap.entries())
          .sort(([a], [b]) => a.localeCompare(b))
          .map(([date, minutes]) => {
            const d = new Date(date);
            return {
              date,
              minutes,
              label: d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
            };
          });
        setDailyData(sortedDays);

        // Project breakdown
        const projBreakdown: ProjectBreakdownData[] = projects
          .filter((p: Project) => p.totalMinutes > 0)
          .map((p: Project) => ({
            name: p.name,
            minutes: p.totalMinutes,
            color: p.color || '#F59E0B',
            percentage: totalMin > 0 ? Math.round((p.totalMinutes / totalMin) * 100) : 0,
          }));
        setProjectData(projBreakdown);

        // Working history
        const historyMap = new Map<string, { taskTitle: string; projectName: string; duration: number }[]>();
        sessions.forEach((s: Session) => {
          const date = new Date(s.startedAt).toLocaleDateString('en-US', {
            month: 'long',
            day: 'numeric',
          });
          const entries = historyMap.get(date) || [];
          entries.push({
            taskTitle: s.taskTitle || 'Unknown task',
            projectName: s.taskStatus || 'Unknown project',
            duration: s.duration,
          });
          historyMap.set(date, entries);
        });
        setHistoryData(
          Array.from(historyMap.entries()).map(([date, entries]) => ({ date, entries }))
        );

        // Streak calculation
        const uniqueDays = new Set(sessions.map((s: Session) => s.startedAt.split('T')[0]));
        const sortedUniqueDays = Array.from(uniqueDays).sort();

        let streak = 0;
        let maxStreak = 0;
        let tempStreak = 0;

        // Calculate current streak from today backwards
        const todayDate = new Date();
        for (let i = 0; i < 365; i++) {
          const checkDate = new Date(todayDate);
          checkDate.setDate(todayDate.getDate() - i);
          const dateStr = checkDate.toISOString().split('T')[0];
          if (uniqueDays.has(dateStr)) {
            streak++;
          } else if (i > 0) {
            break;
          }
        }
        setCurrentStreak(streak);

        // Longest streak
        sortedUniqueDays.forEach((day, i) => {
          if (i === 0) {
            tempStreak = 1;
          } else {
            const prev = new Date(sortedUniqueDays[i - 1]);
            const curr = new Date(day);
            const diff = (curr.getTime() - prev.getTime()) / (1000 * 60 * 60 * 24);
            tempStreak = diff === 1 ? tempStreak + 1 : 1;
          }
          maxStreak = Math.max(maxStreak, tempStreak);
        });
        setLongestStreak(maxStreak);

        // Streak heatmap data
        const streakMap: StreakData[] = [];
        dailyMap.forEach((minutes, date) => {
          streakMap.push({ date, count: Math.ceil(minutes / 25) });
        });
        setStreakData(streakMap);
      } catch {
        // API not available, keep empty states
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, [period]);

  const avgDailyMinutes = dailyData.length > 0
    ? Math.round(totalWorkMinutes / Math.max(dailyData.length, 1))
    : 0;

  const completionPct = totalTasks > 0
    ? Math.round((tasksCompleted / totalTasks) * 100)
    : 0;

  return (
    <div className="min-h-screen bg-background p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-4">
          <h1 className="text-lg font-semibold">Productivity Insights</h1>
          <button
            onClick={() => setDeepFocusEnabled(!deepFocusEnabled)}
            className={cn(
              'flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-medium transition-all',
              deepFocusEnabled
                ? 'bg-success/20 text-success border border-success/30'
                : 'bg-card text-text-muted border border-border'
            )}
          >
            <span className={cn(
              'w-2 h-2 rounded-full',
              deepFocusEnabled ? 'bg-success' : 'bg-text-muted'
            )} />
            Deep Focus
          </button>
        </div>

        <select
          value={period}
          onChange={(e) => setPeriod(e.target.value as TimePeriod)}
          className="bg-card border border-border rounded-lg px-4 py-2 text-sm text-text-secondary focus:outline-none focus:border-accent/50"
        >
          <option value="last7">Last 7 Days</option>
          <option value="last30">Last 30 Days</option>
          <option value="lastMonth">Last Month</option>
        </select>
      </div>

      {loading ? (
        <div className="flex items-center justify-center h-64">
          <div className="w-8 h-8 border-2 border-accent border-t-transparent rounded-full animate-spin" />
        </div>
      ) : (
        <div className="space-y-6">
          {/* KPI Cards Row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <KpiCard
              icon={
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10" />
                  <polyline points="12 6 12 12 16 14" />
                </svg>
              }
              iconColor="#3B82F6"
              label="Work Time"
              value={formatDurationLong(totalWorkMinutes)}
              subtitle={`Avg Daily ${formatDurationLong(avgDailyMinutes)}`}
            />
            <KpiCard
              icon={
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <circle cx="12" cy="12" r="6" />
                </svg>
              }
              iconColor="#22C55E"
              label="Today"
              value={todayMinutes > 0 ? formatDurationLong(todayMinutes) : '0m'}
              subtitle="Focus time today"
            />
            <KpiCard
              icon={
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
                </svg>
              }
              iconColor="#22C55E"
              label="Tasks Complete"
              value={`${completionPct}%`}
              subtitle={`${tasksCompleted}/${totalTasks} Completed`}
            />
            <KpiCard
              icon={
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z" />
                </svg>
              }
              iconColor="#F59E0B"
              label="Current Streak"
              value={`${currentStreak}d`}
              subtitle={`Longest ${longestStreak} days`}
            />
          </div>

          {/* Charts Row */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              <WorkingBreakdown data={dailyData} />
            </div>
            <div>
              <ProjectBreakdown data={projectData} />
            </div>
          </div>

          {/* History + Streak Row */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              <FocusStreak data={streakData} />
            </div>
            <div>
              <WorkingHistory data={historyData} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
