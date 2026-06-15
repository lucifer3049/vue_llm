<script setup lang="ts">
import { computed } from 'vue'
import { renderMarkdown } from '@/lib/markdown'
import type { UiMessage } from '@/stores/chat'

const props = defineProps<{ message: UiMessage }>()

const isUser = computed(() => props.message.role === 'user')
const html = computed(() =>
  isUser.value ? '' : renderMarkdown(props.message.content || ''),
)
</script>

<template>
  <div class="row" :class="isUser ? 'row-user' : 'row-assistant'">
    <div class="bubble" :class="isUser ? 'bubble-user' : 'bubble-assistant'">
      <span v-if="isUser" class="plain">{{ message.content }}</span>
      <div v-else class="markdown" v-html="html"></div>

      <span v-if="message.pending" class="cursor">▍</span>
      <p v-if="message.error" class="error-text bubble-error">⚠ {{ message.error }}</p>
    </div>
  </div>
</template>

<style scoped>
.row {
  display: flex;
  margin: 0.6rem 0;
}
.row-user {
  justify-content: flex-end;
}
.bubble {
  max-width: min(720px, 85%);
  padding: 0.65rem 0.9rem;
  border-radius: 14px;
  word-wrap: break-word;
}
.bubble-user {
  background: var(--user-bubble);
  border-bottom-right-radius: 4px;
}
.bubble-assistant {
  background: var(--bg-elevated);
  border: 1px solid var(--border);
  border-bottom-left-radius: 4px;
}
.plain {
  white-space: pre-wrap;
}
.cursor {
  animation: blink 1s steps(2, start) infinite;
  color: var(--accent);
}
@keyframes blink {
  to {
    visibility: hidden;
  }
}
.bubble-error {
  margin: 0.4rem 0 0;
}
/* markdown content */
.markdown :deep(p) {
  margin: 0.4rem 0;
}
.markdown :deep(p:first-child) {
  margin-top: 0;
}
.markdown :deep(p:last-child) {
  margin-bottom: 0;
}
.markdown :deep(pre) {
  background: #0b0d12;
  border: 1px solid var(--border);
  border-radius: 8px;
  padding: 0.7rem 0.9rem;
  overflow-x: auto;
}
.markdown :deep(code) {
  font-family: 'Cascadia Code', 'Consolas', monospace;
  font-size: 0.88em;
}
.markdown :deep(:not(pre) > code) {
  background: var(--bg-input);
  padding: 0.1rem 0.35rem;
  border-radius: 5px;
}
.markdown :deep(a) {
  text-decoration: underline;
}
.markdown :deep(ul),
.markdown :deep(ol) {
  padding-left: 1.3rem;
}
</style>
