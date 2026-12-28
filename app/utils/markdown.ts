import { marked } from 'marked'
import DOMPurify from 'isomorphic-dompurify'

export function renderMarkdown(md: string): string {
  if (!md) return ''
  const rawHtml = marked.parse(md, { async: false }) as string
  return DOMPurify.sanitize(rawHtml)
}
