import { createRouter, createWebHistory } from 'vue-router'
import Login from '@/views/Login.vue'
import Home from '@/views/Home.vue'
import FoodProvince from '@/views/FoodProvince.vue'
import FoodIngredient from '@/views/FoodIngredient.vue'
import AiFood from '@/views/AiFood.vue'
import FoodAbout from '@/views/FoodAbout.vue'
import FoodManage from '@/views/FoodManage.vue'

const routes = [
  {
    path: '/login',
    name: 'Login',
    component: Login
  },
  {
    path: '/',
    name: 'Home',
    component: Home
  },
  {
    path: '/food',
    component: FoodProvince
  },
  {
    path: '/ingredient',
    component: FoodIngredient
  },
  {
    path: '/ai',
    component: AiFood
  },
  {
    path: '/about',
    component: FoodAbout
  },
  {
    path: '/food-manage',
    component: FoodManage
  }
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes
})

router.beforeEach((to, from, next) => {
  const token = localStorage.getItem('token')
  const userStr = localStorage.getItem('userInfo')
  const userInfo = userStr ? JSON.parse(userStr) : null

  if(to.path === '/login'){
    next()
  }else{
    if(!token){
      next('/login')
    }else{
      if(to.path === '/food-manage' && !userInfo?.isManager){
        alert('你没有管理权限！')
        next('/')
      }else{
        next()
      }
    }
  }
})

export default router
