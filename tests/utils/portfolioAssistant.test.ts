import { describe, it, expect } from 'vitest'
import { generateAssistantReply } from '~/utils/portfolioAssistant'

const t = (key: string) => key

describe('portfolioAssistant', () => {
  it('responds to English and French greetings', () => {
    const en = generateAssistantReply('Hello!', 'en', t)
    const fr = generateAssistantReply('Bonjour !', 'fr', t)

    expect(en.text).toContain('Jugurtha AIT OUFELLA')
    expect(fr.text).toContain('Bonjour')
    expect(en.followUps.length).toBeGreaterThanOrEqual(2)
    expect(fr.followUps.length).toBeGreaterThanOrEqual(2)
  })

  it('returns Kiabi details for company lookup', () => {
    const reply = generateAssistantReply('Tell me about Kiabi', 'en', t)
    expect(reply.text).toContain('KIABI')
    expect(reply.cards?.length).toBe(1)
    expect(reply.cards?.[0]?.title).toContain('KIABI')
  })

  it('matches technologies across experiences, projects, and certifications', () => {
    const javaReply = generateAssistantReply('Does he know Java?', 'en', t)
    expect(javaReply.text).toContain('Java')
    expect(javaReply.cards && javaReply.cards.length).toBeGreaterThan(0)

    const tfReply = generateAssistantReply('Terraform experience?', 'en', t)
    expect(tfReply.text).toContain('Terraform')
    expect(tfReply.cards?.some(c => c.badges?.includes('certification'))).toBe(true)
  })

  it('returns projects and certifications overviews', () => {
    const projects = generateAssistantReply('Show me his key projects', 'en', t)
    expect(projects.cards?.length).toBeGreaterThanOrEqual(4)

    const certs = generateAssistantReply('Quelles certifications ?', 'fr', t)
    expect(certs.text).toContain('certifications')
    expect(certs.cards?.length).toBeGreaterThanOrEqual(5)
  })

  it('returns contact cards with email and social links', () => {
    const contact = generateAssistantReply('How can I hire him?', 'en', t)
    expect(contact.text).toContain('MYSTIOS')
    expect(contact.cards?.some(c => c.url?.startsWith('mailto:'))).toBe(true)
    expect(contact.cards?.some(c => c.title === 'LinkedIn')).toBe(true)
  })

  it('provides a helpful bilingual fallback for unknown queries', () => {
    const en = generateAssistantReply('qwertyxyz123', 'en', t)
    const fr = generateAssistantReply('qwertyxyz123', 'fr', t)

    expect(en.text).toContain('qwertyxyz123')
    expect(fr.text).toContain('qwertyxyz123')
    expect(en.followUps.length).toBeGreaterThan(0)
    expect(fr.followUps.length).toBeGreaterThan(0)
  })
})
