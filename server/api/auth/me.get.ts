import { getAdminSession } from '../../utils/auth'

export default defineEventHandler((event) => {
  const session = getAdminSession(event)
  if (!session) {
    return { authenticated: false }
  }
  return {
    authenticated: true,
    email: session.email
  }
})
