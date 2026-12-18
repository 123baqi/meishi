<template>
  <div class="home">
    <nav class="navbar">
      <div class="logo">中华美食工坊</div>
      <div class="nav-right">
        <span class="role-text">当前身份：{{ userInfo.roleName || "游客" }}</span>
        <button v-if="userInfo.isManager" class="btn-manage" @click="$router.push('/food-manage')">管理面板</button>
        <button class="btn-logout" @click="logout">退出登录</button>
      </div>
    </nav>
    <div class="banner">
      <div class="banner-content">
        <h1>中华美食工坊</h1>
        <p>各省特色菜系 · 名菜介绍 · 食材科普 · AI美食推荐，一站式美食文化平台</p>
        <div class="banner-btn-group">
          <button class="btn primary" @click="$router.push('/food')">浏览省份美食</button>
          <button class="btn outline" @click="$router.push('/ai')">体验AI美食顾问</button>
        </div>
      </div>
    </div>
    <div class="container">
      <h2>核心功能</h2>
      <div class="func-grid">
        <div class="func-card">
          <h3>省份美食库</h3>
          <p>全国各省份代表菜系、名菜、饮食文化介绍</p>
        </div>
        <div class="func-card">
          <h3>食材百科</h3>
          <p>特色食材、烹饪手法、口味特点科普</p>
        </div>
        <div class="func-card">
          <h3>AI美食顾问</h3>
          <p>AI推荐菜品、搭配菜谱、地域美食知识问答</p>
        </div>
        <div class="func-card">
          <h3>关于作品</h3>
          <p>项目介绍、创新点与应用场景说明</p>
        </div>
      </div>
      <!-- 美食实拍展示 -->
      <div class="img-grid">
        <div class="food-card">
          <img src="/food/huoguo.jpg" alt="四川火锅" style="width:100%; height:120px; object-fit:cover; border-radius:8px;">
          <p>四川 · 麻辣火锅</p>
        </div>
        <div class="food-card">
          <img src="/food/baozhi.jpg" alt="广东早茶" style="width:100%; height:120px; object-fit:cover; border-radius:8px;">
          <p>广东 · 广式早茶</p>
        </div>
        <div class="food-card">
          <img src="/food/yu.jpg" alt="浙江西湖醋鱼" style="width:100%; height:120px; object-fit:cover; border-radius:8px;">
          <p>浙江 · 西湖醋鱼</p>
        </div>
      </div>
      <h2>美食教学视频</h2>
      <div class="video-wrap">
        <video
          src="/video/shipin.mp4"
          controls
          style="width:100%; max-width:320px; height:auto; display:block; margin:0 auto;"
        ></video>
        <p class="video-desc">家常菜制作演示视频</p>
      </div>
      <h2>热门菜系省份</h2>
      <div class="map-grid">
        <div class="map-card">
          <h3>四川</h3>
          <p>川菜 · 麻辣鲜香，百菜百味</p>
        </div>
        <div class="map-card">
          <h3>广东</h3>
          <p>粤菜 · 清鲜本味，煲汤早茶</p>
        </div>
        <div class="map-card active">
          <h3>浙江</h3>
          <p>浙菜 · 鲜嫩脆爽，江南风味</p>
        </div>
        <div class="map-card">
          <h3>山东</h3>
          <p>鲁菜 · 咸鲜醇厚，八大菜系之首</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { computed } from 'vue'

const router = useRouter()

const userInfo = computed(() => {
  const str = localStorage.getItem('userInfo')
  if (!str) return { roleName: '游客', isManager: false }
  return JSON.parse(str)
})

const logout = () => {
  localStorage.removeItem('token')
  localStorage.removeItem('userInfo')
  router.replace('/login')
}
</script>

<style scoped>
.home {
  background-color: #f0f4f8;
  color: #222;
  min-height: 100vh;
  font-family: "Microsoft Yahei", sans-serif;
}
.navbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px 24px;
  background: #ffffff;
  box-shadow: 0 2px 8px rgba(0,0,0,0.08);
  flex-wrap: wrap;
  gap:12px;
}
.logo {
  color: #f59e0b;
  font-weight: bold;
  font-size: 22px;
}
.nav-right{
  display:flex;
  align-items:center;
  gap:14px;
}
.role-text{
  color:#444;
}
.btn-manage{
  padding:6px 14px;
  border-radius:6px;
  border:none;
  background:#22c55e;
  color:#fff;
  cursor:pointer;
}
.btn-logout{
  padding:6px 14px;
  border-radius:6px;
  border:none;
  background:#ef4444;
  color:#fff;
  cursor:pointer;
}
.banner {
  background: linear-gradient(135deg,#fff3e0,#ffe8cc);
  margin: 24px auto;
  width: 90%;
  border-radius: 16px;
  padding: 48px;
}
.banner h1 {
  font-size: 42px;
  margin: 0 0 12px;
  color:#f59e0b;
}
.banner p {
  color: #666;
  margin-bottom: 24px;
}
.btn {
  padding: 10px 22px;
  border-radius: 8px;
  border: none;
  cursor: pointer;
  font-size: 16px;
  transition: all 0.24s;
}
.btn.primary {
  background: #f59e0b;
  color: #fff;
  margin-right: 12px;
}
.btn.primary:hover{
  filter:brightness(1.15);
  transform: translateY(-2px);
}
.btn.outline {
  background: transparent;
  border: 1px solid #f59e0b;
  color: #f59e0b;
}
.btn.outline:hover{
  background-color:#f59e0b;
  color:#ffffff;
  transform: translateY(-2px);
}
.container {
  width: 90%;
  margin: 0 auto;
  padding-bottom: 60px;
}
h2 {
  margin: 40px 0 20px;
  color:#d97706;
}
.func-grid, .map-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
}
.func-card, .map-card {
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  padding: 20px;
  transition: all 0.24s;
}
.func-card:hover,.map-card:hover{
  border-color:#f59e0b;
  transform: translateY(-3px);
  box-shadow: 0 4px 12px rgba(245,158,11,0.12);
}
.map-card.active {
  border-color: #f59e0b;
  box-shadow: 0 4px 12px rgba(245,158,11,0.12);
}
.img-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
}
.food-card {
  background: #ffffff;
  border-radius: 12px;
  overflow: hidden;
  padding:12px;
  box-shadow:0 2px 6px rgba(0,0,0,0.06);
}
.video-wrap {
  background: #ffffff;
  border-radius: 12px;
  padding: 16px;
  max-width: 720px;
  box-shadow:0 2px 8px rgba(0,0,0,0.06);
}
video {
  width: 100%;
  border-radius: 8px;
}
.video-desc {
  margin-top: 10px;
  color: #666;
}
@media(max-width:768px){
  .func-grid,.map-grid{
    grid-template-columns: repeat(2,1fr);
  }
  .img-grid{
    grid-template-columns:1fr;
  }
  .banner{
    padding:24px 16px;
  }
  .banner h1{
    font-size:28px;
  }
  .nav-right{
    width:100%;
    justify-content:flex-end;
    flex-wrap:wrap;
  }
}
@media(max-width:480px){
  .func-grid,.map-grid{
    grid-template-columns:1fr;
  }
}
</style>
