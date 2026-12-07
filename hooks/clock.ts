const DAY_STARTS_AT_HOUR = 6
const NIGHT_STARTS_AT_HOUR = 18
const MINUTES_PER_HOUR = 60
const MS_PER_MINUTE = 60_000

export type Scheme = 'light' | 'dark'

export const parseUtcOffsetMinutes = (text: string): number | undefined => {
  const match = /^([+-])(\d{2})(\d{2})$/.exec(text.trim())
  if (match === null) {
    return undefined
  }
  const sign = match[1] === '-' ? -1 : 1
  return sign * (Number(match[2]) * MINUTES_PER_HOUR + Number(match[3]))
}

export const localHour = (epochMs: number, utcOffsetMinutes: number): number =>
  new Date(epochMs + utcOffsetMinutes * MS_PER_MINUTE).getUTCHours()

export const schemeForHour = (hour: number): Scheme =>
  hour >= DAY_STARTS_AT_HOUR && hour < NIGHT_STARTS_AT_HOUR ? 'light' : 'dark'
