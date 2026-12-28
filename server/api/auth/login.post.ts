import { setAdminSession, verifyAdminCredentials } from '../../utils/auth'

export default defineEventHandler(async (event) => {
  const body = await readBody<{ email?: string; password?: string }>(event)
  const email = typeof body?.email === 'string' ? body.email : ''
  const password = typeof body?.password === 'string' ? body.password : ''

  const config = useRuntimeConfig()
  if (!config.sessionSecret || !config.adminPassword) {
    throw createError({
      statusCode: 500,
      statusMessage: 'Admin authentication is not configured on the server.'
    })
  }

  const valid = verifyAdminCredentials(email, password, config.adminEmail, config.adminPassword)
  if (!valid) {
    throw createError({
      statusCode: 401,
      statusMessage: 'Invalid email or password.'
    })
  }

  const normalizedEmail = config.adminEmail.trim().toLowerCase()
  setAdminSession(event, normalizedEmail)

  return {
    authenticated: true,
    email: normalizedEmail
  }
})
