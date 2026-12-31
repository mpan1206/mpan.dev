import { describe, expect, it } from 'vitest'
import { formatMonoDate } from '@/utils/formatDate'

describe('formatMonoDate', () => {
  it('formats a date with zero-padded month and day', () => {
    expect(formatMonoDate(new Date(2026, 0, 5))).toBe('2026-01-05')
  })

  it('formats double-digit month and day without extra padding', () => {
    expect(formatMonoDate(new Date(2026, 11, 31))).toBe('2026-12-31')
  })
})
