<script setup lang="ts">
import { onMounted } from 'vue'
import ChatComposer from '@/components/ChatComposer.vue'
import MessageList from '@/components/MessageList.vue'
import SidebarSessions from '@/components/SidebarSessions.vue'
import { useChatStore } from '@/stores/chat'

const chat = useChatStore()

onMounted(() => {
  chat.loadSessions()
})

function onSend(content: string) {
  chat.send(content).catch(() => {
    /* per-message errors are surfaced on the bubble */
  })
}
</script>

<template>
  <div class="chat-layout">
    <SidebarSessions
      :sessions="chat.sessions"
      :active-id="chat.activeId"
      :loading="chat.loadingSessions"
      @select="chat.openSession"
      @create="chat.newSession"
      @remove="chat.remove"
    />
    <section class="conversation">
      <MessageList :messages="chat.messages" :loading="chat.loadingHistory" />
      <ChatComposer :disabled="chat.streaming" @send="onSend" />
    </section>
  </div>
</template>

<style scoped>
.chat-layout {
  display: flex;
  height: 100%;
  min-height: 0;
}
.conversation {
  flex: 1;
  display: flex;
  flex-direction: column;
  min-width: 0;
  min-height: 0;
}
</style>
