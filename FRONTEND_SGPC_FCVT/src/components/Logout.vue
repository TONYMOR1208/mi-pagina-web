<template>
  <div class="logout-container">
    <h2>Cerrando sesión...</h2>
  </div>
</template>

<script setup>
import axios from 'axios'
import { onMounted } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

onMounted(async () => {
  try {
    await axios.post('http://127.0.0.1:8000/SGPC_FCVT/logout/', {}, { withCredentials: true })
  } finally {
    router.push('/login')
  }
})
</script>

<style scoped>
@import '../assets/style.css';
</style>
