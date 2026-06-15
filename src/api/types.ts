// Shapes mirrored from the backend marshmallow schemas (backend/app/interface/schemas.py).

export type Role = 'user' | 'admin' | 'super_admin'
export type MessageRole = 'user' | 'assistant' | 'system'

export interface User {
  id: string
  username: string
  role: Role
  is_active: boolean
  created_at: string
  updated_at: string
}

export interface TokenOut {
  access_token: string
  token_type: string
}

export interface ChatSession {
  id: string
  title: string | null
  created_at: string
  updated_at: string
}

export interface ChatMessage {
  id: string
  role: MessageRole
  content: string
  created_at: string
}

export interface SessionDetail extends ChatSession {
  messages: ChatMessage[]
}

export interface SendMessageResult {
  user_message: ChatMessage
  assistant_message: ChatMessage
}

// ---- SSE stream events (backend/app/interface/api/chat.py) ----
export interface StreamMeta {
  type: 'meta'
  session_id: string
  title: string | null
  user_message: ChatMessage
}
export interface StreamToken {
  type: 'token'
  value: string
}
export interface StreamDone {
  type: 'done'
  assistant_message: ChatMessage
}
export interface StreamError {
  type: 'error'
  message: string
  assistant_message: ChatMessage
}
export type StreamEvent = StreamMeta | StreamToken | StreamDone | StreamError

// ---- Export (super_admin) ----
export interface ExportPayload {
  exported_at: string
  users: Array<{
    id: string
    username: string
    role: Role
    sessions: Array<{
      id: string
      title: string | null
      created_at: string
      updated_at: string
      messages: Array<{ role: MessageRole; content: string; created_at: string }>
    }>
  }>
}
