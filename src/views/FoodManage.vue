<template>
  <div style="padding:24px;">
    <h2>后台管理</h2>
    <button @click="resetAll" style="margin-bottom:12px;padding:6px 12px;background:#222;color:#fff;border:none;border-radius:6px;cursor:pointer;">重置为初始默认数据</button>
    <div style="display:flex;gap:10px;margin-bottom:20px;">
      <button @click="type = 'food'" :style="btnStyle('food')">省份美食</button>
      <button @click="type = 'ingredient'" :style="btnStyle('ingredient')">食材百科</button>
      <button @click="type = 'home'" :style="btnStyle('home')">首页推荐</button>
    </div>

    <!-- 省份美食 -->
    <div v-if="type === 'food'">
      <h4>新增省份美食</h4>
      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px;">
        <input v-model="form.title" placeholder="标题" style="padding:8px;width:180px;border:1px solid #ddd;border-radius:6px;">
        <input v-model="form.img" placeholder="图片地址" style="padding:8px;width:240px;border:1px solid #ddd;border-radius:6px;">
        <input v-model="form.province" placeholder="省份" style="padding:8px;width:120px;border:1px solid #ddd;border-radius:6px;">
      </div>
      <textarea v-model="form.desc" placeholder="描述" style="padding:8px;width:100%;max-width:520px;height:80px;border:1px solid #ddd;border-radius:6px;"></textarea>
      <br>
      <button @click="addFood" style="margin-top:10px;padding:8px 18px;background:#f59e0b;color:#fff;border:none;border-radius:6px;cursor:pointer;">添加</button>

      <h4 style="margin-top:24px;">省份美食列表（共{{foodList.length}}条）</h4>
      <!-- key 改用标题，不要只用 index -->
      <div v-for="(item, idx) in foodList" :key="item.title" style="display:flex;justify-content:space-between;align-items:center;padding:10px;border-bottom:1px solid #eee;">
        <div style="display:flex;align-items:center;gap:12px;">
          <img :src="item.img || 'https://picsum.photos/60/40'" style="width:60px;height:40px;object-fit:cover;border-radius:6px;background:#f3f3f3;">
          <div>
            <strong>{{ item.title }}</strong>
            <p style="margin:4px 0 0;font-size:13px;color:#555;">{{ item.province }} · {{ item.desc }}</p>
          </div>
        </div>
        <button @click="delFood(idx)" style="color:#ef4444;border:none;background:none;cursor:pointer;">删除</button>
      </div>
    </div>

    <!-- 食材百科 -->
    <div v-if="type === 'ingredient'">
      <h4>新增食材</h4>
      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px;">
        <input v-model="ingForm.name" placeholder="食材名称" style="padding:8px;width:140px;border:1px solid #ddd;border-radius:6px;">
        <select v-model="ingForm.category" style="padding:8px;border:1px solid #ddd;border-radius:6px;">
          <option value="蔬菜">蔬菜</option>
          <option value="肉类">肉类</option>
          <option value="水产">水产</option>
          <option value="香辛料">香辛料</option>
          <option value="豆制品">豆制品</option>
        </select>
      </div>
      <textarea v-model="ingForm.desc" placeholder="介绍描述" style="padding:8px;width:100%;max-width:420px;height:80px;border:1px solid #ddd;border-radius:6px;"></textarea>
      <br>
      <button @click="addIngredient" style="margin-top:10px;padding:8px 18px;background:#f59e0b;color:#fff;border:none;border-radius:6px;cursor:pointer;">添加</button>

      <h4 style="margin-top:24px;">食材列表（共{{ingredientList.length}}条）</h4>
      <div v-for="(item, idx) in ingredientList" :key="item.name" style="display:flex;justify-content:space-between;align-items:center;padding:10px;border-bottom:1px solid #eee;">
        <div>
          <strong>{{ item.name }}</strong>
          <span style="margin-left:10px;color:#f59e0b;">{{ item.category }}</span>
          <p style="margin:4px 0 0;font-size:13px;color:#555;">{{ item.desc }}</p>
        </div>
        <button @click="delIngredient(idx)" style="color:#ef4444;border:none;background:none;cursor:pointer;">删除</button>
      </div>
    </div>

    <!-- 首页推荐 -->
    <div v-if="type === 'home'">
      <h4>新增首页推荐卡片</h4>
      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px;">
        <input v-model="homeForm.title" placeholder="标题" style="padding:8px;width:180px;border:1px solid #ddd;border-radius:6px;">
        <input v-model="homeForm.img" placeholder="图片地址" style="padding:8px;width:240px;border:1px solid #ddd;border-radius:6px;">
      </div>
      <textarea v-model="homeForm.desc" placeholder="描述" style="padding:8px;width:100%;max-width:420px;height:80px;border:1px solid #ddd;border-radius:6px;"></textarea>
      <br>
      <button @click="addHomeCard" style="margin-top:10px;padding:8px 18px;background:#f59e0b;color:#fff;border:none;border-radius:6px;cursor:pointer;">添加</button>

      <h4 style="margin-top:24px;">首页推荐列表（共{{homeCardList.length}}条）</h4>
      <div v-for="(item, idx) in homeCardList" :key="item.title" style="display:flex;justify-content:space-between;align-items:center;padding:10px;border-bottom:1px solid #eee;">
        <div style="display:flex;align-items:center;gap:12px;">
          <img :src="item.img || 'https://picsum.photos/60/40'" style="width:60px;height:40px;object-fit:cover;border-radius:6px;background:#f3f3f3;">
          <div>
            <strong>{{ item.title }}</strong>
            <p style="margin:4px 0 0;font-size:13px;color:#555;">{{ item.desc }}</p>
          </div>
        </div>
        <button @click="delHomeCard(idx)" style="color:#ef4444;border:none;background:none;cursor:pointer;">删除</button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
const type = ref('food')

function btnStyle(t) {
  return {
    padding: '6px 14px',
    border: 'none',
    borderRadius: '6px',
    background: type.value === t ? '#f59e0b' : '#eee',
    color: type.value === t ? '#fff' : '#222',
    cursor: 'pointer'
  }
}
function save(key, arr) {
  localStorage.setItem(key, JSON.stringify(arr))
}
function getList(key, defaultData) {
  const raw = localStorage.getItem(key)
  if (!raw) return defaultData
  try {
    const arr = JSON.parse(raw)
    return Array.isArray(arr) ? arr : defaultData
  } catch {
    return defaultData
  }
}

const defaultFood = [
  { province: '四川', title: '四川美食', img: '/food/sichuan.jpg', desc: '火锅、麻婆豆腐、水煮肉片、担担面，主打麻辣鲜香，味道浓烈过瘾。' },
  { province: '广东', title: '广东美食', img: '/food/guangdong.jpg', desc: '广式早茶、白切鸡、煲仔饭、老火靓汤，讲究原汁原味，清淡鲜美。' },
  { province: '山东', title: '山东美食', img: '/food/shandong.jpg', desc: '把子肉、煎饼卷大葱、九转大肠，风味醇厚，分量实在。' },
  { province: '湖南', title: '湖南美食', img: '/food/hunan.jpg', desc: '剁椒鱼头、辣椒炒肉、臭豆腐，香辣突出，下饭一绝。' },
  { province: '江苏', title: '江苏美食', img: '/food/jiangsu.jpg', desc: '松鼠桂鱼、鸭血粉丝汤、无锡酱排骨，口味偏甜，精致细腻。' },
  { province: '陕西', title: '陕西美食', img: '/food/shaanxi.jpg', desc: '肉夹馍、羊肉泡馍、油泼面，面食文化浓厚，朴实香浓。' }
]
const defaultIngredient = [
  { name: '白菜', category: '蔬菜', desc: '清甜多汁，水分充足，适合清炒、炖锅、涮火锅。' },
  { name: '胡萝卜', category: '蔬菜', desc: '富含胡萝卜素，可炒食、炖汤、凉拌，口感甘甜。' },
  { name: '菠菜', category: '蔬菜', desc: '含铁丰富，焯水后适合凉拌、煮汤。' },
  { name: '西兰花', category: '蔬菜', desc: '高纤维蔬菜，清炒、凉拌都很合适。' },
  { name: '土豆', category: '蔬菜', desc: '百搭食材，可红烧、油炸、炖煮。' },
  { name: '猪肉', category: '肉类', desc: '中餐常用肉食，适合红烧肉、小炒肉、饺子馅。' },
  { name: '牛肉', category: '肉类', desc: '高蛋白红肉，适合红烧、卤制、煎牛排。' },
  { name: '羊肉', category: '肉类', desc: '温补食材，适合羊肉汤、烤羊肉。' },
  { name: '鸡肉', category: '肉类', desc: '肉质细嫩，适合白切、炖汤、爆炒。' },
  { name: '鲈鱼', category: '水产', desc: '肉质细嫩少刺，清蒸最能保留鲜味。' },
  { name: '虾', category: '水产', desc: '高蛋白水产，适合白灼、油焖、蒜蓉粉丝虾。' },
  { name: '鲫鱼', category: '水产', desc: '适合熬奶白色鲜汤，家常炖汤常用。' },
  { name: '八角', category: '香辛料', desc: '卤菜、红烧增香常用香料。' },
  { name: '桂皮', category: '香辛料', desc: '自带甘甜香气，适合炖肉去腥增香。' },
  { name: '花椒', category: '香辛料', desc: '麻味来源，川菜常用香料。' },
  { name: '嫩豆腐', category: '豆制品', desc: '豆香柔和，适合煮汤、红烧。' },
  { name: '干张', category: '豆制品', desc: '薄豆腐皮，可卷菜、爆炒、涮火锅。' },
  { name: '腐竹', category: '豆制品', desc: '泡发后适合红烧、凉拌。' }
]
const defaultHomeCard = [
  { title: '四川·麻辣火锅', img: '/img/hotpot.jpg', desc: '四川代表美食，麻辣鲜香，汤底浓郁。' },
  { title: '广东·广式早茶', img: '/img/dimsum.jpg', desc: '点心丰富，讲究原汁原味。' },
  { title: '浙江·西湖醋鱼', img: '/img/fish.jpg', desc: '浙菜代表，酸甜开胃，口感鲜嫩。' }
]

const foodList = ref(getList('foodList', defaultFood))
const ingredientList = ref(getList('ingredientList', defaultIngredient))
const homeCardList = ref(getList('homeCardList', defaultHomeCard))

const form = ref({ province: '', title: '', img: '', desc: '' })
const ingForm = ref({ name: '', category: '蔬菜', desc: '' })
const homeForm = ref({ title: '', img: '', desc: '' })

function resetAll() {
  save('foodList', defaultFood)
  save('ingredientList', defaultIngredient)
  save('homeCardList', defaultHomeCard)
  foodList.value = defaultFood
  ingredientList.value = defaultIngredient
  homeCardList.value = defaultHomeCard
}

function addFood() {
  if (!form.value.title) return alert('请输入标题')
  foodList.value.push({ ...form.value })
  save('foodList', foodList.value)
  form.value = { province: '', title: '', img: '', desc: '' }
}
function delFood(idx) {
  if (confirm('确认删除？')) {
    foodList.value.splice(idx, 1)
    save('foodList', foodList.value)
    console.log('删除后数组：', foodList.value)
  }
}
function addIngredient() {
  if (!ingForm.value.name) return alert('请输入食材名称')
  ingredientList.value.push({ ...ingForm.value })
  save('ingredientList', ingredientList.value)
  ingForm.value = { name: '', category: '蔬菜', desc: '' }
}
function delIngredient(idx) {
  if (confirm('确认删除？')) {
    ingredientList.value.splice(idx, 1)
    save('ingredientList', ingredientList.value)
    console.log('删除后数组：', ingredientList.value)
  }
}
function addHomeCard() {
  if (!homeForm.value.title) return alert('请输入标题')
  homeCardList.value.push({ ...homeForm.value })
  save('homeCardList', homeCardList.value)
  homeForm.value = { title: '', img: '', desc: '' }
}
function delHomeCard(idx) {
  if (confirm('确认删除？')) {
    homeCardList.value.splice(idx, 1)
    save('homeCardList', homeCardList.value)
    console.log('删除后数组：', homeCardList.value)
  }
}
</script>
