export interface BlogArticle {
  id: string
  slug: string
  title: string
  excerpt: string
  content: string
  locale: 'en' | 'fr'
  tags: string[]
  cover_image: string | null
  published: boolean
  published_at: string | null
  author_id: string | null
  created_at: string
  updated_at: string
}

export interface BlogArticleInput {
  slug: string
  title: string
  excerpt: string
  content: string
  locale: 'en' | 'fr'
  tags: string[]
  cover_image?: string | null
  published: boolean
}
