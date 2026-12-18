import { ref, watch } from 'vue'

const defaultList = [
  {
    province:'四川',
    title:'四川美食',
    desc:'火锅、麻婆豆腐、水煮肉片、担担面，主打麻辣鲜香，味道浓烈过瘾。'
  },
  {
    province:'广东',
    title:'广东美食',
    desc:'广式早茶、白切鸡、煲仔饭、老火靓汤，讲究原汁原味，清淡鲜美。'
  }
]

function loadFoods(){
  const str = localStorage.getItem('foodList')
  try {
    return str ? JSON.parse(str) : defaultList
  }catch {
    return defaultList
  }
}

const foodList = ref(loadFoods())

watch(foodList, (val)=>{
  localStorage.setItem('foodList', JSON.stringify(val))
}, {deep:true})

export function useFoodList(){
  return foodList
}