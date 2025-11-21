<template>
  <div id="app">
    <!-- Aquí se mostrará el componente según la ruta -->
    <router-view />
  </div>
</template>

<script>
export default {
  name: "App",
};
</script>

<style>
body {
  margin: 0;
  font-family: 'Segoe UI', sans-serif;
  background-color: #f4f6f8;
}
</style>
