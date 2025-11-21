<template>
  <div class="form-container">
    <h2>Registro de Usuario</h2>
    <form @submit.prevent="registrarUsuario">
      <div class="form-group">
        <label>Nombres</label>
        <input v-model="nombres" type="text" required />
        <small class="error">{{ errors.nombres }}</small>
      </div>

      <div class="form-group">
        <label>Apellidos</label>
        <input v-model="apellidos" type="text" required />
        <small class="error">{{ errors.apellidos }}</small>
      </div>

      <div class="form-group">
        <label>Email institucional (@uleam.edu.ec)</label>
        <input v-model="email" type="email" required />
        <small class="error">{{ errors.email }}</small>
      </div>

      <div class="form-group">
        <label>Rol</label>
        <select v-model="rol" required>
          <option disabled value="">Selecciona un rol</option>
          <option value="profesor">Profesor</option>
          <option value="administrador">Administrador</option>
        </select>
        <small class="error">{{ errors.rol }}</small>
      </div>

      <div class="form-group">
        <label>Contraseña</label>
        <input v-model="password" type="password" required />
        <small class="error">{{ errors.password }}</small>
      </div>

      <button type="submit">Registrarse</button>
    </form>

    <p class="success">{{ successMessage }}</p>
  </div>
</template>

<script>
import axios from "axios";

export default {
  data() {
    return {
      nombres: "",
      apellidos: "",
      email: "",
      rol: "",
      password: "",
      errors: {},
      successMessage: ""
    };
  },
  methods: {
    async registrarUsuario() {
      this.errors = {};
      this.successMessage = "";
      try {
        const response = await axios.post(
          "http://127.0.0.1:8000/SGPC_FCVT/registro/",
          {
            nombres: this.nombres,
            apellidos: this.apellidos,
            email: this.email,
            rol: this.rol,
            password: this.password
          },
          { withCredentials: true }
        );

        this.successMessage = response.data.message;

        // Limpiar campos
        this.nombres = this.apellidos = this.email = this.rol = this.password = "";

        // 🔹 Redirigir al login después de 1 segundo
        setTimeout(() => {
          this.$router.push("/login");
        }, 1000);

      } catch (error) {
        if (error.response && error.response.data) {
          this.errors = error.response.data;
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
input, select {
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
  font-size: 0.85em;
}
.success {
  color: green;
  margin-top: 10px;
}
</style>
