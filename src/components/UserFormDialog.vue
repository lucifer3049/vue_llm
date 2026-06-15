<script setup lang="ts">
import { ref } from 'vue'
import { ApiError } from '@/api/client'
import type { Role } from '@/api/types'

// `canCreateAdmin` is true only for super_admin (matches the backend matrix).
const props = defineProps<{ canCreateAdmin: boolean }>()
const emit = defineEmits<{ close: []; created: [] }>()

const username = ref('')
const password = ref('')
const role = ref<Role>('user')
const error = ref('')
const submitting = ref(false)

import { createUser } from '@/api/admin'

async function submit() {
  error.value = ''
  if (password.value.length < 8) {
    error.value = '密碼至少需 8 個字元'
    return
  }
  submitting.value = true
  try {
    await createUser(username.value.trim(), password.value, role.value)
    emit('created')
  } catch (err) {
    error.value = err instanceof ApiError ? err.message : '建立失敗'
  } finally {
    submitting.value = false
  }
}
</script>

<template>
  <div class="overlay" @click.self="emit('close')">
    <form class="dialog" @submit.prevent="submit">
      <h3>新增使用者</h3>
      <label>
        <span>帳號</span>
        <input v-model="username" required autofocus />
      </label>
      <label>
        <span>密碼（至少 8 字元）</span>
        <input v-model="password" type="password" required />
      </label>
      <label>
        <span>角色</span>
        <select v-model="role">
          <option value="user">user</option>
          <option v-if="props.canCreateAdmin" value="admin">admin</option>
        </select>
      </label>

      <p v-if="error" class="error-text">{{ error }}</p>

      <div class="actions">
        <button type="button" class="btn" @click="emit('close')">取消</button>
        <button type="submit" class="btn btn-primary" :disabled="submitting">
          {{ submitting ? '建立中…' : '建立' }}
        </button>
      </div>
    </form>
  </div>
</template>

<style scoped>
.overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.55);
  display: grid;
  place-items: center;
  z-index: 50;
}
.dialog {
  width: 100%;
  max-width: 380px;
  background: var(--bg-elevated);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 1.6rem;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  box-shadow: var(--shadow);
}
h3 {
  margin: 0;
}
label {
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
  font-size: 0.9rem;
  color: var(--text-dim);
}
.actions {
  display: flex;
  justify-content: flex-end;
  gap: 0.6rem;
  margin-top: 0.4rem;
}
</style>
