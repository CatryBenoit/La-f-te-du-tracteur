<template>
  <div class="container">
    <h1 class="my-4">{{ provider.title }}</h1>
    <p class="mb-4">{{ provider.description }}</p>

    <h2>Activités disponibles</h2>
    <div v-if="provider.activities.length">
      <table class="table table-bordered">
        <thead>
        <tr>
          <th scope="col">Titre</th>
          <th scope="col">Description</th>
          <th scope="col">Horaires</th>
          <th scope="col">Action</th>
        </tr>
        </thead>
        <tbody>
        <tr v-for="(activity, index) in provider.activities" :key="index">
          <td>{{ activity.title }}</td>
          <td>{{ activity.description }}</td>
          <td>
            <ul>
              <li v-for="(schedule, sIndex) in activity.schedules" :key="sIndex">
                {{ formatDate(schedule.start_time) }} - {{ formatDate(schedule.end_time) }}
              </li>
            </ul>
          </td>
          <td>
            <button class="btn btn-outline-primary" @click="registerForActivity(activity.id)">
              S'inscrire
            </button>
          </td>
        </tr>
        </tbody>
      </table>
    </div>
    <div v-else>
      <p>Aucune activité disponible pour le moment.</p>
    </div>
  </div>
</template>

<script>
import { mapActions } from "vuex";
import { getPublicProviderDetails } from "@/services/services";

export default {
  name: "PublicProviderView",
  data() {
    return {
      provider: {
        name: "",
        description: "",
        activities: [],
      },
    };
  },
  methods: {
    ...mapActions(["fetchProviderDetails", "registerForActivityAction"]),
    async loadProviderData() {
      try {
        const providerId = parseInt(this.$route.params.id);
        const response = await getPublicProviderDetails(providerId);
        if (response.error === 0) {
          this.provider = response.data.provider; // Assurez-vous d'utiliser la clé correcte
        } else {
          console.error("Erreur API :", response.data);
          alert("Impossible de charger les données du prestataire.");
        }
      } catch (error) {
        console.error("Erreur lors du chargement des données du prestataire :", error);
        alert("Une erreur est survenue.");
      }
    },
    formatDate(dateString) {
      const options = {
        year: "numeric",
        month: "short",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      };
      return new Date(dateString).toLocaleString("fr-FR", options);
    },
    async registerForActivity(activityId) {
      try {
        await this.registerForActivityAction(activityId);
        alert("Inscription réussie !");
      } catch (error) {
        console.error("Erreur lors de l'inscription :", error);
        alert("Une erreur est survenue lors de l'inscription.");
      }
    },
  },
  created() {
    this.loadProviderData();
  },
};
</script>

<style scoped>
/* Ajoutez des styles personnalisés si nécessaire */
</style>
