<template>
  <b-container class="mt-4">
    <h1 class="text-center mb-4">Liste des activités</h1>
    <b-row>
      <b-col
          v-for="(activity, index) in activities"
          :key="index"
          cols="12"
          md="6"
          lg="4"
          class="mb-4"
      >
        <b-card
            :title="activity.title"
            :img-src="activity.image"
            img-alt="Image de l'activité"
            img-top
            class="text-center h-100"
        >
          <p class="mb-2">{{ activity.description }}</p>
          <b-button
              :variant="activity.variant"
              class="w-100"
              @click="goToActivity(activity.path)"
          >
            S'inscrire
          </b-button>
        </b-card>
      </b-col>
    </b-row>
    <hr>
    <router-view></router-view>
  </b-container>

</template>


<script>
import activitiesData from '@/assets/ActiviteData.json'
export default {
  name: 'ActivitiesView',
  data() {
    return {
      activities: activitiesData, // Charger les données dans une propriété data
    };
  },
  methods: {
    goToActivity(path) {
      this.$router.push(path); // Redirige vers la route spécifiée
    },
  },
};
</script>

<style scoped>
h1 {
  font-weight: bold;
}
</style>
