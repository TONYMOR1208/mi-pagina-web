<template>
  <div class="profile-container">
    <h2>Perfil de Usuario</h2>

    <div v-if="usuario">
      <p><strong>Nombres:</strong> {{ usuario.nombres }}</p>
      <p><strong>Apellidos:</strong> {{ usuario.apellidos }}</p>
      <p><strong>Email:</strong> {{ usuario.email }}</p>
      <p><strong>Rol:</strong> {{ usuario.rol }}</p>

      <button @click="cerrarSesion">Cerrar Sesión</button>
    </div>

    <p v-if="errorMessage" class="error">{{ errorMessage }}</p>
  </div>
</template>

<script>
import axios from "axios";

export default {
  data() {
    return {
      usuario: null,
      errorMessage: ""
    };
  },
  mounted() {
    this.obtenerPerfil();
  },
  methods: {
    async obtenerPerfil() {
      this.errorMessage = "";
      try {
        const response = await axios.get(
          "http://127.0.0.1:8000/SGPC_FCVT/perfil/",
          { withCredentials: true }
        );
        this.usuario = response.data;
      } catch (error) {
        this.errorMessage = "No se pudo cargar el perfil. Por favor inicia sesión.";
        this.$router.push("/login"); // Redirigir si no está autenticado
      }
    },
    async cerrarSesion() {
      try {
        await axios.post(
          "http://127.0.0.1:8000/SGPC_FCVT/logout/",
          {},
          { withCredentials: true }
        );
        this.usuario = null;
        this.$router.push("/login");
      } catch (error) {
        this.errorMessage = "No se pudo cerrar sesión correctamente.";
      }
    }
  }
};
</script>

<style scoped>
.profile-container {
  max-width: 500px;
  margin: 40px auto;
  padding: 20px;
  border: 1px solid #ddd;
  border-radius: 8px;
  background: #fefefe;
}
h2 {
  text-align: center;
  margin-bottom: 20px;
}
p {
  font-size: 1em;
  margin: 10px 0;
}
button {
  padding: 10px 15px;
  background: #dc3545;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}
button:hover {
  background: #b02a37;
}
.error {
  color: red;
  margin-top: 10px;
  font-size: 0.9em;
  text-align: center;
}
</style>
