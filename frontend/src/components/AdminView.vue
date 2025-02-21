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
        <a class="nav-link" :class="{ active: activeTab === 'parade' }" @click="activeTab = 'parade'">Inscriptions Défilé</a>
      </li>
      <li class="nav-item">
        <a class="nav-link" :class="{ active: activeTab === 'map' }" @click="activeTab = 'map'">Map</a>
      </li>
      <li class="nav-item">
        <a class="nav-link" :class="{ active: activeTab === 'presta' }" @click="activeTab = 'presta'">Prestataire</a>
      </li>
    </ul>

    <!-- Onglet Liste des Utilisateurs et Événements -->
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

    <!-- Onglet Demandes d'Inscriptions au Défilé -->
    <div v-if="activeTab === 'parade'" class="mt-4">
      <h2>Demandes d'inscription au défilé</h2>
      <ul v-if="inscriptionsDefiler.length">
        <li v-for="(registration, index) in inscriptionsDefiler" :key="index">
          <strong>{{ registration.firstName }} {{ registration.lastName }}</strong> -
          {{ registration.email }} -
          Tracteur : {{ registration.tractorModel }}
        </li>
      </ul>
      <p v-else>Aucune demande d'inscription au défilé pour l'instant.</p>
    </div>

    <!-- Onglet Carte -->
    <div v-if="activeTab === 'map'">
      <MapAdmin />
    </div>
    <div v-if="activeTab === 'presta'">
      <PrestataireAdmin />
    </div>
  </div>
</template>
<script>
import { getAdminData } from "@/services/services";
import MapAdmin from "@/components/MapAdmin.vue";
import PrestataireAdmin from "@/components/AdminPrestataireInscription.vue";
import dataController from "@/datasource/dataController";

export default {
  name: "AdminView",
  components: {
    MapAdmin,
    PrestataireAdmin
  },
  data() {
    return {
      activeTab: "users",
      users: [],
      events: [],
      inscriptionsDefiler: [], // Liste des demandes d'inscription au défilé
    };
  },
  methods: {
    async fetchInscriptions() {
      const response = await dataController.getAllInscriptionsDefiler();
      if (response.error === 0) {
        this.inscriptionsDefiler = response.data;
      } else {
        alert("Erreur lors du chargement des inscriptions.");
      }
    },
    async loadAdminData() {
      try {
        const adminData = await getAdminData();
        this.users = adminData.users || [];
        this.events = adminData.event || [];
      } catch (error) {
        console.error("Erreur lors du chargement des données administratives :", error);
        alert("Impossible de charger les données administratives.");
      }
    },
  },
  created() {
    this.loadAdminData();
  },
  mounted() {
    this.fetchInscriptions();
  }
};
</script>

<style scoped>
/* à ajouter plus tard */
</style>