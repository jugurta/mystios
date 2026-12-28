import { Pool } from 'pg'

export interface BlogPostRow {
  id: string
  slug: string
  title: string
  excerpt: string
  content: string
  cover_image: string | null
  tags: string[]
  locale: string
  published: boolean
  published_at: Date | string | null
  created_at: Date | string
  updated_at: Date | string
}

export interface BlogPost {
  id: string
  slug: string
  title: string
  excerpt: string
  content: string
  coverImage: string | null
  tags: string[]
  locale: string
  published: boolean
  publishedAt: string | null
  createdAt: string
  updatedAt: string
}

let pool: Pool | null = null
let schemaPromise: Promise<void> | null = null

export function getDbPool(): Pool {
  if (!pool) {
    const config = useRuntimeConfig()
    pool = new Pool({
      connectionString: config.databaseUrl,
      max: 10,
      idleTimeoutMillis: 30000,
      connectionTimeoutMillis: 5000
    })
  }
  return pool
}

export async function ensureBlogSchema(): Promise<void> {
  if (schemaPromise) return schemaPromise
  schemaPromise = (async () => {
    const db = getDbPool()
    await db.query(`
      CREATE TABLE IF NOT EXISTS blog_posts (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        slug TEXT UNIQUE NOT NULL,
        title TEXT NOT NULL,
        excerpt TEXT NOT NULL DEFAULT '',
        content TEXT NOT NULL,
        cover_image TEXT,
        tags TEXT[] NOT NULL DEFAULT '{}',
        locale TEXT NOT NULL DEFAULT 'en',
        published BOOLEAN NOT NULL DEFAULT FALSE,
        published_at TIMESTAMPTZ,
        created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
        updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
      );
      CREATE INDEX IF NOT EXISTS idx_blog_posts_published_date ON blog_posts (published, published_at DESC, created_at DESC);
    `)
  })().catch((err) => {
    schemaPromise = null
    throw err
  })
  return schemaPromise
}

export function mapRowToBlogPost(row: BlogPostRow): BlogPost {
  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    excerpt: row.excerpt,
    content: row.content,
    coverImage: row.cover_image,
    tags: Array.isArray(row.tags) ? row.tags : [],
    locale: row.locale,
    published: row.published,
    publishedAt: row.published_at ? new Date(row.published_at).toISOString() : null,
    createdAt: new Date(row.created_at).toISOString(),
    updatedAt: new Date(row.updated_at).toISOString()
  }
}
