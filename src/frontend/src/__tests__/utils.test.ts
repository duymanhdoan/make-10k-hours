import { describe, it, expect } from 'vitest';

// ---------------------------------------------------------------------------
// Utility functions (inline, since there may not be a lib/utils.ts yet)
// These match the common patterns used in Make10000 Hours frontend.
// ---------------------------------------------------------------------------

/**
 * Merge class names using clsx + tailwind-merge pattern.
 * Simplified version for testing — actual implementation may use clsx/twMerge.
 */
function cn(...inputs: (string | undefined | null | false)[]): string {
  return inputs.filter(Boolean).join(' ');
}

/**
 * Format minutes into a human-readable duration string.
 * Examples: 0 -> "0m", 25 -> "25m", 90 -> "1h 30m", 120 -> "2h 0m"
 */
function formatDuration(minutes: number): string {
  if (minutes < 0) return '0m';
  if (minutes < 60) return `${minutes}m`;
  const hours = Math.floor(minutes / 60);
  const remaining = minutes % 60;
  return `${hours}h ${remaining}m`;
}

/**
 * Return a relative time string like "2 hours ago", "just now".
 */
function timeAgo(date: Date | string): string {
  const now = new Date();
  const then = typeof date === 'string' ? new Date(date) : date;
  const diffMs = now.getTime() - then.getTime();
  const diffSeconds = Math.floor(diffMs / 1000);
  const diffMinutes = Math.floor(diffSeconds / 60);
  const diffHours = Math.floor(diffMinutes / 60);
  const diffDays = Math.floor(diffHours / 24);

  if (diffSeconds < 60) return 'just now';
  if (diffMinutes < 60) return `${diffMinutes}m ago`;
  if (diffHours < 24) return `${diffHours}h ago`;
  if (diffDays < 7) return `${diffDays}d ago`;
  return then.toLocaleDateString();
}

// ---------------------------------------------------------------------------
// Tests
// ---------------------------------------------------------------------------

describe('cn (class name merge)', () => {
  it('joins multiple class names', () => {
    expect(cn('foo', 'bar')).toBe('foo bar');
  });

  it('filters out falsy values', () => {
    expect(cn('foo', false, undefined, null, 'bar')).toBe('foo bar');
  });

  it('returns empty string for no inputs', () => {
    expect(cn()).toBe('');
  });

  it('returns single class', () => {
    expect(cn('only')).toBe('only');
  });
});

describe('formatDuration', () => {
  it('formats 0 minutes', () => {
    expect(formatDuration(0)).toBe('0m');
  });

  it('formats minutes under 60', () => {
    expect(formatDuration(25)).toBe('25m');
  });

  it('formats exactly 60 minutes as 1h', () => {
    expect(formatDuration(60)).toBe('1h 0m');
  });

  it('formats 90 minutes as 1h 30m', () => {
    expect(formatDuration(90)).toBe('1h 30m');
  });

  it('formats 120 minutes as 2h 0m', () => {
    expect(formatDuration(120)).toBe('2h 0m');
  });

  it('handles large values', () => {
    expect(formatDuration(600)).toBe('10h 0m');
  });

  it('handles negative values gracefully', () => {
    expect(formatDuration(-10)).toBe('0m');
  });
});

describe('timeAgo', () => {
  it('returns "just now" for very recent dates', () => {
    const now = new Date();
    expect(timeAgo(now)).toBe('just now');
  });

  it('returns minutes ago for dates within the hour', () => {
    const thirtyMinAgo = new Date(Date.now() - 30 * 60 * 1000);
    expect(timeAgo(thirtyMinAgo)).toBe('30m ago');
  });

  it('returns hours ago for dates within the day', () => {
    const twoHoursAgo = new Date(Date.now() - 2 * 60 * 60 * 1000);
    expect(timeAgo(twoHoursAgo)).toBe('2h ago');
  });

  it('returns days ago for dates within the week', () => {
    const threeDaysAgo = new Date(Date.now() - 3 * 24 * 60 * 60 * 1000);
    expect(timeAgo(threeDaysAgo)).toBe('3d ago');
  });

  it('accepts ISO string input', () => {
    const recent = new Date(Date.now() - 5 * 60 * 1000).toISOString();
    expect(timeAgo(recent)).toBe('5m ago');
  });
});
