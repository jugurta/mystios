import { requireAdmin } from '../../../utils/auth'
import { ensureBlogSchema, getDbPool, mapRowToBlogPost, type BlogPostRow } from '../../../utils/db'

export default defineEventHandler(async (event) => {
  requireAdmin(event)
  await ensureBlogSchema()
  const db = getDbPool()

  const result = await db.query<BlogPostRow>(
    `SELECT id, slug, title, excerpt, content, cover_image, tags, locale, published, published_at, created_at, updated_at
     FROM blog_posts
     ORDER BY updated_at DESC`
  )

  return result.rows.map(mapRowToBlogPost)
})
