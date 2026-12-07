const MILLISECONDS_PER_MINUTE = 60_000
const MINUTES_PER_HOUR = 60
const HOURS_PER_DAY = 24
const DAYS_PER_WEEK = 7

const MILLISECONDS_PER_HOUR = MILLISECONDS_PER_MINUTE * MINUTES_PER_HOUR
const MILLISECONDS_PER_DAY = MILLISECONDS_PER_HOUR * HOURS_PER_DAY
const MILLISECONDS_PER_WEEK = MILLISECONDS_PER_DAY * DAYS_PER_WEEK

const EMPTY_LABEL = '—'
const ZONELESS_ISO_TIMESTAMP = /^\d{4}-\d{2}-\d{2}[T ]\d{2}:\d{2}:\d{2}(\.\d{1,6})?$/
const UTC_SUFFIX = 'Z'

function parseAsUtcWhenZoneless(value: string) {
  const trimmed = value.trim()
  if (!ZONELESS_ISO_TIMESTAMP.test(trimmed)) {
    return Date.parse(trimmed)
  }
  return Date.parse(`${trimmed.replace(' ', 'T')}${UTC_SUFFIX}`)
}

export function formatTicketTime(value: string | null) {
  if (value === null || value.trim() === '') {
    return EMPTY_LABEL
  }

  const parsed = parseAsUtcWhenZoneless(value)
  if (Number.isNaN(parsed)) {
    return value
  }

  const elapsed = Date.now() - parsed
  if (elapsed < MILLISECONDS_PER_MINUTE) {
    return 'now'
  }
  if (elapsed < MILLISECONDS_PER_HOUR) {
    return `${Math.floor(elapsed / MILLISECONDS_PER_MINUTE)}m`
  }
  if (elapsed < MILLISECONDS_PER_DAY) {
    return `${Math.floor(elapsed / MILLISECONDS_PER_HOUR)}h`
  }
  if (elapsed < MILLISECONDS_PER_WEEK) {
    return `${Math.floor(elapsed / MILLISECONDS_PER_DAY)}d`
  }

  return new Date(parsed).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })
}
