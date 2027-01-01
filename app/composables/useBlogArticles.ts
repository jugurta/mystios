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

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 96)
}

export function useBlogArticles() {
  const supabase = useSupabaseClient()
  const config = useRuntimeConfig()
  const isConfigured = computed(() => {
    const sb = config.public.supabase as { url?: string; key?: string } | undefined
    return Boolean(
      sb?.url &&
      sb.url !== 'https://placeholder.supabase.co' &&
      sb?.key &&
      sb.key !== 'placeholder-anon-key'
    )
  })

  async function fetchPublishedArticles(locale?: string): Promise<BlogArticle[]> {
    if (!isConfigured.value) return []
    let query = supabase
      .from('articles')
      .select('*')
      .eq('published', true)
      .order('published_at', { ascending: false, nullsFirst: false })
      .order('created_at', { ascending: false })

    if (locale === 'en' || locale === 'fr') {
      query = query.eq('locale', locale)
    }

    const { data, error } = await query
    if (error) throw error
    return (data as BlogArticle[]) || []
  }

  async function fetchArticleBySlug(slug: string): Promise<BlogArticle | null> {
    if (!isConfigured.value) return null
    const { data, error } = await supabase
      .from('articles')
      .select('*')
      .eq('slug', slug)
      .eq('published', true)
      .maybeSingle()

    if (error) throw error
    return (data as BlogArticle | null) ?? null
  }

  async function fetchAllArticles(): Promise<BlogArticle[]> {
    if (!isConfigured.value) return []
    const { data, error } = await supabase
      .from('articles')
      .select('*')
      .order('updated_at', { ascending: false })

    if (error) throw error
    return (data as BlogArticle[]) || []
  }

  async function createArticle(input: BlogArticleInput): Promise<BlogArticle> {
    if (!isConfigured.value) throw new Error('Supabase is not configured.')
    const { data: userData } = await supabase.auth.getUser()
    const payload = {
      slug: input.slug,
      title: input.title,
      excerpt: input.excerpt,
      content: input.content,
      locale: input.locale,
      tags: input.tags,
      cover_image: input.cover_image || null,
      published: input.published,
      published_at: input.published ? new Date().toISOString() : null,
      author_id: userData.user?.id ?? null
    }
    const { data, error } = await supabase
      .from('articles')
      .insert(payload)
      .select()
      .single()

    if (error) throw error
    return data as BlogArticle
  }

  async function updateArticle(id: string, input: Partial<BlogArticleInput>, existingPublishedAt?: string | null): Promise<BlogArticle> {
    if (!isConfigured.value) throw new Error('Supabase is not configured.')
    const payload: Record<string, unknown> = { ...input }
    if ('cover_image' in input) {
      payload.cover_image = input.cover_image || null
    }
    if (typeof input.published === 'boolean') {
      payload.published_at = input.published
        ? (existingPublishedAt || new Date().toISOString())
        : null
    }
    const { data, error } = await supabase
      .from('articles')
      .update(payload)
      .eq('id', id)
      .select()
      .single()

    if (error) throw error
    return data as BlogArticle
  }

  async function deleteArticle(id: string): Promise<void> {
    if (!isConfigured.value) throw new Error('Supabase is not configured.')
    const { error } = await supabase
      .from('articles')
      .delete()
      .eq('id', id)

    if (error) throw error
  }

  return {
    isConfigured,
    fetchPublishedArticles,
    fetchArticleBySlug,
    fetchAllArticles,
    createArticle,
    updateArticle,
    deleteArticle
  }
}
