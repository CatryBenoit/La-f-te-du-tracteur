<template>
  <div>
    <br>
    <br>
    <h1>Admin</h1>
    <ul class="nav nav-tabs">
      <li class="nav-item">
        <a class="nav-link" :class="{ active: activeTab === 'data' }" @click="activeTab = 'data'">Données</a>
      </li>
      <li class="nav-item">
        <a class="nav-link" :class="{ active: activeTab === 'map' }" @click="activeTab = 'map'">Map</a>
      </li>
    </ul>

    <div v-if="activeTab === 'users'" class="mt-4">
      <h2>Liste des utilisateurs</h2>
      <ul>
        <li v-for="(user, index) in users" :key="index">
          {{ user.name }} ({{ user.email }})
        </li>
      </ul>

      <h2>Liste des événements</h2>
      <ul>
        <li v-for="(event, index) in events" :key="index">
          {{ event.title }} - {{ event.date }}
        </li>
      </ul>
    </div>

    <div v-if="activeTab === 'map'">
      <MapAdmin />
    </div>
  </div>
</template>
<script>
import { getAdminData } from "@/services/services";
import MapAdmin from "@/components/MapAdmin.vue";

export default {
  name: "AdminView",
  components: {
    MapAdmin,
  },
  data() {
    return {
      activeTab: "users", // Onglet actif par défaut
      users: [], // Tableau pour les utilisateurs
      events: [], // Tableau pour les événements
    };
  },
  methods: {
    async loadAdminData() {
      try {
        const adminData = await getAdminData();
// Charger les données dans les tableaux
        this.users = adminData.users || [];
        this.events = adminData.event || [];
      } catch (error) {
        console.error("Erreur lors du chargement des données administratives :", error);
        alert("Impossible de charger les données administratives.");
      }
    },
  },
  created() {
    this.loadAdminData(); // Charger les données lorsque le composant est créé
  },
};
</script>

<style scoped>
/* Ajoutez des styles personnalisés si nécessaire */
</style>