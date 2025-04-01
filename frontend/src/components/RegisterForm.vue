<template>
  <div class="container">
    <div class="auth-form">
      <h1>Inscription</h1>
      <form @submit.prevent="handleRegister">
        <div class="form-group">
          <label for="lastName">Nom :</label>
          <input
              id="lastName"
              type="text"
              v-model="form.lastName"
              class="form-control"
              placeholder="Entrez votre nom"
              required
          />
        </div>
        <div class="form-group">
          <label for="firstName">Prénom :</label>
          <input
              id="firstName"
              type="text"
              v-model="form.firstName"
              class="form-control"
              placeholder="Entrez votre login"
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
      </form>
    </div>
  </div>
</template>
<script>
import {signUpFromAPI} from "@/services/auth.service";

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
        lastName: "",
        firstName: "",
        password: '',
        email: '',
      }
    }
  },
  methods: {
    async handleRegister() {
      console.log('register');
      console.log(this.form);
      await signUpFromAPI(this.form)
      //this.onRegisterSuccess('login');
    },
  },
}
</script>
