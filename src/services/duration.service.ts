const SECONDS_PER_MINUTE = 60

export function formatDuration(totalSeconds: number) {
  if (totalSeconds <= 0) {
    return '—'
  }

  const minutes = Math.floor(totalSeconds / SECONDS_PER_MINUTE)
  const seconds = Math.round(totalSeconds % SECONDS_PER_MINUTE)

  if (minutes === 0) {
    return `${seconds}s`
  }

  return `${minutes}m ${seconds}s`
}
