<script setup lang="ts">
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const auth = useAuthStore()
const router = useRouter()

const roleClass = () =>
  auth.user?.role === 'super_admin'
    ? 'badge-super'
    : auth.user?.role === 'admin'
      ? 'badge-admin'
      : ''

async function doLogout() {
  await auth.logout()
  router.replace({ name: 'login' })
}
</script>

<template>
  <header class="app-header">
    <div class="brand">
      <router-link to="/" class="brand-link">⚡ LLM Chat</router-link>
    </div>
    <nav class="nav">
      <router-link to="/" class="nav-link">對話</router-link>
      <router-link v-if="auth.isAdmin" to="/admin" class="nav-link">管理</router-link>
      <router-link to="/account" class="nav-link">帳號</router-link>
    </nav>
    <div class="user-box">
      <span class="username">{{ auth.user?.username }}</span>
      <span class="badge" :class="roleClass()">{{ auth.user?.role }}</span>
      <button class="btn btn-sm" @click="doLogout">登出</button>
    </div>
  </header>
</template>

<style scoped>
.app-header {
  display: flex;
  align-items: center;
  gap: 1.5rem;
  padding: 0.6rem 1.1rem;
  background: var(--bg-elevated);
  border-bottom: 1px solid var(--border);
}
.brand-link {
  font-weight: 600;
  color: var(--text);
}
.nav {
  display: flex;
  gap: 0.4rem;
}
.nav-link {
  color: var(--text-dim);
  padding: 0.35rem 0.7rem;
  border-radius: 8px;
}
.nav-link:hover {
  background: var(--bg-input);
  color: var(--text);
}
.nav-link.router-link-active {
  color: var(--text);
  background: var(--bg-input);
}
.user-box {
  margin-left: auto;
  display: flex;
  align-items: center;
  gap: 0.6rem;
}
.username {
  color: var(--text-dim);
}
</style>
