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
      <li class="nav-item">
        <a class="nav-link" :class="{ active: activeTab === 'charts' }" @click="activeTab = 'charts'">Statistiques</a>
      </li>
      <li class="nav-item">
        <a class="nav-link" :class="{ active: activeTab === 'newsletter' }" @click="activeTab = 'newsletter'">Newsletter</a>
      </li>
      <li class="nav-item">
        <a class="nav-link" :class="{ active: activeTab === 'faq' }" @click="activeTab = 'faq'">F.A.Q</a>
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
      <AdminDefilerInscription />
    </div>

    <!-- Onglet Carte -->
    <div v-if="activeTab === 'map'">
      <MapAdmin />
    </div>

    <div v-if="activeTab === 'presta'">
      <PrestataireAdmin />
      <GestionPresta/>

    </div>

    <div v-if="activeTab === 'charts'">
      <AdminChartsView />
    </div>

    <div v-if="activeTab === 'newsletter'">
      <AdminNewsletter/>
    </div>

    <div v-if="activeTab === 'faq'">
      <AdminFAQ/>
    </div>
  </div>
</template>

<script>
import { getAdminData } from "@/services/services";
import MapAdmin from "@/components/MapAdmin.vue";
import PrestataireAdmin from "@/components/AdminPrestataireInscription.vue";
import AdminDefilerInscription from "@/components/AdminDefilerInscription.vue";
import GestionPresta from "@/components/AdminPrestaGestion.vue"
import AdminChartsView from "@/components/AdminChartsView.vue";
import AdminNewsletter from "@/components/AdminNewsletter.vue";
import AdminFAQ from "@/components/AdminFAQ.vue";

export default {
  name: "AdminView",
  components: {
    AdminChartsView,
    MapAdmin,
    PrestataireAdmin,
    AdminDefilerInscription,
    GestionPresta,
    AdminNewsletter,
    AdminFAQ
  },
  data() {
    return {
      activeTab: "users",
      users: [],
      events: [],
    };
  },
  methods: {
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
  }
};
</script>

<style scoped>

</style>