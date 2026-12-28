import { requireAdmin } from '../../../utils/auth'
import { ensureBlogSchema, getDbPool } from '../../../utils/db'

export default defineEventHandler(async (event) => {
  requireAdmin(event)
  await ensureBlogSchema()

  const id = getRouterParam(event, 'id')
  if (!id) {
    throw createError({ statusCode: 400, statusMessage: 'Missing post id' })
  }

  const db = getDbPool()
  const result = await db.query('DELETE FROM blog_posts WHERE id = $1', [id])

  if (!result.rowCount) {
    throw createError({ statusCode: 404, statusMessage: 'Post not found' })
  }

  return { ok: true }
})
