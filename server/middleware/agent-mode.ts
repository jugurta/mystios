import { renderLlmsFullTxt, renderLlmsTxt, renderRawPage, type AgentLocale } from '../utils/agentMarkdown'

const IGNORED_PREFIXES = ['/api/', '/_nuxt/', '/_i18n/', '/__nuxt', '/images/', '/raw/', '/llms', '/favicon']

function wantsMarkdown(acceptHeader: string | undefined, formatQuery: unknown): boolean {
  if (formatQuery === 'md' || formatQuery === 'markdown') return true
  if (!acceptHeader) return false
  const lower = acceptHeader.toLowerCase()
  if (!lower.includes('text/markdown')) return false
  const mdIdx = lower.indexOf('text/markdown')
  const htmlIdx = lower.indexOf('text/html')
  return htmlIdx === -1 || mdIdx < htmlIdx
}

export default defineEventHandler((event) => {
  if (event.method !== 'GET' && event.method !== 'HEAD') return

  const url = getRequestURL(event)
  const pathname = url.pathname

  if (IGNORED_PREFIXES.some(prefix => pathname.startsWith(prefix))) return
  if (/\.(js|css|png|jpg|jpeg|webp|svg|ico|woff2?|json|xml|txt)$/i.test(pathname)) return

  const accept = getHeader(event, 'accept')
  const query = getQuery(event)
  if (!wantsMarkdown(accept, query.format)) return

  const isFrench = pathname === '/fr' || pathname.startsWith('/fr/')
  const locale: AgentLocale = isFrench ? 'fr' : 'en'
  const stripped = pathname.replace(/^\/(en|fr)(\/|$)/, '/').replace(/\/+$/, '') || '/'

  let body: string | null = null
  if (stripped === '/' || stripped === '/agent') {
    body = renderLlmsTxt(locale)
  } else if (stripped === '/cv') {
    body = renderLlmsFullTxt(locale)
  } else if (stripped === '/projects') {
    body = renderRawPage('projects', locale)
  } else if (stripped === '/mentions-legales') {
    body = renderRawPage('legal', locale)
  } else if (stripped === '/blog') {
    body = renderRawPage('articles', locale)
  } else {
    body = renderLlmsTxt(locale)
  }

  setHeader(event, 'Content-Type', 'text/markdown; charset=utf-8')
  setHeader(event, 'Vary', 'Accept')
  return body
})
