import { parseAgentLocale, renderRawPage } from '../../utils/agentMarkdown'

export default defineEventHandler((event) => {
  const slug = getRouterParam(event, 'slug') || ''
  const query = getQuery(event)
  const locale = parseAgentLocale(query.lang)
  const content = renderRawPage(slug, locale)

  if (!content) {
    throw createError({
      statusCode: 404,
      statusMessage: 'Markdown page not found'
    })
  }

  setHeader(event, 'Content-Type', 'text/markdown; charset=utf-8')
  setHeader(event, 'Vary', 'Accept')
  return content
})
