import { createHmac, timingSafeEqual } from 'node:crypto'
import type { H3Event } from 'h3'

export const ADMIN_COOKIE_NAME = 'mystios_admin_session'
const DEFAULT_MAX_AGE_SECONDS = 60 * 60 * 24 * 7 // 7 days

function safeCompare(a: string, b: string): boolean {
  const bufA = Buffer.from(a, 'utf8')
  const bufB = Buffer.from(b, 'utf8')
  if (bufA.length !== bufB.length) return false
  return timingSafeEqual(bufA, bufB)
}

export function verifyAdminCredentials(
  email: string,
  password: string,
  expectedEmail: string,
  expectedPassword: string
): boolean {
  if (!email || !password || !expectedEmail || !expectedPassword) return false
  const emailMatch = safeCompare(email.trim().toLowerCase(), expectedEmail.trim().toLowerCase())
  const passwordMatch = safeCompare(password, expectedPassword)
  return emailMatch && passwordMatch
}

export function signSessionToken(
  email: string,
  secret: string,
  maxAgeSeconds = DEFAULT_MAX_AGE_SECONDS
): string {
  const exp = Math.floor(Date.now() / 1000) + maxAgeSeconds
  const payload = Buffer.from(JSON.stringify({ email, exp }), 'utf8').toString('base64url')
  const signature = createHmac('sha256', secret).update(payload).digest('base64url')
  return `${payload}.${signature}`
}

export function verifySessionToken(
  token: string,
  secret: string
): { email: string } | null {
  if (!token || !secret) return null
  const parts = token.split('.')
  if (parts.length !== 2) return null
  const [payload, signature] = parts
  if (!payload || !signature) return null

  const expectedSig = createHmac('sha256', secret).update(payload).digest('base64url')
  if (!safeCompare(signature, expectedSig)) return null

  try {
    const parsed = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8')) as {
      email?: string
      exp?: number
    }
    if (!parsed.email || typeof parsed.exp !== 'number') return null
    if (parsed.exp < Math.floor(Date.now() / 1000)) return null
    return { email: parsed.email }
  } catch {
    return null
  }
}

export function setAdminSession(event: H3Event, email: string): void {
  const config = useRuntimeConfig()
  const token = signSessionToken(email, config.sessionSecret, DEFAULT_MAX_AGE_SECONDS)
  setCookie(event, ADMIN_COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: DEFAULT_MAX_AGE_SECONDS
  })
}

export function clearAdminSession(event: H3Event): void {
  deleteCookie(event, ADMIN_COOKIE_NAME, {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/'
  })
}

export function getAdminSession(event: H3Event): { email: string } | null {
  const config = useRuntimeConfig()
  const token = getCookie(event, ADMIN_COOKIE_NAME)
  if (!token) return null
  return verifySessionToken(token, config.sessionSecret)
}

export function requireAdmin(event: H3Event): { email: string } {
  const session = getAdminSession(event)
  if (!session) {
    throw createError({ statusCode: 401, statusMessage: 'Unauthorized' })
  }
  return session
}
