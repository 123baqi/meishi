<template>
  <div class="ai-chat">
    <div class="chat-header">🍳 美食AI助手</div>
    <div class="chat-content" ref="scrollRef">
      <div
        v-for="msg in messages"
        :key="msg.id"
        class="msg"
        :class="{ user: msg.type === 'user' }"
      >
        <span>{{ msg.text }}</span>
      </div>
    </div>
    <div class="chat-input">
      <input
        v-model="inputText"
        @keyup.enter="sendMsg"
        placeholder="输入你的问题（菜谱、搭配、宴席菜单）"
      />
      <button @click="sendMsg" :disabled="loading">发送</button>
    </div>
  </div>
</template>

<script setup>
import { ref, watch, nextTick } from 'vue'

const props = defineProps({
  sendText: {
    type: String,
    default: ''
  }
})
const emit = defineEmits(['clearText'])

const scrollRef = ref(null)
const inputText = ref('')
const messages = ref([
  {
    id: genId(),
    type: 'ai',
    text: '你好！我是美食助手，可以问我菜谱、搭配、宴席菜单哦。'
  }
])
const loading = ref(false)
let abortController = null

// 生成唯一消息ID
function genId() {
  return Date.now() + Math.random().toString(36).slice(2)
}

// 滚动到底部
async function scrollToBottom() {
  await nextTick()
  if (scrollRef.value) {
    scrollRef.value.scrollTop = scrollRef.value.scrollHeight
  }
}

// 监听父组件传入文本自动发送
watch(
  () => props.sendText,
  async (val) => {
    if (!val) return
    await requestChat(val)
    emit('clearText')
  }
)

// 手动发送消息
const sendMsg = async () => {
  const text = inputText.value.trim()
  if (!text || loading.value) return
  inputText.value = ''
  await requestChat(text)
}

// 请求流式接口（支持中断）
const requestChat = async (text) => {
  if (abortController) {
    abortController.abort()
  }
  abortController = new AbortController()

  loading.value = true
  messages.value.push({
    id: genId(),
    type: 'user',
    text
  })
  await scrollToBottom()

  const aiMsg = {
    id: genId(),
    type: 'ai',
    text: ''
  }
  messages.value.push(aiMsg)
  await scrollToBottom()

  try {
    const res = await fetch('http://localhost:3000/api/stream', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ message: text }),
      signal: abortController.signal
    })

    if (!res.ok) throw new Error('接口返回异常')

    const reader = res.body.getReader()
    const decoder = new TextDecoder()

    while (true) {
      const { done, value } = await reader.read()
      if (done) break
      aiMsg.text += decoder.decode(value, { stream: true })
      await scrollToBottom()
    }
  } catch (err) {
    if (err.name !== 'AbortError') {
      console.error(err)
      aiMsg.text = '服务异常，请稍后重试'
    }
  } finally {
    abortController = null
    loading.value = false
  }
}
</script>

<style scoped>
.ai-chat {
  width: 100%;
  height: 500px;
  border: 1px solid #ddd;
  border-radius: 10px;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}
.chat-header {
  background: #ffddaa;
  padding: 10px;
  font-weight: bold;
}
.chat-content {
  flex: 1;
  padding: 12px;
  overflow-y: auto;
}
.msg {
  margin: 8px 0;
  padding: 8px 12px;
  border-radius: 8px;
  max-width: 70%;
  background: #e8f0ff;
  line-height: 1.6;
}
.msg.user {
  margin-left: auto;
  background: #ffecc8;
}
.chat-input {
  display: flex;
  border-top: 1px solid #ddd;
}
.chat-input input {
  flex: 1;
  padding: 10px;
  border: none;
  outline: none;
}
.chat-input button {
  padding: 0 16px;
  border: none;
  background: #f7a749;
  color: #fff;
  cursor: pointer;
}
.chat-input button:disabled {
  background: #ccc;
}
</style>
