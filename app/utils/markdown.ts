import { marked } from 'marked'
import DOMPurify from 'isomorphic-dompurify'

export function renderMarkdown(md: string): string {
  if (!md) return ''
  const rawHtml = marked.parse(md, { async: false }) as string
  return DOMPurify.sanitize(rawHtml)
}

export function estimateReadingTime(md: string): number {
  const text = md.trim()
  if (!text) return 1
  const words = text.split(/\s+/).filter(Boolean).length
  return Math.max(1, Math.ceil(words / 200))
}
