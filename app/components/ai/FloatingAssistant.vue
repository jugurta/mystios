<script setup lang="ts">
import { generateAssistantReply, type AssistantCard } from '~/utils/portfolioAssistant'

interface ChatMessage {
  id: number
  role: 'user' | 'assistant'
  text: string
  cards?: AssistantCard[]
  followUps?: string[]
}

const { t, locale } = useI18n()
const localePath = useLocalePath()
const route = useRoute()
const { isOpen, isShy, isAsleep, close, toggle, hideAtEdge, goToSleep } = useFloatingAssistant()

const isVisible = computed(() => !isAsleep.value && !route.path.endsWith('/ai'))

// Chat state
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
    await navigator.clipboard.writeText(msg.text.replace(/\*\*/g, ''))
    copiedMessageId.value = msg.id
    setTimeout(() => {
      if (copiedMessageId.value === msg.id) copiedMessageId.value = null
    }, 2000)
  } catch {
    // ignore clipboard errors
  }
}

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

function onInternalCardClick() {
  close()
}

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

// Drag & position state
const rootEl = ref<HTMLElement | null>(null)
const dragX = ref(0)
const dragY = ref(0)
const isDragging = ref(false)
const isHovered = ref(false)
const showGreeting = ref(false)
const isUpperHalf = ref(false)
const isLeftHalf = ref(false)

let pointerId: number | null = null
let startPointerX = 0
let startPointerY = 0
let startDragX = 0
let startDragY = 0
let movedDuringDrag = false
let greetShowTimer: ReturnType<typeof setTimeout> | null = null
let greetHideTimer: ReturnType<typeof setTimeout> | null = null

function updatePlacement() {
  if (!import.meta.client) return
  const vw = window.innerWidth
  const vh = window.innerHeight
  const el = rootEl.value
  const size = el?.offsetWidth || 80
  const baseRight = 16
  const baseBottom = 16
  const centerX = vw - baseRight - size / 2 + dragX.value
  const centerY = vh - baseBottom - size / 2 + dragY.value
  isUpperHalf.value = centerY < vh * 0.45
  isLeftHalf.value = centerX < vw * 0.4
}

function clampOffset(x: number, y: number) {
  if (!import.meta.client) return { x, y }
  const vw = window.innerWidth
  const vh = window.innerHeight
  const el = rootEl.value
  const size = el?.offsetWidth || 80
  const margin = 16
  const minX = -(vw - size - margin * 2)
  const maxX = 0
  const minY = -(vh - size - margin * 2)
  const maxY = 0
  return {
    x: Math.min(maxX, Math.max(minX, x)),
    y: Math.min(maxY, Math.max(minY, y))
  }
}

function onPointerDown(e: PointerEvent) {
  if (e.button !== 0 && e.pointerType === 'mouse') return
  pointerId = e.pointerId
  startPointerX = e.clientX
  startPointerY = e.clientY
  startDragX = dragX.value
  startDragY = dragY.value
  movedDuringDrag = false
  ;(e.currentTarget as HTMLElement | null)?.setPointerCapture?.(e.pointerId)
}

function onPointerMove(e: PointerEvent) {
  if (pointerId !== e.pointerId) return
  const dx = e.clientX - startPointerX
  const dy = e.clientY - startPointerY
  if (!movedDuringDrag && Math.hypot(dx, dy) > 5) {
    movedDuringDrag = true
    isDragging.value = true
    showGreeting.value = false
    if (isShy.value) isShy.value = false
  }
  if (movedDuringDrag) {
    const clamped = clampOffset(startDragX + dx, startDragY + dy)
    dragX.value = clamped.x
    dragY.value = clamped.y
    updatePlacement()
  }
}

function onPointerUp(e: PointerEvent) {
  if (pointerId !== e.pointerId) return
  ;(e.currentTarget as HTMLElement | null)?.releasePointerCapture?.(e.pointerId)
  pointerId = null
  const wasDrag = movedDuringDrag
  isDragging.value = false
  movedDuringDrag = false
  if (!wasDrag) {
    showGreeting.value = false
    toggle()
  }
}

function onPointerCancel() {
  pointerId = null
  isDragging.value = false
  movedDuringDrag = false
}

function onHideAtEdge() {
  dragX.value = 0
  dragY.value = 0
  isUpperHalf.value = false
  isLeftHalf.value = false
  showGreeting.value = false
  hideAtEdge()
}

function onGoToSleep() {
  showGreeting.value = false
  goToSleep()
}

function onOpenFullPage() {
  close()
}

function onKeyDown(e: KeyboardEvent) {
  if (e.key === 'Escape' && isOpen.value) {
    close()
  }
}

const containerStyle = computed(() => {
  if (isShy.value) {
    return { transform: 'translate(55%, 0)' }
  }
  return { transform: `translate(${dragX.value}px, ${dragY.value}px)` }
})

const showTip = computed(() => {
  return !isOpen.value && !isDragging.value && !isShy.value && (showGreeting.value || isHovered.value)
})

watch(isOpen, (val) => {
  if (val) {
    showGreeting.value = false
    updatePlacement()
    scrollToBottom()
  }
})

watch(isShy, (val) => {
  if (val) {
    dragX.value = 0
    dragY.value = 0
  }
})

onMounted(() => {
  voiceSupported.value = typeof window !== 'undefined' && Boolean((window as any).SpeechRecognition || (window as any).webkitSpeechRecognition)
  window.addEventListener('keydown', onKeyDown)
  window.addEventListener('resize', updatePlacement, { passive: true })
  greetShowTimer = setTimeout(() => {
    if (!isOpen.value && !isShy.value && !isAsleep.value && isVisible.value) {
      showGreeting.value = true
      greetHideTimer = setTimeout(() => {
        showGreeting.value = false
      }, 6000)
    }
  }, 1200)
})

onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKeyDown)
  window.removeEventListener('resize', updatePlacement)
  if (replyTimer) clearTimeout(replyTimer)
  if (greetShowTimer) clearTimeout(greetShowTimer)
  if (greetHideTimer) clearTimeout(greetHideTimer)
})
</script>

<template>
  <div
    v-if="isVisible"
    ref="rootEl"
    class="floating-guide"
    :class="{ dragging: isDragging, shy: isShy, peek: isShy && isHovered }"
    :style="containerStyle"
    @mouseenter="isHovered = true"
    @mouseleave="isHovered = false"
  >
    <!-- Greeting Tooltip -->
    <Transition name="guide-pop">
      <div
        v-if="showTip"
        role="status"
        :class="[
          'guide-tip',
          isUpperHalf ? 'under' : 'over',
          isLeftHalf ? 'align-left' : 'align-right'
        ]"
        class="rounded-2xl border border-default bg-default/95 backdrop-blur-xl shadow-lg px-3.5 py-2 text-xs font-medium text-highlighted cursor-pointer"
        @click="toggle"
      >
        <div class="flex items-center gap-2">
          <span>{{ t('ai.floating.greeting') }}</span>
          <button
            type="button"
            class="text-muted hover:text-highlighted transition-colors -mr-1 p-0.5 cursor-pointer"
            :aria-label="t('ai.floating.close')"
            @click.stop="showGreeting = false; isHovered = false"
          >
            <UIcon name="i-lucide-x" class="w-3 h-3" />
          </button>
        </div>
      </div>
    </Transition>

    <!-- Floating Chat Panel -->
    <Transition name="guide-pop">
      <div
        v-if="isOpen"
        role="dialog"
        :aria-label="t('ai.title')"
        :class="[
          'guide-panel',
          isUpperHalf ? 'under' : 'over',
          isLeftHalf ? 'align-left' : 'align-right'
        ]"
        class="w-[min(24rem,calc(100vw-2rem))] max-h-[min(34rem,70vh)] flex flex-col rounded-2xl border border-default bg-default/95 backdrop-blur-xl shadow-2xl overflow-hidden overscroll-contain"
      >
        <!-- Panel Header -->
        <div class="flex items-center justify-between gap-2 px-3.5 py-2.5 border-b border-default/80 bg-muted/30 shrink-0">
          <div class="flex items-center gap-2.5 min-w-0">
            <img
              src="/images/avatar.png"
              alt="Jugurtha AIT OUFELLA"
              class="h-8 w-8 rounded-xl border border-default bg-default object-contain p-0.5 shrink-0"
            />
            <div class="min-w-0">
              <h2 class="text-xs font-bold text-highlighted truncate">
                {{ t('ai.title') }}
              </h2>
              <p class="text-[10px] font-mono text-muted truncate">
                {{ t('ai.badge') }}
              </p>
            </div>
          </div>

          <div class="flex items-center gap-0.5 shrink-0">
            <UButton
              v-if="messages.length > 0"
              color="neutral"
              variant="ghost"
              size="xs"
              icon="i-lucide-trash-2"
              :title="t('ai.clear')"
              :aria-label="t('ai.clear')"
              class="cursor-pointer"
              @click="clearChat"
            />
            <UButton
              color="neutral"
              variant="ghost"
              size="xs"
              icon="i-lucide-maximize-2"
              :to="localePath('/ai')"
              :title="t('ai.floating.expand_full')"
              :aria-label="t('ai.floating.expand_full')"
              class="cursor-pointer"
              @click="onOpenFullPage"
            />
            <UButton
              color="neutral"
              variant="ghost"
              size="xs"
              icon="i-lucide-panel-right-close"
              :title="t('ai.floating.hide_edge')"
              :aria-label="t('ai.floating.hide_edge')"
              class="cursor-pointer"
              @click="onHideAtEdge"
            />
            <UButton
              color="neutral"
              variant="ghost"
              size="xs"
              icon="i-lucide-moon"
              :title="t('ai.floating.sleep')"
              :aria-label="t('ai.floating.sleep')"
              class="cursor-pointer"
              @click="onGoToSleep"
            />
            <UButton
              color="neutral"
              variant="ghost"
              size="xs"
              icon="i-lucide-x"
              :title="t('ai.floating.close')"
              :aria-label="t('ai.floating.close')"
              class="cursor-pointer"
              @click="close"
            />
          </div>
        </div>

        <!-- Panel Body -->
        <div ref="scrollContainer" class="flex-1 overflow-y-auto px-3.5 py-3 space-y-3 min-h-[14rem]">
          <!-- Welcome State -->
          <div v-if="messages.length === 0" class="space-y-3 py-1">
            <div class="text-center space-y-1">
              <p class="text-sm font-bold text-highlighted">
                {{ t('ai.welcome_title') }}
              </p>
              <p class="text-xs text-muted leading-relaxed">
                {{ t('ai.welcome_subtitle') }}
              </p>
            </div>

            <div class="grid grid-cols-1 gap-1.5">
              <button
                v-for="prompt in starterPrompts"
                :key="prompt"
                type="button"
                class="group text-left rounded-xl border border-default bg-default/80 px-3 py-2 text-xs font-medium text-highlighted hover:border-primary/60 hover:bg-primary/5 transition-all cursor-pointer flex items-center justify-between gap-2"
                @click="sendMessage(prompt)"
              >
                <span class="truncate">{{ prompt }}</span>
                <UIcon name="i-lucide-arrow-right" class="w-3 h-3 text-muted group-hover:text-primary shrink-0 transition-transform group-hover:translate-x-0.5" />
              </button>
            </div>
          </div>

          <!-- Messages Feed -->
          <template v-else>
            <div
              v-for="msg in messages"
              :key="msg.id"
              :class="[
                'flex gap-2',
                msg.role === 'user' ? 'justify-end' : 'justify-start'
              ]"
            >
              <div
                v-if="msg.role === 'assistant'"
                class="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-primary/15 text-primary border border-primary/25 mt-0.5"
              >
                <UIcon name="i-lucide-bot" class="w-3.5 h-3.5" />
              </div>

              <div
                :class="[
                  'max-w-[85%] space-y-2',
                  msg.role === 'user' ? 'items-end' : 'items-start'
                ]"
              >
                <!-- Bubble -->
                <div
                  :class="[
                    'rounded-2xl px-3 py-2 text-xs leading-relaxed shadow-xs',
                    msg.role === 'user'
                      ? 'bg-primary text-white rounded-tr-sm'
                      : 'bg-muted/50 border border-default text-default rounded-tl-sm'
                  ]"
                >
                  <p v-if="msg.role === 'user'" class="whitespace-pre-wrap">
                    {{ msg.text }}
                  </p>
                  <div v-else class="space-y-1.5">
                    <!-- eslint-disable-next-line vue/no-v-html -->
                    <div v-html="formatMessage(msg.text)" />
                    <div class="flex justify-end">
                      <button
                        type="button"
                        class="inline-flex items-center gap-1 text-[10px] font-mono text-muted hover:text-primary transition-colors cursor-pointer"
                        @click="copyReply(msg)"
                      >
                        <UIcon :name="copiedMessageId === msg.id ? 'i-lucide-check' : 'i-lucide-copy'" class="w-2.5 h-2.5" />
                        <span>{{ copiedMessageId === msg.id ? t('ai.copied') : t('ai.copy_reply') }}</span>
                      </button>
                    </div>
                  </div>
                </div>

                <!-- Compact Single-Column Cards -->
                <div
                  v-if="msg.cards && msg.cards.length > 0"
                  class="grid grid-cols-1 gap-2 w-full"
                >
                  <div
                    v-for="(card, idx) in msg.cards"
                    :key="`${msg.id}-card-${idx}`"
                    class="rounded-xl border border-default bg-default p-2.5 space-y-1.5 shadow-xs hover:border-primary/40 transition-colors"
                  >
                    <div class="flex items-start justify-between gap-2">
                      <div class="min-w-0">
                        <h3 class="text-xs font-bold text-highlighted leading-snug">
                          {{ card.title }}
                        </h3>
                        <p v-if="card.subtitle" class="text-[10px] font-mono text-muted mt-0.5">
                          {{ card.subtitle }}
                        </p>
                      </div>
                      <NuxtLink
                        v-if="isInternalRoute(card.url, card.external)"
                        :to="localePath(card.url!)"
                        class="shrink-0 text-primary hover:opacity-80 p-0.5"
                        :aria-label="card.title"
                        @click="onInternalCardClick"
                      >
                        <UIcon name="i-lucide-arrow-right" class="w-3 h-3" />
                      </NuxtLink>
                      <a
                        v-else-if="card.url"
                        :href="card.url"
                        :target="card.external ? '_blank' : undefined"
                        :rel="card.external ? 'noopener noreferrer' : undefined"
                        class="shrink-0 text-primary hover:opacity-80 p-0.5"
                        :aria-label="card.title"
                      >
                        <UIcon :name="card.external ? 'i-lucide-external-link' : 'i-lucide-mail'" class="w-3 h-3" />
                      </a>
                    </div>

                    <p v-if="card.description" class="text-[11px] text-muted leading-relaxed line-clamp-2">
                      {{ card.description }}
                    </p>

                    <div v-if="card.badges && card.badges.length > 0" class="flex flex-wrap gap-1 pt-0.5">
                      <UBadge
                        v-for="badge in card.badges"
                        :key="badge"
                        color="neutral"
                        variant="subtle"
                        size="xs"
                        class="font-mono text-[9px]"
                      >
                        {{ badge }}
                      </UBadge>
                    </div>
                  </div>
                </div>

                <!-- Follow-up Chips -->
                <div
                  v-if="msg.role === 'assistant' && msg.id === latestAssistantId && msg.followUps && msg.followUps.length > 0 && !isThinking"
                  class="flex flex-wrap gap-1 pt-0.5"
                >
                  <button
                    v-for="followUp in msg.followUps"
                    :key="followUp"
                    type="button"
                    class="rounded-full border border-primary/25 bg-primary/5 px-2 py-0.5 text-[10px] font-medium text-primary hover:bg-primary/15 hover:border-primary/50 transition-colors cursor-pointer"
                    @click="sendMessage(followUp)"
                  >
                    {{ followUp }}
                  </button>
                </div>
              </div>
            </div>

            <!-- Thinking Indicator -->
            <div v-if="isThinking" class="flex items-center gap-2">
              <div class="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-primary/15 text-primary border border-primary/25">
                <UIcon name="i-lucide-bot" class="w-3.5 h-3.5 animate-pulse" />
              </div>
              <div class="rounded-2xl rounded-tl-sm border border-default bg-muted/50 px-3 py-1.5 text-[11px] font-mono text-muted">
                {{ t('ai.thinking') }}
              </div>
            </div>
          </template>
        </div>

        <!-- Panel Footer / Composer -->
        <div class="px-3 py-2.5 border-t border-default/80 bg-default/90 shrink-0 space-y-1.5">
          <form class="flex items-center gap-1.5" @submit.prevent="sendMessage()">
            <UInput
              v-model="input"
              :placeholder="t('ai.placeholder')"
              size="sm"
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
              size="sm"
              :icon="isListening ? 'i-lucide-mic-off' : 'i-lucide-mic'"
              :aria-label="isListening ? t('ai.voice_stop') : t('ai.voice_start')"
              class="cursor-pointer shrink-0"
              @click="toggleVoice"
            />
            <UButton
              type="submit"
              color="primary"
              size="sm"
              icon="i-lucide-send"
              :disabled="!input.trim() || isThinking"
              :aria-label="t('ai.send')"
              class="cursor-pointer shrink-0"
            />
          </form>
          <p class="text-[10px] text-muted text-center flex items-center justify-center gap-1 leading-tight">
            <UIcon name="i-lucide-shield-check" class="w-2.5 h-2.5 text-primary shrink-0" />
            <span class="truncate">{{ t('ai.local_notice') }}</span>
          </p>
        </div>
      </div>
    </Transition>

    <!-- Draggable Floating Avatar Button -->
    <button
      type="button"
      class="guide-face"
      :aria-label="t('ai.floating.open_aria')"
      :aria-expanded="isOpen"
      @pointerdown="onPointerDown"
      @pointermove="onPointerMove"
      @pointerup="onPointerUp"
      @pointercancel="onPointerCancel"
    >
      <div class="relative w-16 h-16 sm:w-20 sm:h-20 rounded-3xl border border-default bg-default/90 backdrop-blur-md shadow-xl p-1.5 transition-shadow hover:shadow-2xl">
        <img
          src="/images/avatar.png"
          alt="AI Assistant"
          class="w-full h-full object-contain rounded-2xl pointer-events-none select-none"
          draggable="false"
        />
        <span class="absolute -bottom-1 -right-1 flex h-6 w-6 items-center justify-center rounded-full bg-primary text-white shadow-md ring-2 ring-default">
          <UIcon :name="isOpen ? 'i-lucide-x' : 'i-lucide-sparkles'" class="w-3.5 h-3.5" />
        </span>
      </div>
    </button>
  </div>
</template>

<style scoped>
.floating-guide {
  position: fixed;
  right: max(1rem, env(safe-area-inset-right));
  bottom: max(1rem, env(safe-area-inset-bottom));
  z-index: 45;
  transition: transform 0.8s cubic-bezier(0.45, 0.05, 0.2, 1);
}

.floating-guide.dragging {
  transition: none;
}

.guide-face {
  touch-action: none;
  user-select: none;
  -webkit-user-select: none;
  cursor: grab;
  transform-origin: 50% 90%;
  border-radius: 1.5rem;
  display: block;
  position: relative;
  transition: transform 0.5s cubic-bezier(0.2, 1.6, 0.4, 1);
}

.guide-face:focus-visible {
  outline: 3px solid var(--ui-primary);
  outline-offset: 4px;
}

.floating-guide.dragging .guide-face {
  cursor: grabbing;
  transform: scale(1.12) rotate(-5deg);
}

.floating-guide.shy .guide-face {
  transform: rotate(-22deg);
}

.floating-guide.shy.peek .guide-face {
  transform: rotate(-7deg);
}

.floating-guide:not(.shy):not(.dragging) .guide-face:hover {
  transform: scale(1.06);
}

.guide-panel,
.guide-tip {
  position: absolute;
}

.guide-panel.align-right,
.guide-tip.align-right {
  right: 0;
}

.guide-panel.align-left,
.guide-tip.align-left {
  left: 0;
}

.guide-panel.over,
.guide-tip.over {
  bottom: calc(100% + 0.75rem);
}

.guide-panel.under,
.guide-tip.under {
  top: calc(100% + 0.75rem);
}

.guide-tip {
  width: max-content;
  max-width: min(16rem, calc(100vw - 2rem));
}

.guide-pop-enter-active,
.guide-pop-leave-active {
  transform-origin: 100% 100%;
  transition: opacity 0.2s ease, transform 0.35s cubic-bezier(0.2, 1.4, 0.4, 1);
}

.guide-pop-enter-active.align-left,
.guide-pop-leave-active.align-left {
  transform-origin: 0% 100%;
}

.guide-pop-enter-active.under.align-right,
.guide-pop-leave-active.under.align-right {
  transform-origin: 100% 0%;
}

.guide-pop-enter-active.under.align-left,
.guide-pop-leave-active.under.align-left {
  transform-origin: 0% 0%;
}

.guide-pop-enter-from,
.guide-pop-leave-to {
  opacity: 0;
  transform: scale(0.8) translateY(0.75rem);
}

@media (prefers-reduced-motion: no-preference) {
  .floating-guide:not(.dragging):not(.shy) .guide-face > div {
    animation: guide-bob 2.4s ease-in-out infinite alternate;
  }

  @keyframes guide-bob {
    to {
      transform: translateY(-5px);
    }
  }
}

@media (prefers-reduced-motion: reduce) {
  .floating-guide,
  .guide-face,
  .guide-pop-enter-active,
  .guide-pop-leave-active {
    transition: none;
  }
}
</style>
