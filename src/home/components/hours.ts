/** Opening hours, as minutes from midnight. 24 * 60 means midnight at the end of the day. */
const SCHEDULE: Record<number, { open: number; close: number }> = {
  0: { open: 10 * 60, close: 24 * 60 },
  1: { open: 14 * 60, close: 22 * 60 },
  2: { open: 14 * 60, close: 22 * 60 },
  3: { open: 14 * 60, close: 22 * 60 },
  4: { open: 14 * 60, close: 22 * 60 },
  5: { open: 14 * 60, close: 24 * 60 },
  6: { open: 10 * 60, close: 24 * 60 },
}

export const HOURS_ROWS = [
  { id: 'weekday', label: 'Monday to Thursday', hours: '2 PM – 10 PM', days: [1, 2, 3, 4] },
  { id: 'friday', label: 'Friday', hours: '2 PM – 12 AM', days: [5] },
  {
    id: 'weekend',
    label: 'Saturday, Sunday & public holidays',
    hours: '10 AM – 12 AM',
    days: [6, 0],
  },
]

const DAY_INDEX: Record<string, number> = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 }

export function nairobiNow(date = new Date()) {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Africa/Nairobi',
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(date)
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? '0'
  return {
    day: DAY_INDEX[get('weekday')] ?? 0,
    minutes: Number(get('hour')) * 60 + Number(get('minute')),
  }
}

function fmt(mins: number) {
  if (mins === 24 * 60 || mins === 0) return '12 AM'
  const h = Math.floor(mins / 60)
  const suffix = h >= 12 ? 'PM' : 'AM'
  const h12 = h % 12 === 0 ? 12 : h % 12
  return `${h12} ${suffix}`
}

export type Status = { open: boolean; label: string }

export function openStatus(override: 'live' | 'open' | 'closed' = 'live'): Status {
  const { day, minutes } = nairobiNow()
  const today = SCHEDULE[day]
  if (override === 'open') return { open: true, label: `Open now, closes ${fmt(today.close)}` }
  if (override === 'closed') return { open: false, label: `Closed, opens ${fmt(today.open)}` }

  if (minutes >= today.open && minutes < today.close) {
    return { open: true, label: `Open now, closes ${fmt(today.close)}` }
  }
  if (minutes < today.open) return { open: false, label: `Closed, opens ${fmt(today.open)}` }
  const tomorrow = SCHEDULE[(day + 1) % 7]
  return { open: false, label: `Closed, opens ${fmt(tomorrow.open)}` }
}
