import { marked } from 'marked'

export function renderMarkdown(content?: string | null): string {
  return marked.parse(content || '') as string
}
