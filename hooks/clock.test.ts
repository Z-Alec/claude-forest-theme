import { expect, test } from 'claude-code/testing'

import { localHour, parseUtcOffsetMinutes, schemeForHour } from './clock'

test('reads the host offset that date +%z prints', () => {
  expect(parseUtcOffsetMinutes('+1100\n')).toBe(660)
  expect(parseUtcOffsetMinutes('-0530')).toBe(-330)
  expect(parseUtcOffsetMinutes('UTC')).toBeUndefined()
})

test('10:50pm in Sydney is night even when the runtime clock is UTC', () => {
  const sydneyLateEvening = Date.UTC(2026, 11, 7, 11, 50)
  expect(localHour(sydneyLateEvening, 660)).toBe(22)
  expect(schemeForHour(localHour(sydneyLateEvening, 660))).toBe('dark')
})

test('day runs from 6am to just before 6pm', () => {
  expect(schemeForHour(5)).toBe('dark')
  expect(schemeForHour(6)).toBe('light')
  expect(schemeForHour(17)).toBe('light')
  expect(schemeForHour(18)).toBe('dark')
})
