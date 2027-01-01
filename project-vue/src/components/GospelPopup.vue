<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import GospelParagraph from './GospelParagraph.vue'
import GospelQuestionIcon from './icons/GospelQuestionIcon.vue'

type GospelStep = 'invitation' | 'message' | 'prayer' | 'completion'

const props = defineProps<{ open: boolean }>()
const emit = defineEmits<{ 'update:open': [open: boolean] }>()
const { t, tm } = useI18n()

const step = ref<GospelStep>('invitation')
const bubbleVisible = ref(false)
const paragraphs = computed(() => tm('gospelContent.paragraphs') as readonly string[])
const prayerParagraphs = computed(() => tm('gospelContent.prayer.paragraphs') as readonly string[])
const title = computed(() => {
  switch (step.value) {
    case 'invitation':
      return t('gospelCTA.invitation.title')
    case 'message':
      return t('gospelContent.title')
    case 'prayer':
      return t('gospelContent.prayer.title')
    case 'completion':
      return t('gospelCTA.completion.title')
    default:
      return t('gospelCTA.invitation.title')
  }
})

const triggerRef = ref<HTMLButtonElement | null>(null)
const closeButtonRef = ref<HTMLButtonElement | null>(null)
const headingRef = ref<HTMLHeadingElement | null>(null)
const dialogRef = ref<HTMLElement | null>(null)
let bubbleTimeout: number | undefined
let previousBodyOverflow = ''

function openDialog() {
  bubbleVisible.value = false
  if (bubbleTimeout !== undefined) window.clearTimeout(bubbleTimeout)
  step.value = 'invitation'
  emit('update:open', true)
}

function closeDialog() {
  emit('update:open', false)
}

async function moveTo(nextStep: GospelStep) {
  step.value = nextStep
  await nextTick()
  headingRef.value?.focus()
}

function handleDialogKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape') {
    event.preventDefault()
    closeDialog()
    return
  }

  if (event.key !== 'Tab' || !dialogRef.value) return

  const focusable = Array.from(
    dialogRef.value.querySelectorAll<HTMLElement>(
      'button:not([disabled]), a[href], input:not([disabled]), [tabindex]:not([tabindex="-1"])',
    ),
  )
  const first = focusable[0]
  const last = focusable[focusable.length - 1]
  if (!first || !last) {
    event.preventDefault()
    dialogRef.value.focus()
  } else if (event.shiftKey && document.activeElement === first) {
    event.preventDefault()
    last.focus()
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault()
    first.focus()
  }
}

watch(
  () => props.open,
  async (isOpen) => {
    if (isOpen) {
      previousBodyOverflow = document.body.style.overflow
      document.body.style.overflow = 'hidden'
      await nextTick()
      closeButtonRef.value?.focus()
    } else {
      document.body.style.overflow = previousBodyOverflow
      await nextTick()
      triggerRef.value?.focus()
    }
  },
)

onMounted(() => {
  const bubbleSeenKey = 'humble-piano-gospel-bubble-seen'
  if (window.sessionStorage.getItem(bubbleSeenKey) === 'true') return

  window.sessionStorage.setItem(bubbleSeenKey, 'true')
  bubbleVisible.value = true
  bubbleTimeout = window.setTimeout(() => {
    bubbleVisible.value = false
  }, 5000)
})

onBeforeUnmount(() => {
  if (bubbleTimeout !== undefined) window.clearTimeout(bubbleTimeout)
  if (props.open) document.body.style.overflow = previousBodyOverflow
})
</script>

<template>
  <div class="gospel-widget" :inert="open">
    <button
      ref="triggerRef"
      class="gospel-widget__trigger"
      type="button"
      :aria-label="t('gospelCTA.buttonLabel')"
      @click="openDialog"
    >
      <GospelQuestionIcon />
    </button>
    <p v-if="bubbleVisible" class="gospel-widget__bubble" role="status" aria-live="polite">
      {{ t('gospelCTA.bubble') }}
    </p>
  </div>

  <Teleport to="body">
    <div v-if="open" class="gospel-overlay">
      <section
        ref="dialogRef"
        class="gospel-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="gospel-dialog-title"
        tabindex="-1"
        @keydown="handleDialogKeydown"
      >
        <header class="gospel-dialog__header">
          <h2 id="gospel-dialog-title" ref="headingRef" tabindex="-1">
            {{ title }}
          </h2>
          <button
            ref="closeButtonRef"
            class="gospel-dialog__close"
            type="button"
            :aria-label="t('gospelCTA.closeButton')"
            @click="closeDialog"
          >
            <span aria-hidden="true">&times;</span>
          </button>
        </header>

        <div class="gospel-dialog__content">
          <template v-if="step === 'invitation'">
            <p class="gospel-dialog__lead">{{ t('gospelCTA.invitation.description') }}</p>
            <div class="gospel-dialog__actions">
              <button
                class="gospel-dialog__button gospel-dialog__button--primary"
                type="button"
                @click="moveTo('message')"
              >
                {{ t('gospelCTA.invitation.primaryButton') }}
              </button>
              <button
                class="gospel-dialog__button gospel-dialog__button--secondary"
                type="button"
                @click="closeDialog"
              >
                {{ t('gospelCTA.invitation.secondaryButton') }}
              </button>
            </div>
          </template>

          <template v-else-if="step === 'message'">
            <GospelParagraph
              v-for="(paragraph, index) in paragraphs"
              :key="`message-${index}`"
              :content="paragraph"
            />
            <p class="gospel-dialog__references">
              <strong
                ><em
                  >{{ t('gospelCTA.referencesLabel') }}:
                  {{ t('gospelContent.references') }}</em
                ></strong
              >
            </p>
            <p class="gospel-dialog__lead">{{ t('gospelCTA.message.prayerInvitation') }}</p>
            <div class="gospel-dialog__actions">
              <button
                class="gospel-dialog__button gospel-dialog__button--primary"
                type="button"
                @click="moveTo('prayer')"
              >
                {{ t('gospelCTA.message.primaryButton') }}
              </button>
              <button
                class="gospel-dialog__button gospel-dialog__button--secondary"
                type="button"
                @click="moveTo('invitation')"
              >
                {{ t('gospelCTA.message.secondaryButton') }}
              </button>
            </div>
          </template>

          <template v-else-if="step === 'prayer'">
            <GospelParagraph
              v-for="(paragraph, index) in prayerParagraphs"
              :key="`prayer-${index}`"
              :content="paragraph"
            />
            <div class="gospel-dialog__actions">
              <button
                class="gospel-dialog__button gospel-dialog__button--primary"
                type="button"
                @click="moveTo('completion')"
              >
                {{ t('gospelCTA.prayer.completedButton') }}
              </button>
              <button
                class="gospel-dialog__button gospel-dialog__button--secondary"
                type="button"
                @click="moveTo('message')"
              >
                {{ t('gospelCTA.prayer.backButton') }}
              </button>
            </div>
          </template>

          <template v-else>
            <p class="gospel-dialog__lead">{{ t('gospelCTA.completion.description') }}</p>
            <p>{{ t('gospelCTA.completion.encouragement') }}</p>
            <div class="gospel-dialog__actions">
              <button
                class="gospel-dialog__button gospel-dialog__button--primary"
                type="button"
                @click="closeDialog"
              >
                {{ t('gospelCTA.completion.primaryButton') }}
              </button>
            </div>
          </template>
        </div>
      </section>
    </div>
  </Teleport>
</template>
