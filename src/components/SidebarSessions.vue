<script setup lang="ts">
import type { ChatSession } from '@/api/types'

defineProps<{
  sessions: ChatSession[]
  activeId: string | null
  loading: boolean
}>()
const emit = defineEmits<{
  select: [id: string]
  create: []
  remove: [id: string]
}>()

function confirmRemove(s: ChatSession) {
  if (confirm(`刪除對話「${s.title ?? '未命名'}」？此動作無法復原。`)) {
    emit('remove', s.id)
  }
}
</script>

<template>
  <aside class="sidebar">
    <button class="btn btn-primary new-btn" @click="emit('create')">＋ 新對話</button>

    <div class="list">
      <div v-if="loading" class="hint">載入中…</div>
      <div v-else-if="sessions.length === 0" class="hint">尚無對話</div>
      <div
        v-for="s in sessions"
        :key="s.id"
        class="item"
        :class="{ active: s.id === activeId }"
        @click="emit('select', s.id)"
      >
        <span class="title">{{ s.title ?? '未命名對話' }}</span>
        <button
          class="del"
          title="刪除"
          @click.stop="confirmRemove(s)"
        >
          ✕
        </button>
      </div>
    </div>
  </aside>
</template>

<style scoped>
.sidebar {
  width: 270px;
  flex-shrink: 0;
  background: var(--bg-sidebar);
  border-right: 1px solid var(--border);
  display: flex;
  flex-direction: column;
  padding: 0.8rem;
  gap: 0.7rem;
}
.new-btn {
  width: 100%;
}
.list {
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
}
.hint {
  color: var(--text-dim);
  font-size: 0.88rem;
  padding: 0.5rem;
  text-align: center;
}
.item {
  display: flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.55rem 0.6rem;
  border-radius: 8px;
  cursor: pointer;
}
.item:hover {
  background: var(--bg-input);
}
.item.active {
  background: var(--bg-input);
  outline: 1px solid var(--border);
}
.title {
  flex: 1;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: 0.92rem;
}
.del {
  background: none;
  border: none;
  color: var(--text-dim);
  opacity: 0;
  padding: 0.1rem 0.3rem;
  border-radius: 6px;
}
.item:hover .del {
  opacity: 1;
}
.del:hover {
  color: var(--danger);
  background: var(--danger-dim);
}
</style>
