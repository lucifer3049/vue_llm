<script setup lang="ts">
import { ref } from 'vue'
import { ApiError } from '@/api/client'
import { useAuthStore } from '@/stores/auth'

const auth = useAuthStore()

const current = ref('')
const next = ref('')
const confirm = ref('')
const error = ref('')
const ok = ref(false)
const submitting = ref(false)

async function submit() {
  error.value = ''
  ok.value = false
  if (next.value.length < 8) {
    error.value = '新密碼至少需 8 個字元'
    return
  }
  if (next.value !== confirm.value) {
    error.value = '兩次輸入的新密碼不一致'
    return
  }
  submitting.value = true
  try {
    await auth.changePassword(current.value, next.value)
    ok.value = true
    current.value = next.value = confirm.value = ''
  } catch (err) {
    error.value = err instanceof ApiError ? err.message : '變更失敗'
  } finally {
    submitting.value = false
  }
}
</script>

<template>
  <div class="account-wrap">
    <form class="card" @submit.prevent="submit">
      <h2>變更密碼</h2>
      <p class="who">
        {{ auth.user?.username }}
        <span class="badge">{{ auth.user?.role }}</span>
      </p>

      <label>
        <span>目前密碼</span>
        <input v-model="current" type="password" autocomplete="current-password" required />
      </label>
      <label>
        <span>新密碼（至少 8 字元）</span>
        <input v-model="next" type="password" autocomplete="new-password" required />
      </label>
      <label>
        <span>確認新密碼</span>
        <input v-model="confirm" type="password" autocomplete="new-password" required />
      </label>

      <p v-if="error" class="error-text">{{ error }}</p>
      <p v-if="ok" class="ok-text">✓ 密碼已更新</p>

      <button class="btn btn-primary" type="submit" :disabled="submitting">
        {{ submitting ? '處理中…' : '更新密碼' }}
      </button>
    </form>
  </div>
</template>

<style scoped>
.account-wrap {
  display: grid;
  place-items: center;
  padding: 2rem 1rem;
}
.card {
  width: 100%;
  max-width: 400px;
  background: var(--bg-elevated);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 1.8rem;
  display: flex;
  flex-direction: column;
  gap: 0.9rem;
}
h2 {
  margin: 0;
}
.who {
  margin: 0;
  color: var(--text-dim);
  display: flex;
  align-items: center;
  gap: 0.5rem;
}
label {
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
  font-size: 0.9rem;
  color: var(--text-dim);
}
.ok-text {
  color: var(--ok);
  margin: 0;
}
</style>
