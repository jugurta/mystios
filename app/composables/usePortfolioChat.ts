import { generateAssistantReply, type AssistantCard } from '~/utils/portfolioAssistant'

export interface ChatMessage {
  id: number
  role: 'user' | 'assistant'
  text: string
  cards?: AssistantCard[]
  followUps?: string[]
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
}

export function formatChatMessage(text: string): string {
  return escapeHtml(text)
    .replace(/\*\*(.+?)\*\*/g, '<strong class="font-semibold text-highlighted">$1</strong>')
    .replace(/\n/g, '<br>')
}

export function isInternalChatRoute(url?: string, external?: boolean): boolean {
  return Boolean(url && !external && !url.startsWith('mailto:'))
}

export function usePortfolioChat() {
  const { t, locale } = useI18n()

  const messages = ref<ChatMessage[]>([])
  const input = ref('')
  const isThinking = ref(false)
  const scrollContainer = ref<HTMLElement | null>(null)
  const copiedMessageId = ref<number | null>(null)
  const voiceSupported = ref(false)
  const isListening = ref(false)

  let nextId = 1
  let replyTimer: ReturnType<typeof setTimeout> | null = null
  let recognition: any = null

  const starterPrompts = computed(() => [
    t('ai.prompts.about'),
    t('ai.prompts.experience'),
    t('ai.prompts.stack'),
    t('ai.prompts.projects'),
    t('ai.prompts.certifications'),
    t('ai.prompts.summary'),
    t('ai.prompts.contact')
  ])

  const latestAssistantId = computed(() => {
    for (let i = messages.value.length - 1; i >= 0; i--) {
      if (messages.value[i]?.role === 'assistant') return messages.value[i]!.id
    }
    return -1
  })

  function scrollToBottom() {
    nextTick(() => {
      if (scrollContainer.value) {
        scrollContainer.value.scrollTop = scrollContainer.value.scrollHeight
      }
    })
  }

  function sendMessage(raw?: string) {
    const query = (raw ?? input.value).trim()
    if (!query || isThinking.value) return

    messages.value.push({
      id: nextId++,
      role: 'user',
      text: query
    })
    input.value = ''
    isThinking.value = true
    scrollToBottom()

    if (replyTimer) clearTimeout(replyTimer)
    replyTimer = setTimeout(() => {
      const activeLocale: 'en' | 'fr' = locale.value === 'fr' ? 'fr' : 'en'
      const reply = generateAssistantReply(query, activeLocale, (key) => t(key))
      messages.value.push({
        id: nextId++,
        role: 'assistant',
        text: reply.text,
        cards: reply.cards,
        followUps: reply.followUps
      })
      isThinking.value = false
      scrollToBottom()
    }, 180)
  }

  function clearChat() {
    if (replyTimer) clearTimeout(replyTimer)
    isThinking.value = false
    messages.value = []
  }

  async function copyReply(msg: ChatMessage) {
    try {
      await navigator.clipboard.writeText(msg.text.replace(/\*\*/g, ''))
      copiedMessageId.value = msg.id
      setTimeout(() => {
        if (copiedMessageId.value === msg.id) copiedMessageId.value = null
      }, 2000)
    } catch {
      // ignore clipboard errors
    }
  }

  function initVoiceSupport() {
    voiceSupported.value = typeof window !== 'undefined' && Boolean((window as any).SpeechRecognition || (window as any).webkitSpeechRecognition)
  }

  function toggleVoice() {
    if (!voiceSupported.value) return
    if (isListening.value) {
      recognition?.stop()
      isListening.value = false
      return
    }
    const SpeechRec = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition
    if (!SpeechRec) return
    recognition = new SpeechRec()
    recognition.lang = locale.value === 'fr' ? 'fr-FR' : 'en-US'
    recognition.interimResults = false
    recognition.maxAlternatives = 1
    recognition.onresult = (event: any) => {
      const transcript = event?.results?.[0]?.[0]?.transcript
      if (transcript) {
        input.value = transcript
        sendMessage(transcript)
      }
    }
    recognition.onerror = () => {
      isListening.value = false
    }
    recognition.onend = () => {
      isListening.value = false
    }
    isListening.value = true
    recognition.start()
  }

  function cleanupChat() {
    if (replyTimer) clearTimeout(replyTimer)
    recognition?.stop()
  }

  return {
    messages,
    input,
    isThinking,
    scrollContainer,
    copiedMessageId,
    voiceSupported,
    isListening,
    starterPrompts,
    latestAssistantId,
    formatMessage: formatChatMessage,
    isInternalRoute: isInternalChatRoute,
    scrollToBottom,
    sendMessage,
    clearChat,
    copyReply,
    initVoiceSupport,
    toggleVoice,
    cleanupChat
  }
}
