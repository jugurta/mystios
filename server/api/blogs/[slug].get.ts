import { ensureBlogSchema, getDbPool, mapRowToBlogPost, type BlogPostRow } from '../../utils/db'

export default defineEventHandler(async (event) => {
  const slug = getRouterParam(event, 'slug')
  if (!slug) {
    throw createError({ statusCode: 400, statusMessage: 'Missing slug' })
  }

  await ensureBlogSchema()
  const db = getDbPool()

  const result = await db.query<BlogPostRow>(
    `SELECT id, slug, title, excerpt, content, cover_image, tags, locale, published, published_at, created_at, updated_at
     FROM blog_posts
     WHERE slug = $1
     LIMIT 1`,
    [slug]
  )

  const row = result.rows[0]
  if (!row) {
    throw createError({ statusCode: 404, statusMessage: 'Post not found' })
  }

  if (!row.published) {
    throw createError({ statusCode: 404, statusMessage: 'Post not found' })
  }

  setResponseHeader(event, 'Cache-Control', 'public, s-maxage=60, stale-while-revalidate=300')

  return mapRowToBlogPost(row)
})
