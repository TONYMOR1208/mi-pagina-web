<template>
  <div class="form-container">
    <h2>Inicio de Sesión</h2>
    <form @submit.prevent="iniciarSesion">
      <div class="form-group">
        <label>Email</label>
        <input v-model="email" type="email" required />
      </div>

      <div class="form-group">
        <label>Contraseña</label>
        <input v-model="password" type="password" required />
      </div>

      <button type="submit">Iniciar Sesión</button>
    </form>

    <p class="error">{{ errorMessage }}</p>
  </div>
</template>

<script>
import axios from "axios";

export default {
  data() {
    return {
      email: "",
      password: "",
      errorMessage: ""
    };
  },
  methods: {
    async iniciarSesion() {
      this.errorMessage = "";
      try {
        const response = await axios.post(
          "http://127.0.0.1:8000/SGPC_FCVT/login/",
          {
            email: this.email,
            password: this.password
          },
          { withCredentials: true } // Muy importante para enviar cookies
        );

        // Limpiar campos
        this.email = this.password = "";

        // Redirigir al perfil del usuario
        this.$router.push("/perfil");

      } catch (error) {
        if (error.response && error.response.data) {
          this.errorMessage = error.response.data.detail || "Error al iniciar sesión";
        }
      }
    }
  }
};
</script>

<style scoped>
.form-container {
  max-width: 400px;
  margin: 30px auto;
  padding: 20px;
  border: 1px solid #ddd;
  border-radius: 8px;
  background: #f9f9f9;
}
.form-group {
  margin-bottom: 15px;
}
label {
  display: block;
  margin-bottom: 5px;
  font-weight: bold;
}
input {
  width: 100%;
  padding: 8px;
  border-radius: 4px;
  border: 1px solid #ccc;
}
button {
  padding: 10px 15px;
  background: #007bff;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}
button:hover {
  background: #0056b3;
}
.error {
  color: red;
  margin-top: 10px;
  font-size: 0.85em;
}
</style>
