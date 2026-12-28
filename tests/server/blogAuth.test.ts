import { describe, expect, it } from 'vitest'
import { slugify } from '../../server/utils/slug'
import {
  signSessionToken,
  verifyAdminCredentials,
  verifySessionToken
} from '../../server/utils/auth'
import { renderMarkdown } from '../../app/utils/markdown'
import { estimateReadingTime } from '../../app/utils/readingTime'

describe('slugify', () => {
  it('lowercases, strips accents, and replaces spaces with hyphens', () => {
    expect(slugify('Hello World!')).toBe('hello-world')
    expect(slugify('Architecture Hexagonale & TDD')).toBe('architecture-hexagonale-tdd')
    expect(slugify('  Café Résumé  ')).toBe('cafe-resume')
  })
})

describe('auth helpers', () => {
  const secret = 'test-secret-key-that-is-long-enough-123456'

  it('signs and verifies a valid session token', () => {
    const token = signSessionToken('admin@example.com', secret, 60)
    const session = verifySessionToken(token, secret)
    expect(session).toEqual({ email: 'admin@example.com' })
  })

  it('rejects a tampered token or wrong secret', () => {
    const token = signSessionToken('admin@example.com', secret, 60)
    expect(verifySessionToken(`${token}x`, secret)).toBeNull()
    expect(verifySessionToken(token, 'wrong-secret')).toBeNull()
  })

  it('rejects an expired token', () => {
    const token = signSessionToken('admin@example.com', secret, -10)
    expect(verifySessionToken(token, secret)).toBeNull()
  })

  it('verifies admin credentials case-insensitively on email and exactly on password', () => {
    expect(verifyAdminCredentials('Admin@Example.com', 's3cr3t', 'admin@example.com', 's3cr3t')).toBe(true)
    expect(verifyAdminCredentials('admin@example.com', 'wrong', 'admin@example.com', 's3cr3t')).toBe(false)
    expect(verifyAdminCredentials('other@example.com', 's3cr3t', 'admin@example.com', 's3cr3t')).toBe(false)
    expect(verifyAdminCredentials('', 's3cr3t', 'admin@example.com', 's3cr3t')).toBe(false)
  })
})

describe('markdown helpers', () => {
  it('renders markdown and strips dangerous script tags', () => {
    const html = renderMarkdown('# Title\n\nHello **world** <script>alert(1)</script>')
    expect(html).toContain('<h1>Title</h1>')
    expect(html).toContain('<strong>world</strong>')
    expect(html).not.toContain('<script>')
  })

  it('estimates reading time with a minimum of 1 minute', () => {
    expect(estimateReadingTime('')).toBe(1)
    expect(estimateReadingTime('short post')).toBe(1)
    expect(estimateReadingTime(Array(450).fill('word').join(' '))).toBe(3)
  })
})
