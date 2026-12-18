<template>
  <div class="province-page" style="padding:24px;">
    <h2>省份特色美食</h2>
    <p style="color:#666;margin-bottom:20px;">走遍华夏大地，品尝各地地道风味</p>
    <div style="display:flex;gap:18px;flex-wrap:wrap;">
      <!-- ==========下面这6段完全是你原来写的静态卡片，原样保留，图片路径不变========== -->
      <div style="width:260px;border:1px solid #eee;padding:16px;border-radius:12px;">
        <img src="/food/sichuan.jpg" alt="四川美食" style="width:100%;height:160px;object-fit:cover;border-radius:8px;margin-bottom:10px;">
        <h3>四川美食</h3>
        <p>火锅、麻婆豆腐、水煮肉片、担担面，主打麻辣鲜香，味道浓烈过瘾。</p>
      </div>
      <div style="width:260px;border:1px solid #eee;padding:16px;border-radius:12px;">
        <img src="/food/guangdong.jpg" alt="广东美食" style="width:100%;height:160px;object-fit:cover;border-radius:8px;margin-bottom:10px;">
        <h3>广东美食</h3>
        <p>广式早茶、白切鸡、煲仔饭、老火靓汤，讲究原汁原味，清淡鲜美。</p>
      </div>
      <div style="width:260px;border:1px solid #eee;padding:16px;border-radius:12px;">
        <img src="/food/shandong.jpg" alt="山东美食" style="width:100%;height:160px;object-fit:cover;border-radius:8px;margin-bottom:10px;">
        <h3>山东美食</h3>
        <p>把子肉、煎饼卷大葱、九转大肠，风味醇厚，分量实在。</p>
      </div>
      <div style="width:260px;border:1px solid #eee;padding:16px;border-radius:12px;">
        <img src="/food/hunan.jpg" alt="湖南美食" style="width:100%;height:160px;object-fit:cover;border-radius:8px;margin-bottom:10px;">
        <h3>湖南美食</h3>
        <p>剁椒鱼头、辣椒炒肉、臭豆腐，香辣突出，下饭一绝。</p>
      </div>
      <div style="width:260px;border:1px solid #eee;padding:16px;border-radius:12px;">
        <img src="/food/jiangsu.jpg" alt="江苏美食" style="width:100%;height:160px;object-fit:cover;border-radius:8px;margin-bottom:10px;">
        <h3>江苏美食</h3>
        <p>松鼠桂鱼、鸭血粉丝汤、无锡酱排骨，口味偏甜，精致细腻。</p>
      </div>
      <div style="width:260px;border:1px solid #eee;padding:16px;border-radius:12px;">
        <img src="/food/shaanxi.jpg" alt="陕西美食" style="width:100%;height:160px;object-fit:cover;border-radius:8px;margin-bottom:10px;">
        <h3>陕西美食</h3>
        <p>肉夹馍、羊肉泡馍、油泼面，面食文化浓厚，朴实香浓。</p>
      </div>

      <!-- =========v‑for只渲染【管理面板新增】的美食，追加在静态卡片后面========= -->
      <div
        v-for="(item, index) in addFoodList"
        :key="index"
        style="width:260px;border:1px solid #eee;padding:16px;border-radius:12px;"
      >
        <img
          :src="item.img || 'https://picsum.photos/260/160'"
          :alt="item.title"
          style="width:100%;height:160px;object-fit:cover;border-radius:8px;margin-bottom:10px;"
        >
        <h3>{{ item.title }}</h3>
        <p>{{ item.desc }}</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

// 读取localStorage里面用户新增的数据
function getAddFood() {
  const raw = localStorage.getItem('foodList')
  if (!raw) return []
  try {
    const arr = JSON.parse(raw)
    if (!Array.isArray(arr)) return []
    // 过滤掉原始6条，只拿后面新增的
    const originTitle = ['四川美食','广东美食','山东美食','湖南美食','江苏美食','陕西美食']
    return arr.filter(i => !originTitle.includes(i.title))
  } catch {
    return []
  }
}

const addFoodList = ref(getAddFood())
</script>