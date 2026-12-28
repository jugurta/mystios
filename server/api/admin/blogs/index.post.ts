import { randomBytes } from 'node:crypto'
import { requireAdmin } from '../../../utils/auth'
import { ensureBlogSchema, getDbPool, mapRowToBlogPost, type BlogPostRow } from '../../../utils/db'
import { slugify } from '../../../utils/slug'

interface CreateBlogBody {
  title?: string
  slug?: string
  excerpt?: string
  content?: string
  coverImage?: string | null
  tags?: string[]
  locale?: string
  published?: boolean
}

export default defineEventHandler(async (event) => {
  requireAdmin(event)
  await ensureBlogSchema()

  const body = await readBody<CreateBlogBody>(event)
  const title = typeof body?.title === 'string' ? body.title.trim() : ''
  const content = typeof body?.content === 'string' ? body.content : ''

  if (!title || !content.trim()) {
    throw createError({ statusCode: 400, statusMessage: 'Title and content are required.' })
  }

  const baseSlug = slugify(body?.slug?.trim() || title) || `post-${Date.now()}`
  const excerpt = typeof body?.excerpt === 'string' ? body.excerpt.trim() : ''
  const coverImage = typeof body?.coverImage === 'string' && body.coverImage.trim()
    ? body.coverImage.trim()
    : null
  const tags = Array.isArray(body?.tags)
    ? body.tags.map((t) => String(t).trim()).filter(Boolean)
    : []
  const locale = body?.locale === 'fr' ? 'fr' : 'en'
  const published = Boolean(body?.published)

  const db = getDbPool()

  let slug = baseSlug
  const existing = await db.query('SELECT 1 FROM blog_posts WHERE slug = $1 LIMIT 1', [slug])
  if (existing.rowCount && existing.rowCount > 0) {
    slug = `${baseSlug}-${randomBytes(3).toString('hex')}`
  }

  const result = await db.query<BlogPostRow>(
    `INSERT INTO blog_posts (slug, title, excerpt, content, cover_image, tags, locale, published, published_at)
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8, CASE WHEN $8 THEN NOW() ELSE NULL END)
     RETURNING id, slug, title, excerpt, content, cover_image, tags, locale, published, published_at, created_at, updated_at`,
    [slug, title, excerpt, content, coverImage, tags, locale, published]
  )

  setResponseStatus(event, 201)
  return mapRowToBlogPost(result.rows[0]!)
})
