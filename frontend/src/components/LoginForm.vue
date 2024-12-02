<template>
  <div>
    <form @submit.prevent="login({username, password})">
      <div>
        <label for="username">Nom d'utilisateur:</label>
        <input type="text" v-model="username" required/>
      </div>
      <div>
        <label for="password">Mot de passe:</label>
        <input type="password" v-model="password" required/>
      </div>
      <button @click="login({username, password})" type="submit">Se connecter</button>
    </form>
  </div>
</template>

<script>
import {mapActions} from 'vuex';

export default {
  data() {
    return {
      username: '',
      password: ''
    };
  },
  methods: {
    ...mapActions(['login'])
  }
};
</script>
