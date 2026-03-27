/** Format seconds into a human-readable duration like "12h 30m" */
export function formatDuration(totalSeconds: number): string {
  const hours = Math.floor(totalSeconds / 3600)
  const minutes = Math.floor((totalSeconds % 3600) / 60)
  if (hours === 0) return `${minutes}m`
  if (minutes === 0) return `${hours}h`
  return `${hours}h ${minutes}m`
}

/** Format seconds into decimal hours like "12.5" */
export function formatHours(totalSeconds: number): string {
  return (totalSeconds / 3600).toFixed(1)
}
