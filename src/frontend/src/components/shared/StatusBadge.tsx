'use client';

import { cn } from '@/lib/utils';

interface StatusBadgeProps {
  status: string;
  className?: string;
}

const STATUS_STYLES: Record<string, string> = {
  todo: 'bg-zinc-500/10 text-zinc-400 border-zinc-500/20',
  doing: 'bg-accent/10 text-accent border-accent/20',
  done: 'bg-success/10 text-success border-success/20',
  cancelled: 'bg-danger/10 text-danger border-danger/20',
};

const STATUS_LABELS: Record<string, string> = {
  todo: 'To Do',
  doing: 'In Progress',
  done: 'Done',
  cancelled: 'Cancelled',
};

export function StatusBadge({ status, className }: StatusBadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-medium border',
        STATUS_STYLES[status] || STATUS_STYLES.todo,
        className
      )}
    >
      {STATUS_LABELS[status] || status}
    </span>
  );
}
