<template>
  <div>
    <h1>Admin</h1>
    <ul class="nav nav-tabs">
      <li class="nav-item">
        <a class="nav-link" :class="{ active: activeTab === 'users' }" @click="activeTab = 'users'">Utilisateurs</a>
      </li>
      <li class="nav-item">
        <a class="nav-link" :class="{ active: activeTab === 'providers' }" @click="activeTab = 'providers'">Prestataires</a>
      </li>
    </ul>
  </div>
</template>
<script>
export default {
  name: "AdminView",
  data() {
    return {
      activeTab: 'users', // Onglet actif par défaut
    };
  },
  methods: {
    
  },
}
</script>
<style scoped>

</style>