'use client';

import { useState } from 'react';
import { cn } from '@/lib/utils';
import { KpiCard } from '@/components/analytics/KpiCard';

// Placeholder data for the Deep Focus page
// This page requires browser extension integration for actual site usage tracking
const MOCK_SITES = [
  { name: 'chat.zalo.me', time: '45m', sessions: 12 },
  { name: 'facebook.com', time: '38m', sessions: 8 },
  { name: 'docs.google.com', time: '1h 20m', sessions: 15 },
  { name: 'web.telegram.org', time: '22m', sessions: 6 },
  { name: 'notion.so', time: '55m', sessions: 10 },
  { name: 'app.make10000hours.com', time: '2h 10m', sessions: 20 },
  { name: 'chatgpt.com', time: '30m', sessions: 5 },
];

const BLOCKING_SITES = [
  { name: 'facebook.com', blocked: true },
  { name: 'x.com', blocked: false },
];

export function DeepFocusDashboard() {
  const [deepFocusEnabled, setDeepFocusEnabled] = useState(false);

  return (
    <div className="min-h-screen bg-background p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-4">
          <h1 className="text-lg font-semibold">Deep Focus</h1>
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

        <div className="flex items-center gap-2">
          <button className="bg-card border border-border rounded-lg px-4 py-2 text-sm text-text-secondary">
            Last 30 Days
          </button>
          <button className="bg-card border border-border rounded-lg px-4 py-2 text-sm text-text-secondary">
            Today
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <KpiCard
          icon={
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
              <line x1="8" y1="21" x2="16" y2="21" />
              <line x1="12" y1="17" x2="12" y2="21" />
            </svg>
          }
          iconColor="#3B82F6"
          label="All Screen Time"
          value="5h 40m"
          subtitle="Across all tracked sites"
        />
        <KpiCard
          icon={
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
            </svg>
          }
          iconColor="#22C55E"
          label="Working Time"
          value="3h 25m"
          subtitle="Productive sites"
        />
        <KpiCard
          icon={
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" />
              <circle cx="12" cy="12" r="3" />
            </svg>
          }
          iconColor="#22C55E"
          label="Deep Focus Time"
          value="2h 10m"
          subtitle="Uninterrupted work"
        />
        <KpiCard
          icon={
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10" />
              <line x1="15" y1="9" x2="9" y2="15" />
              <line x1="9" y1="9" x2="15" y2="15" />
            </svg>
          }
          iconColor="#EF4444"
          label="Distracting Time"
          value="1h 23m"
          subtitle="Social media & entertainment"
        />
      </div>

      {/* Main content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Usage time chart placeholder + Blocking sites */}
        <div className="lg:col-span-2 space-y-6">
          {/* Usage time chart */}
          <div className="bg-card border border-border rounded-xl p-4">
            <h3 className="text-sm font-semibold mb-4">Usage Time</h3>
            <div className="h-48 flex items-center justify-center text-text-muted text-sm">
              <div className="text-center">
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="mx-auto mb-2 text-text-muted">
                  <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
                </svg>
                <p>Usage time chart requires browser extension</p>
                <p className="text-xs text-text-muted mt-1">Install the Make 10,000 Hours extension to track site usage</p>
              </div>
            </div>
          </div>

          {/* Blocking sites */}
          <div className="bg-card border border-border rounded-xl p-4">
            <h3 className="text-sm font-semibold mb-4">Blocking Sites</h3>
            <div className="space-y-3">
              {BLOCKING_SITES.map((site) => (
                <div key={site.name} className="flex items-center justify-between py-2">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-surface border border-border flex items-center justify-center">
                      <span className="text-xs text-text-muted">
                        {site.name.charAt(0).toUpperCase()}
                      </span>
                    </div>
                    <span className="text-sm text-text-primary">{site.name}</span>
                  </div>
                  <button
                    className={cn(
                      'w-10 h-6 rounded-full transition-colors relative',
                      site.blocked ? 'bg-success' : 'bg-border'
                    )}
                  >
                    <span
                      className={cn(
                        'absolute top-1 w-4 h-4 rounded-full bg-white transition-transform',
                        site.blocked ? 'left-5' : 'left-1'
                      )}
                    />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Site usage list */}
        <div className="bg-card border border-border rounded-xl p-4">
          <h3 className="text-sm font-semibold mb-4">Site Usage</h3>

          {/* Mini donut placeholder */}
          <div className="flex items-center justify-center mb-4">
            <div className="w-24 h-24 rounded-full border-8 border-accent/30 flex items-center justify-center">
              <span className="text-xs text-text-muted">5h 40m</span>
            </div>
          </div>

          {/* Site list */}
          <div className="space-y-2">
            {MOCK_SITES.map((site) => (
              <div key={site.name} className="flex items-center justify-between py-2 border-b border-border/50 last:border-0">
                <div className="flex items-center gap-2">
                  <div className="w-5 h-5 rounded bg-surface flex items-center justify-center">
                    <span className="text-[9px] text-text-muted font-medium">
                      {site.name.charAt(0).toUpperCase()}
                    </span>
                  </div>
                  <span className="text-xs text-text-secondary truncate max-w-[140px]">
                    {site.name}
                  </span>
                </div>
                <div className="text-right">
                  <span className="text-xs text-text-primary">{site.time}</span>
                  <span className="text-[10px] text-text-muted ml-1">({site.sessions})</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
