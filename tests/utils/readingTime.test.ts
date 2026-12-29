import { describe, expect, it } from 'vitest'
import { estimateReadingTime } from '~/utils/readingTime'

describe('estimateReadingTime', () => {
  it('estimates reading time with a minimum of 1 minute', () => {
    expect(estimateReadingTime('')).toBe(1)
    expect(estimateReadingTime('short post')).toBe(1)
    expect(estimateReadingTime(Array(450).fill('word').join(' '))).toBe(3)
  })
})
