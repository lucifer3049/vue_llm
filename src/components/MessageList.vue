<script setup lang="ts">
import { nextTick, ref, watch } from 'vue'
import MessageBubble from './MessageBubble.vue'
import type { UiMessage } from '@/stores/chat'

const props = defineProps<{ messages: UiMessage[]; loading: boolean }>()

const scroller = ref<HTMLElement | null>(null)

// Keep the view pinned to the latest content as messages grow / tokens stream.
watch(
  () => [props.messages.length, props.messages[props.messages.length - 1]?.content],
  async () => {
    await nextTick()
    const el = scroller.value
    if (el) el.scrollTop = el.scrollHeight
  },
)
</script>

<template>
  <div ref="scroller" class="message-list">
    <div v-if="loading" class="hint">載入歷史中…</div>
    <div v-else-if="messages.length === 0" class="empty">
      <p>開始一段新對話 👋</p>
      <p class="sub">輸入訊息，LLM 會逐字回覆。</p>
    </div>
    <template v-else>
      <MessageBubble v-for="m in messages" :key="m.id" :message="m" />
    </template>
  </div>
</template>

<style scoped>
.message-list {
  height: 100%;
  overflow-y: auto;
  padding: 1.2rem clamp(0.8rem, 5vw, 3rem);
}
.hint {
  color: var(--text-dim);
  text-align: center;
  margin-top: 2rem;
}
.empty {
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  color: var(--text-dim);
}
.empty .sub {
  font-size: 0.9rem;
}
</style>
