import { createRouter, createWebHistory } from 'vue-router'
import Mc1 from '../components/Mc1.vue'
import Mc2 from '../components/Mc2.vue'
import Mc4 from '../components/Mc4.vue'

const routes = [
  { path: '/', redirect: '/mc1' },
  { path: '/mc1', name: 'mc1', component: Mc1 },
  { path: '/mc2', name: 'mc2', component: Mc2 },
  { path: '/mc4', name: 'mc4', component: Mc4 },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router
