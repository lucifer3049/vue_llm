<script setup lang="ts">
import { ref } from 'vue'

const props = defineProps<{ disabled: boolean }>()
const emit = defineEmits<{ send: [content: string] }>()

const text = ref('')

function submit() {
  const content = text.value.trim()
  if (!content || props.disabled) return
  emit('send', content)
  text.value = ''
}

// Enter sends; Shift+Enter inserts a newline.
function onKeydown(e: KeyboardEvent) {
  if (e.key === 'Enter' && !e.shiftKey) {
    e.preventDefault()
    submit()
  }
}
</script>

<template>
  <div class="composer">
    <textarea
      v-model="text"
      class="input"
      rows="1"
      placeholder="輸入訊息…（Enter 送出，Shift+Enter 換行）"
      @keydown="onKeydown"
    ></textarea>
    <button class="btn btn-primary send" :disabled="disabled || !text.trim()" @click="submit">
      {{ disabled ? '回覆中…' : '送出' }}
    </button>
  </div>
</template>

<style scoped>
.composer {
  display: flex;
  gap: 0.6rem;
  align-items: flex-end;
  padding: 0.8rem clamp(0.8rem, 5vw, 3rem) 1rem;
  border-top: 1px solid var(--border);
  background: var(--bg);
}
.input {
  flex: 1;
  resize: none;
  max-height: 180px;
  min-height: 44px;
  line-height: 1.5;
}
.send {
  white-space: nowrap;
  height: 44px;
}
</style>
