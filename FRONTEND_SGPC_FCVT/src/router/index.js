import { createRouter, createWebHistory } from 'vue-router'
import Registro from '../components/Registro.vue'
import Login from '../components/Login.vue'
import Perfil from '../components/Perfil.vue'
import Logout from '../components/Logout.vue'

const routes = [
  { path: '/', redirect: '/login' },
  { path: '/login', component: Login },
  { path: '/registro', component: Registro },
  { path: '/perfil', component: Perfil },
  { path: '/logout', component: Logout },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router
