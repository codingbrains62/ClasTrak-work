import { createRouter, createWebHistory } from 'vue-router'
import dashboard from '../pages/Dashboard.vue'

const routes = [
  {
    path: '/',
    name: 'dashboard',
    component: dashboard
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
