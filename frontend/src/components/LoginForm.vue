<template>
  <div class="container">
    <div class="auth-form">
      <h1>Connexion</h1>
      <form @submit.prevent="handleLogin">
        <div class="form-group">
          <label for="email">Email :</label>
          <input
              id="email"
              type="text"
              v-model="form.email"
              class="form-control"
              placeholder="Entrez votre email"
              required
          />
        </div>
        <div class="form-group">
          <label for="password">Mot de passe :</label>
          <input
              id="password"
              type="password"
              v-model="form.password"
              class="form-control"
              placeholder="Entrez votre mot de passe"
              required
          />
        </div>
        <button type="submit" class="btn btn-primary">Se connecter</button>
        <p v-if="errorMessage" class="error-message">{{ errorMessage }}</p>
      </form>
    </div>
  </div>
</template>

<script>
import {mapActions} from "vuex"
import { loginFromAPI } from "@/services/auth.service";
import axios from "axios";

export default {
  name: "LoginForm",
  data() {
    return {
      form: {
        email: '',
        password: '',
      },
      errorMessage: ""
    }
  },
  methods: {
    ...mapActions(['fetchUser']),
    async handleLogin() {
      this.errorMessage = "";
      console.log("form", this.form)
      const response = await loginFromAPI(this.form.email, this.form.password);

      if (response && response.accessToken) {
        localStorage.setItem("accessToken", response.accessToken);
        localStorage.setItem("refreshToken", response.refreshToken);

        axios.defaults.headers.common["Authorization"] = `Bearer ${response.accessToken}`;


        await this.fetchUser();
        await this.$router.push('/account/profile');
      } else {
        this.errorMessage = "Échec de la connexion. Vérifiez vos identifiants.";
      }
    },
  }
};
</script>
<style scoped>
.container {
  max-width: 500px;
  margin: 100px auto;
  padding: 20px;
  border: 1px solid #ccc;
  border-radius: 8px;
  background-color: #fff;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
}

.container h1 {
  text-align: center;
  margin-bottom: 20px;
  font-size: 1.8em;
  color: #333;
}

.b-form-input {
  width: 100%;
  padding: 10px;
  margin-bottom: 20px;
  border: 1px solid #ccc;
  border-radius: 4px;
  background-color: #f9f9f9;
  font-size: 16px;
  color: #333;
  box-shadow: none;
}

.b-form-input::placeholder {
  color: #aaa;
  font-style: italic;
}

.b-form-input:focus {
  outline: none;
  border-color: #007bff;
  box-shadow: 0 0 5px rgba(0, 123, 255, 0.5);
}

.b-button {
  display: inline-block;
  width: 48%;
  padding: 10px;
  margin-right: 2%;
  font-size: 16px;
  font-weight: bold;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  text-align: center;
}

.b-button:last-child {
  margin-right: 0;
}

.b-button[type="submit"] {
  background-color: #007bff;
}

.b-button[type="submit"]:hover {
  background-color: #0056b3;
}

.b-button[type="reset"] {
  background-color: #dc3545;
}

.b-button[type="reset"]:hover {
  background-color: #c82333;
}
</style>