<template>
  <div class="container">
    <div class="auth-form">
      <h1>Inscription</h1>
      <form @submit.prevent="handleRegister">
        <div class="form-group">
          <label for="name">Nom :</label>
          <input
              id="name"
              type="text"
              v-model="form.name"
              class="form-control"
              placeholder="Entrez votre nom"
              required
          />
        </div>
        <div class="form-group">
          <label for="login">Login :</label>
          <input
              id="login"
              type="text"
              v-model="form.login"
              class="form-control"
              placeholder="Entrez votre login"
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
        <div class="form-group">
          <label for="email">Email :</label>
          <input
              id="email"
              type="email"
              v-model="form.email"
              class="form-control"
              placeholder="Entrez votre email"
              required
          />
        </div>
        <button type="submit" class="btn btn-primary">Se connecter</button>
      </form>
    </div>
  </div>
</template>
<script>
import {register} from "@/services/services";

export default {
  name: 'RegisterForm',
  props: {
    onRegisterSuccess: {
      type: Function,
      required: true,
    }
  },
  data() {
    return {
      form: {
        name:'',
        login: '',
        email: '',
        password: '',
      }
    }
  },
  methods: {
    async handleRegister() {
      console.log('register');
      await register(this.form);
      this.onRegisterSuccess('login');
    },
  },
}
</script>
