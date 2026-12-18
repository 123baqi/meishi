import { defineStore } from 'pinia'
export const useFoodStore = defineStore('food', {
  state: () => ({
    currentProvince: '四川',
    currentTab: 1,
    foodList: [
      { id:1,name:'四川',desc:'麻辣鲜香，川菜代表' },
      { id:2,name:'广东',desc:'清鲜，粤菜早茶' },
      { id:3,name:'浙江',desc:'江南清淡，浙菜' },
      { id:4,name:'山东',desc:'鲁菜，咸鲜醇厚' },
    ],
    ingredientList:[
      {id:1,name:'花椒',type:'香辛料',origin:'四川',use:'增香麻辣'},
      {id:2,name:'生蚝',type:'水产',origin:'广东',use:'清蒸烧烤'}
    ]
  }),
  actions:{
    setProvince(name){
      this.currentProvince = name
    }
  }
})