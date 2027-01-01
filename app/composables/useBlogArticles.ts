import type { BlogArticle, BlogArticleInput } from '~/types/blog'

export function useBlogArticles() {
  const supabase = useSupabaseClient()
  const { isConfigured } = useSupabaseStatus()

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
