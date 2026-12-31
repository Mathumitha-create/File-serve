import { describe, expect, it } from 'vitest'
import { money, percent, dateLabel } from '../src/utils/format'
describe('financial display preserves unavailable, zero and negative amounts', () => {
  it('uses Indian crore and lakh formatting', () => {
    expect(money('112460000')).toBe('₹11.25 Cr')
    expect(money('891000')).toBe('₹8.91 L')
    expect(money('-310000')).toBe('−₹3.1 L')
    expect(money('112460000',false)).toBe('₹11,24,60,000')
  })
  it('does not replace missing amounts with zero', () => {
    expect(money(null)).toBe('Not available')
    expect(money('0')).toBe('₹0')
    expect(percent('0')).toBe('0%')
    expect(percent(null)).toBe('Not available')
  })
  it('formats dates without a timezone shift', () => {
    expect(dateLabel('2016-07-11')).toBe('11 Jul 2016')
    expect(dateLabel(null)).toBe('Date unavailable')
  })
})
