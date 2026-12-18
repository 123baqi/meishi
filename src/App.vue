<template>
  <!-- 不是登录页面，才展示导航 -->
  <Navbar v-if="$route.path !== '/login'" />
  <router-view />
</template>

<script setup>
import Navbar from '@/components/Navbar.vue'
import { useRoute } from 'vue-router'
const $route = useRoute()
</script>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}
body {
  font-family: "Microsoft Yahei", sans-serif;
}
</style>
