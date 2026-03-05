'use client';

import { cn } from '@/lib/utils';

interface KpiCardProps {
  icon: React.ReactNode;
  iconColor: string;
  label: string;
  value: string;
  subtitle: string;
}

export function KpiCard({ icon, iconColor, label, value, subtitle }: KpiCardProps) {
  return (
    <div className="bg-card border border-border rounded-xl p-4 flex flex-col gap-3">
      <div className="flex items-center gap-2">
        <div
          className={cn('w-8 h-8 rounded-lg flex items-center justify-center')}
          style={{ backgroundColor: `${iconColor}20` }}
        >
          <span style={{ color: iconColor }}>{icon}</span>
        </div>
        <span className="text-xs text-text-muted uppercase tracking-wider font-medium">
          {label}
        </span>
      </div>
      <div>
        <p className="text-2xl font-semibold text-text-primary">{value}</p>
        <p className="text-xs text-text-muted mt-0.5">{subtitle}</p>
      </div>
    </div>
  );
}
