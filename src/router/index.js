import { createRouter, createWebHistory } from 'vue-router'
import Mc1 from '../components/Mc1.vue'
import Mc2 from '../components/Mc2.vue'
import Mc3 from '../components/Mc3.vue'

const routes = [
  { path: '/', redirect: '/mc1' },
  { path: '/mc1', name: 'mc1', component: Mc1 },
  { path: '/mc2', name: 'mc2', component: Mc2 },
  { path: '/mc3', name: 'mc3', component: Mc3 },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router
