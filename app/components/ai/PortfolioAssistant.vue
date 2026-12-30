<script setup lang="ts">
import { generateAssistantReply, type AssistantCard } from '~/utils/portfolioAssistant'

interface ChatMessage {
  id: number
  role: 'user' | 'assistant'
  text: string
  cards?: AssistantCard[]
  followUps?: string[]
}

const emit = defineEmits<{
  (e: 'switch-to-classic'): void
}>()

const { t, locale } = useI18n()
const localePath = useLocalePath()

const messages = ref<ChatMessage[]>([])
const input = ref('')
const isThinking = ref(false)
const scrollContainer = ref<HTMLElement | null>(null)
let nextId = 1
let replyTimer: ReturnType<typeof setTimeout> | null = null

const starterPrompts = computed(() => [
  t('ai.prompts.about'),
  t('ai.prompts.experience'),
  t('ai.prompts.stack'),
  t('ai.prompts.projects'),
  t('ai.prompts.certifications'),
  t('ai.prompts.summary'),
  t('ai.prompts.contact')
])

const copiedMessageId = ref<number | null>(null)
async function copyReply(msg: ChatMessage) {
  try {
    const plain = msg.text.replace(/\*\*/g, '')
    await navigator.clipboard.writeText(plain)
    copiedMessageId.value = msg.id
    setTimeout(() => {
      if (copiedMessageId.value === msg.id) copiedMessageId.value = null
    }, 2000)
  } catch {
    // ignore clipboard failures
  }
}

// Browser-native Voice Input (Web Speech API)
const voiceSupported = ref(false)
const isListening = ref(false)
let recognition: any = null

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

function isInternalRoute(url?: string, external?: boolean): boolean {
  return Boolean(url && !external && !url.startsWith('mailto:'))
}

onMounted(() => {
  voiceSupported.value = typeof window !== 'undefined' && Boolean((window as any).SpeechRecognition || (window as any).webkitSpeechRecognition)
})

const latestAssistantId = computed(() => {
  for (let i = messages.value.length - 1; i >= 0; i--) {
    if (messages.value[i]?.role === 'assistant') return messages.value[i]!.id
  }
  return -1
})

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
}

function formatMessage(text: string): string {
  return escapeHtml(text)
    .replace(/\*\*(.+?)\*\*/g, '<strong class="font-semibold text-highlighted">$1</strong>')
    .replace(/\n/g, '<br>')
}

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

onBeforeUnmount(() => {
  if (replyTimer) clearTimeout(replyTimer)
  recognition?.stop()
})
</script>

<template>
  <section class="relative min-h-[calc(100vh-4rem)] flex flex-col bg-default">
    <!-- Subtle background grid -->
    <div class="bg-dot-grid absolute inset-0 text-muted/30 pointer-events-none [mask-image:radial-gradient(ellipse_75%_65%_at_50%_20%,#000_50%,transparent_100%)]" />

    <!-- Top Mode Bar -->
    <div class="relative border-b border-default/80 bg-default/80 backdrop-blur-md">
      <UContainer class="py-3.5 flex flex-wrap items-center justify-between gap-3">
        <div class="flex items-center gap-3 min-w-0">
          <div class="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary/15 text-primary border border-primary/25">
            <UIcon name="i-lucide-sparkles" class="w-4.5 h-4.5" />
          </div>
          <div class="min-w-0">
            <div class="flex items-center gap-2">
              <h1 class="text-sm sm:text-base font-bold text-highlighted truncate">
                {{ t('ai.title') }}
              </h1>
              <UBadge color="primary" variant="subtle" size="xs" class="font-mono hidden sm:inline-flex">
                {{ t('ai.badge') }}
              </UBadge>
            </div>
            <p class="text-[11px] sm:text-xs text-muted truncate">
              {{ t('ai.subtitle') }}
            </p>
          </div>
        </div>

        <div class="flex items-center gap-2 shrink-0">
          <UButton
            v-if="messages.length > 0"
            color="neutral"
            variant="ghost"
            size="xs"
            icon="i-lucide-trash-2"
            class="cursor-pointer"
            @click="clearChat"
          >
            {{ t('ai.clear') }}
          </UButton>
          <UButton
            color="neutral"
            variant="outline"
            size="xs"
            icon="i-lucide-gamepad-2"
            :to="localePath('/game')"
          >
            {{ t('ai.mode_game') }}
          </UButton>
          <UButton
            color="neutral"
            variant="outline"
            size="xs"
            icon="i-lucide-layout-list"
            class="cursor-pointer"
            @click="emit('switch-to-classic')"
          >
            {{ t('ai.mode_classic') }}
          </UButton>
        </div>
      </UContainer>
    </div>

    <!-- Conversation Area -->
    <div ref="scrollContainer" class="relative flex-1 overflow-y-auto py-6 sm:py-8">
      <UContainer class="max-w-4xl">
        <!-- Empty / Welcome State -->
        <div v-if="messages.length === 0" class="py-6 sm:py-10 flex flex-col items-center text-center space-y-6">
          <div class="relative">
            <img
              src="/images/avatar.png"
              alt="Jugurtha AIT OUFELLA"
              class="h-20 w-20 rounded-2xl border border-default bg-muted/40 object-contain p-1.5 shadow-sm"
            />
            <span class="absolute -bottom-1 -right-1 flex h-7 w-7 items-center justify-center rounded-full bg-primary text-white shadow-sm ring-2 ring-default">
              <UIcon name="i-lucide-sparkles" class="w-3.5 h-3.5" />
            </span>
          </div>

          <div class="space-y-2 max-w-xl">
            <h2 class="text-2xl sm:text-3xl font-extrabold tracking-tight text-highlighted">
              {{ t('ai.welcome_title') }}
            </h2>
            <p class="text-sm sm:text-base text-muted leading-relaxed">
              {{ t('ai.welcome_subtitle') }}
            </p>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 w-full max-w-3xl pt-2">
            <button
              v-for="prompt in starterPrompts"
              :key="prompt"
              type="button"
              class="group text-left rounded-xl border border-default bg-default/80 backdrop-blur-sm p-3.5 text-xs sm:text-sm font-medium text-highlighted hover:border-primary/60 hover:bg-primary/5 transition-all duration-200 cursor-pointer flex items-start justify-between gap-2"
              @click="sendMessage(prompt)"
            >
              <span>{{ prompt }}</span>
              <UIcon name="i-lucide-arrow-right" class="w-3.5 h-3.5 text-muted group-hover:text-primary shrink-0 mt-0.5 transition-transform group-hover:translate-x-0.5" />
            </button>
          </div>
        </div>

        <!-- Messages Feed -->
        <div v-else class="space-y-5">
          <div
            v-for="msg in messages"
            :key="msg.id"
            :class="[
              'flex gap-3',
              msg.role === 'user' ? 'justify-end' : 'justify-start'
            ]"
          >
            <div
              v-if="msg.role === 'assistant'"
              class="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-primary/15 text-primary border border-primary/25 mt-0.5"
            >
              <UIcon name="i-lucide-bot" class="w-4 h-4" />
            </div>

            <div
              :class="[
                'max-w-[88%] sm:max-w-[80%] space-y-3',
                msg.role === 'user' ? 'items-end' : 'items-start'
              ]"
            >
              <!-- Bubble -->
              <div
                :class="[
                  'rounded-2xl px-4 py-3 text-sm leading-relaxed shadow-xs',
                  msg.role === 'user'
                    ? 'bg-primary text-white rounded-tr-sm'
                    : 'bg-muted/50 border border-default text-default rounded-tl-sm'
                ]"
              >
                <p v-if="msg.role === 'user'" class="whitespace-pre-wrap">
                  {{ msg.text }}
                </p>
                <div v-else class="space-y-2">
                  <!-- eslint-disable-next-line vue/no-v-html -->
                  <div v-html="formatMessage(msg.text)" />
                  <div class="flex justify-end pt-1">
                    <button
                      type="button"
                      class="inline-flex items-center gap-1 text-[11px] font-mono text-muted hover:text-primary transition-colors cursor-pointer"
                      @click="copyReply(msg)"
                    >
                      <UIcon :name="copiedMessageId === msg.id ? 'i-lucide-check' : 'i-lucide-copy'" class="w-3 h-3" />
                      <span>{{ copiedMessageId === msg.id ? t('ai.copied') : t('ai.copy_reply') }}</span>
                    </button>
                  </div>
                </div>
              </div>

              <!-- Structured Cards -->
              <div
                v-if="msg.cards && msg.cards.length > 0"
                class="grid grid-cols-1 sm:grid-cols-2 gap-2.5 w-full"
              >
                <div
                  v-for="(card, idx) in msg.cards"
                  :key="`${msg.id}-card-${idx}`"
                  class="rounded-xl border border-default bg-default p-3.5 space-y-2 shadow-xs hover:border-primary/40 transition-colors"
                >
                  <div class="flex items-start justify-between gap-2">
                    <div class="min-w-0">
                      <h3 class="text-xs sm:text-sm font-bold text-highlighted leading-snug">
                        {{ card.title }}
                      </h3>
                      <p v-if="card.subtitle" class="text-[11px] font-mono text-muted mt-0.5">
                        {{ card.subtitle }}
                      </p>
                    </div>
                    <NuxtLink
                      v-if="isInternalRoute(card.url, card.external)"
                      :to="localePath(card.url!)"
                      class="shrink-0 text-primary hover:opacity-80 p-1"
                      :aria-label="card.title"
                    >
                      <UIcon name="i-lucide-arrow-right" class="w-3.5 h-3.5" />
                    </NuxtLink>
                    <a
                      v-else-if="card.url"
                      :href="card.url"
                      :target="card.external ? '_blank' : undefined"
                      :rel="card.external ? 'noopener noreferrer' : undefined"
                      class="shrink-0 text-primary hover:opacity-80 p-1"
                      :aria-label="card.title"
                    >
                      <UIcon :name="card.external ? 'i-lucide-external-link' : 'i-lucide-mail'" class="w-3.5 h-3.5" />
                    </a>
                  </div>

                  <p v-if="card.description" class="text-xs text-muted leading-relaxed line-clamp-3">
                    {{ card.description }}
                  </p>

                  <div v-if="card.badges && card.badges.length > 0" class="flex flex-wrap gap-1 pt-0.5">
                    <UBadge
                      v-for="badge in card.badges"
                      :key="badge"
                      color="neutral"
                      variant="subtle"
                      size="xs"
                      class="font-mono text-[10px]"
                    >
                      {{ badge }}
                    </UBadge>
                  </div>
                </div>
              </div>

              <!-- Follow-up Chips on Latest Assistant Message -->
              <div
                v-if="msg.role === 'assistant' && msg.id === latestAssistantId && msg.followUps && msg.followUps.length > 0 && !isThinking"
                class="flex flex-wrap items-center gap-1.5 pt-1"
              >
                <span class="text-[11px] font-mono text-muted mr-1">
                  {{ t('ai.follow_up_label') }}:
                </span>
                <button
                  v-for="followUp in msg.followUps"
                  :key="followUp"
                  type="button"
                  class="rounded-full border border-primary/25 bg-primary/5 px-2.5 py-1 text-[11px] font-medium text-primary hover:bg-primary/15 hover:border-primary/50 transition-colors cursor-pointer"
                  @click="sendMessage(followUp)"
                >
                  {{ followUp }}
                </button>
              </div>
            </div>
          </div>

          <!-- Thinking indicator -->
          <div v-if="isThinking" class="flex items-center gap-3">
            <div class="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-primary/15 text-primary border border-primary/25">
              <UIcon name="i-lucide-bot" class="w-4 h-4 animate-pulse" />
            </div>
            <div class="rounded-2xl rounded-tl-sm border border-default bg-muted/50 px-4 py-2.5 text-xs font-mono text-muted">
              {{ t('ai.thinking') }}
            </div>
          </div>
        </div>
      </UContainer>
    </div>

    <!-- Bottom Composer -->
    <div class="relative sticky bottom-0 border-t border-default/80 bg-default/90 backdrop-blur-xl py-3.5">
      <UContainer class="max-w-4xl space-y-2">
        <form class="flex items-center gap-2" @submit.prevent="sendMessage()">
          <UInput
            v-model="input"
            :placeholder="t('ai.placeholder')"
            size="lg"
            icon="i-lucide-sparkles"
            class="flex-1"
            :disabled="isThinking"
            autocomplete="off"
          />
          <UButton
            v-if="voiceSupported"
            type="button"
            :color="isListening ? 'error' : 'neutral'"
            :variant="isListening ? 'solid' : 'outline'"
            size="lg"
            :icon="isListening ? 'i-lucide-mic-off' : 'i-lucide-mic'"
            :aria-label="isListening ? t('ai.voice_stop') : t('ai.voice_start')"
            class="cursor-pointer shrink-0"
            @click="toggleVoice"
          />
          <UButton
            type="submit"
            color="primary"
            size="lg"
            icon="i-lucide-send"
            :disabled="!input.trim() || isThinking"
            class="cursor-pointer shrink-0"
          >
            <span class="hidden sm:inline">{{ t('ai.send') }}</span>
          </UButton>
        </form>
        <p class="text-[11px] text-muted text-center flex items-center justify-center gap-1.5">
          <UIcon name="i-lucide-shield-check" class="w-3 h-3 text-primary shrink-0" />
          <span>{{ t('ai.local_notice') }}</span>
        </p>
      </UContainer>
    </div>
  </section>
</template>
