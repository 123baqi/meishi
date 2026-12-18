<template>
  <div class="ai-food-page">
    <h2>智能美食助手，帮你解决做饭难题</h2>
    <div class="quick-btn-group">
      <button @click="handleQuick('推荐几道家常菜谱')">推荐家常菜谱</button>
      <button @click="handleQuick('给我食材搭配建议')">食材搭配建议</button>
      <button @click="handleQuick('给一份节日宴席菜单')">节日宴席菜单</button>
      <button @click="handleQuick('告诉我一道菜详细做法步骤')">菜品做法步骤</button>
    </div>
    <!-- 传给子组件 -->
    <AiFoodChatBox :send-text="sendText" @clear-text="sendText = ''" />
  </div>
</template>

<script setup>
import { ref } from 'vue'
import AiFoodChatBox from '@/components/AiFoodChatBox.vue'

const sendText = ref('')
const handleQuick = (text) => {
  sendText.value = text
}
</script>

<style scoped>
.ai-food-page {
  padding: 30px;
}
h2 {
  text-align: center;
  margin-bottom: 20px;
}
.quick-btn-group {
  display: flex;
  gap: 12px;
  justify-content: center;
  margin-bottom: 20px;
}
.quick-btn-group button {
  padding: 8px 16px;
  border: none;
  background-color: #ffddaa;
  border-radius: 6px;
  cursor: pointer;
  font-size: 14px;
}
.quick-btn-group button:hover {
  background-color: #f7b85c;
}
</style>