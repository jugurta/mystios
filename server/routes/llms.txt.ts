import { parseAgentLocale, renderLlmsTxt } from '../utils/agentMarkdown'

export default defineEventHandler((event) => {
  const query = getQuery(event)
  const locale = parseAgentLocale(query.lang)
  setHeader(event, 'Content-Type', 'text/markdown; charset=utf-8')
  setHeader(event, 'Vary', 'Accept')
  return renderLlmsTxt(locale)
})
