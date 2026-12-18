<template>
  <nav class="navbar">
    <div class="logo">中华美食工坊</div>
    <div class="nav-list">
      <router-link to="/" class="nav-item" :class="{ active: route.path === '/' }">首页</router-link>
      <router-link to="/food" class="nav-item" :class="{ active: route.path === '/food' }">省份美食</router-link>
      <router-link to="/ingredient" class="nav-item" :class="{ active: route.path === '/ingredient' }">食材百科</router-link>
      <router-link to="/ai" class="nav-item" :class="{ active: route.path === '/ai' }">AI美食顾问</router-link>
      <router-link to="/about" class="nav-item" :class="{ active: route.path === '/about' }">关于</router-link>
    </div>
  </nav>
</template>
<script setup>
import { useRoute } from 'vue-router'
const route = useRoute()
</script>
<style scoped>
.navbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px 24px;
  background: #ffffff;
  box-shadow: 0 2px 8px rgba(0,0,0,0.08);
  flex-wrap: wrap;
  gap: 12px;
}
.logo {
  color: #f59e0b;
  font-weight: bold;
  font-size: 32px;
}
.nav-list {
  display: flex;
  gap: 24px;
  flex-wrap: wrap;
}
.nav-item {
  color: #444;
  text-decoration: none;
  font-size: 22px;
  transition: color 0.2s;
}
.nav-item:hover {
  color: #f59e0b;
}
.nav-item.active {
  color: #f59e0b;
}
</style>