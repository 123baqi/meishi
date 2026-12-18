<template>
  <div style="padding:24px;">
    <h2>食材百科库</h2>
    <p style="color:#666;margin-bottom:16px;">了解各类食材特性、吃法与营养小知识</p>
    <div style="display:flex;gap:10px;margin-bottom:20px;">
      <button v-for="cate in categorys" @click="activeCate = cate"
        :style="{padding:'6px 14px',border:'none',borderRadius:'20px',background:activeCate===cate?'#ff9800':'#eee',color:activeCate===cate?'#fff':'#333'}">
        {{ cate }}
      </button>
    </div>
    <div style="display:flex;gap:18px;flex-wrap:wrap;">
      <div
        v-for="(item,index) in filterIngredient"
        :key="index"
        style="width:220px;border:1px solid #eee;padding:14px;border-radius:12px;"
      >
        <h3 style="margin:0;">{{ item.name }}</h3>
        <p style="color:orange;margin:4px 0;font-size:14px;">分类：{{ item.category }}</p>
        <p style="font-size:14px;line-height:1.5;">{{ item.desc }}</p>
      </div>
    </div>
  </div>
</template>
<script setup>
import { ref, computed } from 'vue'
const categorys = ['全部','蔬菜','肉类','水产','香辛料','豆制品']
const activeCate = ref('全部')
const defaultIngredient = [
  {name:'白菜',category:'蔬菜',desc:'清甜多汁，水分充足，适合清炒、炖锅、涮火锅，四季常见家常菜食材。'},
  {name:'胡萝卜',category:'蔬菜',desc:'富含胡萝卜素，可炒食、炖汤、凉拌，口感甘甜。'},
  {name:'菠菜',category:'蔬菜',desc:'含铁丰富，焯水去除草酸，适合凉拌、煮汤。'},
  {name:'西兰花',category:'蔬菜',desc:'高纤维蔬菜，清炒、焯水凉拌都很合适，营养均衡。'},
  {name:'土豆',category:'蔬菜',desc:'百搭蔬菜，可红烧、油炸、炖煮，做法繁多。'},
  {name:'猪肉',category:'肉类',desc:'中餐最常用肉食，肥瘦皆宜，可以做红烧肉、小炒肉、饺子馅。'},
  {name:'牛肉',category:'肉类',desc:'高蛋白红肉，适合红烧、卤制、煎牛排，肉质紧实。'},
  {name:'羊肉',category:'肉类',desc:'温补食材，秋冬热门，适合羊肉汤、烤羊肉。'},
  {name:'鸡肉',category:'肉类',desc:'肉质细嫩低脂，白切、炖汤、爆炒都美味。'},
  {name:'鲈鱼',category:'水产',desc:'肉质细嫩少刺，清蒸最能保留鲜味，宴席常用鱼。'},
  {name:'虾',category:'水产',desc:'高蛋白水产，白灼、油焖、蒜蓉粉丝虾广受喜爱。'},
  {name:'鲫鱼',category:'水产',desc:'很适合熬奶白色鲜汤，家常炖汤首选。'},
  {name:'八角',category:'香辛料',desc:'卤菜、红烧增香核心香料，香味浓郁厚重。'},
  {name:'桂皮',category:'香辛料',desc:'自带甘甜香气，炖煮肉类时加入，去腥增香。'},
  {name:'花椒',category:'香辛料',desc:'麻味来源，川菜必备，做水煮菜、麻辣菜。'},
  {name:'嫩豆腐',category:'豆制品',desc:'豆香柔和，适合煮汤、红烧豆腐，口感滑嫩。'},
  {name:'干张',category:'豆制品',desc:'薄豆腐皮，可以卷菜、爆炒、涮火锅。'},
  {name:'腐竹',category:'豆制品',desc:'晒干豆制品，泡发后红烧、凉拌风味十足。'}
]
function getList(key, defaultData){
  const raw = localStorage.getItem(key)
  if(!raw) return defaultData
  try{
    const arr = JSON.parse(raw)
    return Array.isArray(arr) ? arr : defaultData
  }catch{
    return defaultData
  }
}
const ingredientList = ref(getList('ingredientList', defaultIngredient))
const filterIngredient = computed(()=>{
  if(activeCate.value === '全部') return ingredientList.value
  return ingredientList.value.filter(i=>i.category === activeCate.value)
})
</script>
