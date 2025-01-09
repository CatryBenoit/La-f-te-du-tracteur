<template>
  <div>
    <h1>Login</h1>
    <ul class="nav nav-tabs">
      <li class="nav-item">
        <a class="nav-link" :class="{ active: activeTab === 'login' }" @click="activeTab = 'login'"
        >Connexion</a>
      </li>
      <li class="nav-item">
        <a class="nav-link" :class="{ active: activeTab === 'register' }" @click="activeTab = 'register'">Inscription</a>
      </li>
    </ul>

    <!-- Affiche le formulaire correspondant -->
    <div class="form-container">
      <LoginForm v-if="activeTab === 'login'" />
      <RegisterForm v-if="activeTab === 'register'" :onRegisterSuccess="switchTab" />
    </div>
  </div>
</template>

<script>
import LoginForm from '@/components/LoginForm.vue';
import RegisterForm from "@/components/RegisterForm.vue";

export default {
  name: 'AuthView',
  components: {
    LoginForm,
    RegisterForm
  },
  data() {
    return {
      activeTab: 'login', // Par défaut, l'onglet "login" est actif
    };
  },
  methods: {
    switchTab(tabName) {
      this.activeTab = tabName;
    },
  },
};
</script>
