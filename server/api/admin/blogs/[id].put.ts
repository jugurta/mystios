import { requireAdmin } from '../../../utils/auth'
import { ensureBlogSchema, getDbPool, mapRowToBlogPost, type BlogPostRow } from '../../../utils/db'
import { slugify } from '../../../utils/slug'

interface UpdateBlogBody {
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

  const id = getRouterParam(event, 'id')
  if (!id) {
    throw createError({ statusCode: 400, statusMessage: 'Missing post id' })
  }

  const body = await readBody<UpdateBlogBody>(event)
  const db = getDbPool()

  const currentRes = await db.query<BlogPostRow>(
    `SELECT id, slug, title, excerpt, content, cover_image, tags, locale, published, published_at, created_at, updated_at
     FROM blog_posts
     WHERE id = $1
     LIMIT 1`,
    [id]
  )

  const current = currentRes.rows[0]
  if (!current) {
    throw createError({ statusCode: 404, statusMessage: 'Post not found' })
  }

  const title = typeof body?.title === 'string' && body.title.trim() ? body.title.trim() : current.title
  const content = typeof body?.content === 'string' ? body.content : current.content
  const excerpt = typeof body?.excerpt === 'string' ? body.excerpt.trim() : current.excerpt
  const rawSlug = typeof body?.slug === 'string' && body.slug.trim() ? body.slug.trim() : current.slug
  const slug = slugify(rawSlug) || current.slug
  const coverImage = body?.coverImage !== undefined
    ? (typeof body.coverImage === 'string' && body.coverImage.trim() ? body.coverImage.trim() : null)
    : current.cover_image
  const tags = Array.isArray(body?.tags)
    ? body.tags.map((t) => String(t).trim()).filter(Boolean)
    : current.tags
  const locale = body?.locale === 'fr' || body?.locale === 'en' ? body.locale : current.locale
  const published = typeof body?.published === 'boolean' ? body.published : current.published

  const result = await db.query<BlogPostRow>(
    `UPDATE blog_posts
     SET title = $1,
         slug = $2,
         excerpt = $3,
         content = $4,
         cover_image = $5,
         tags = $6,
         locale = $7,
         published = $8,
         published_at = CASE WHEN $8 THEN COALESCE(published_at, NOW()) ELSE published_at END,
         updated_at = NOW()
     WHERE id = $9
     RETURNING id, slug, title, excerpt, content, cover_image, tags, locale, published, published_at, created_at, updated_at`,
    [title, slug, excerpt, content, coverImage, tags, locale, published, id]
  )

  return mapRowToBlogPost(result.rows[0]!)
})
