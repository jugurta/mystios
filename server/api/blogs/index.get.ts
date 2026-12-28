import { ensureBlogSchema, getDbPool, mapRowToBlogPost, type BlogPostRow } from '../../utils/db'

export default defineEventHandler(async (event) => {
  await ensureBlogSchema()
  const db = getDbPool()
  const query = getQuery(event)

  const conditions: string[] = ['published = TRUE']
  const params: unknown[] = []

  if (typeof query.tag === 'string' && query.tag.trim()) {
    params.push(query.tag.trim())
    conditions.push(`$${params.length} = ANY(tags)`)
  }

  if (typeof query.locale === 'string' && ['en', 'fr'].includes(query.locale)) {
    params.push(query.locale)
    conditions.push(`locale = $${params.length}`)
  }

  if (typeof query.search === 'string' && query.search.trim()) {
    params.push(`%${query.search.trim()}%`)
    const idx = params.length
    conditions.push(`(title ILIKE $${idx} OR excerpt ILIKE $${idx} OR content ILIKE $${idx})`)
  }

  const sql = `
    SELECT id, slug, title, excerpt, content, cover_image, tags, locale, published, published_at, created_at, updated_at
    FROM blog_posts
    WHERE ${conditions.join(' AND ')}
    ORDER BY published_at DESC NULLS LAST, created_at DESC
  `

  const result = await db.query<BlogPostRow>(sql, params)
  setResponseHeader(event, 'Cache-Control', 'public, s-maxage=60, stale-while-revalidate=300')
  return result.rows.map(mapRowToBlogPost)
})
