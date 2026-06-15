<script setup lang="ts">
import { onMounted, ref } from 'vue'
import * as adminApi from '@/api/admin'
import { ApiError } from '@/api/client'
import type { User } from '@/api/types'
import UserFormDialog from '@/components/UserFormDialog.vue'
import { useAuthStore } from '@/stores/auth'

const auth = useAuthStore()

const users = ref<User[]>([])
const loading = ref(false)
const error = ref('')
const busyId = ref<string | null>(null)
const exporting = ref(false)
const showCreate = ref(false)

async function load() {
  loading.value = true
  error.value = ''
  try {
    users.value = await adminApi.listUsers()
  } catch (err) {
    error.value = err instanceof ApiError ? err.message : '載入失敗'
  } finally {
    loading.value = false
  }
}
onMounted(load)

// Per-row capabilities mirror the backend RBAC matrix; the API is the real gate.
const canToggle = (u: User) =>
  u.role !== 'super_admin' && (auth.isSuperAdmin || (auth.isAdmin && u.role === 'user'))
const canPromote = (u: User) => auth.isSuperAdmin && u.role === 'user'

async function runAction(u: User, fn: () => Promise<User>) {
  busyId.value = u.id
  error.value = ''
  try {
    await fn()
    await load()
  } catch (err) {
    error.value = err instanceof ApiError ? err.message : '操作失敗'
  } finally {
    busyId.value = null
  }
}

const toggleActive = (u: User) =>
  runAction(u, () => adminApi.setActive(u.id, !u.is_active))
const promote = (u: User) => runAction(u, () => adminApi.promote(u.id))

async function doExport() {
  exporting.value = true
  error.value = ''
  try {
    await adminApi.downloadExport()
  } catch (err) {
    error.value = err instanceof ApiError ? err.message : '匯出失敗'
  } finally {
    exporting.value = false
  }
}

function onCreated() {
  showCreate.value = false
  load()
}

const fmt = (iso: string) => new Date(iso).toLocaleString()
const roleClass = (r: string) =>
  r === 'super_admin' ? 'badge-super' : r === 'admin' ? 'badge-admin' : ''
</script>

<template>
  <div class="admin">
    <header class="head">
      <h2>使用者管理</h2>
      <div class="head-actions">
        <button class="btn btn-primary" @click="showCreate = true">＋ 新增使用者</button>
        <button
          v-if="auth.isSuperAdmin"
          class="btn"
          :disabled="exporting"
          @click="doExport"
        >
          {{ exporting ? '匯出中…' : '⬇ 匯出所有對話 (JSON)' }}
        </button>
      </div>
    </header>

    <p v-if="error" class="error-text">{{ error }}</p>

    <div class="table-wrap">
      <table>
        <thead>
          <tr>
            <th>帳號</th>
            <th>角色</th>
            <th>狀態</th>
            <th>建立時間</th>
            <th class="actions-col">操作</th>
          </tr>
        </thead>
        <tbody>
          <tr v-if="loading">
            <td colspan="5" class="muted">載入中…</td>
          </tr>
          <tr v-for="u in users" v-else :key="u.id">
            <td>{{ u.username }}</td>
            <td><span class="badge" :class="roleClass(u.role)">{{ u.role }}</span></td>
            <td>
              <span :class="u.is_active ? 'active-dot' : 'inactive-dot'"></span>
              {{ u.is_active ? '啟用' : '停用' }}
            </td>
            <td class="muted">{{ fmt(u.created_at) }}</td>
            <td class="actions-col">
              <button
                v-if="canToggle(u)"
                class="btn btn-sm"
                :class="{ 'btn-danger': u.is_active }"
                :disabled="busyId === u.id"
                @click="toggleActive(u)"
              >
                {{ u.is_active ? '停用' : '啟用' }}
              </button>
              <button
                v-if="canPromote(u)"
                class="btn btn-sm"
                :disabled="busyId === u.id"
                @click="promote(u)"
              >
                升為 admin
              </button>
              <span v-if="!canToggle(u) && !canPromote(u)" class="muted">—</span>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <UserFormDialog
      v-if="showCreate"
      :can-create-admin="auth.isSuperAdmin"
      @close="showCreate = false"
      @created="onCreated"
    />
  </div>
</template>

<style scoped>
.admin {
  max-width: 960px;
  margin: 0 auto;
  padding: 1.5rem clamp(0.8rem, 4vw, 2rem);
}
.head {
  display: flex;
  align-items: center;
  gap: 1rem;
  flex-wrap: wrap;
}
.head h2 {
  margin: 0;
  flex: 1;
}
.head-actions {
  display: flex;
  gap: 0.6rem;
  flex-wrap: wrap;
}
.table-wrap {
  margin-top: 1rem;
  border: 1px solid var(--border);
  border-radius: var(--radius);
  overflow: hidden;
}
table {
  width: 100%;
  border-collapse: collapse;
}
th,
td {
  text-align: left;
  padding: 0.7rem 0.9rem;
  border-bottom: 1px solid var(--border);
}
th {
  background: var(--bg-elevated);
  font-size: 0.82rem;
  color: var(--text-dim);
  text-transform: uppercase;
  letter-spacing: 0.04em;
}
tr:last-child td {
  border-bottom: none;
}
.muted {
  color: var(--text-dim);
  font-size: 0.88rem;
}
.actions-col {
  display: flex;
  gap: 0.4rem;
  flex-wrap: wrap;
}
.active-dot,
.inactive-dot {
  display: inline-block;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  margin-right: 0.3rem;
}
.active-dot {
  background: var(--ok);
}
.inactive-dot {
  background: var(--danger);
}
</style>
