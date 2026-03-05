'use client';

import { cn } from '@/lib/utils';

interface PriorityBadgeProps {
  priority: string;
  className?: string;
}

const PRIORITY_STYLES: Record<string, string> = {
  low: 'bg-info/10 text-info border-info/20',
  medium: 'bg-accent/10 text-accent border-accent/20',
  high: 'bg-orange-500/10 text-orange-400 border-orange-500/20',
  urgent: 'bg-danger/10 text-danger border-danger/20',
};

const PRIORITY_LABELS: Record<string, string> = {
  low: 'Low',
  medium: 'Medium',
  high: 'High',
  urgent: 'Urgent',
};

export function PriorityBadge({ priority, className }: PriorityBadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-medium border',
        PRIORITY_STYLES[priority] || PRIORITY_STYLES.medium,
        className
      )}
    >
      {PRIORITY_LABELS[priority] || priority}
    </span>
  );
}
