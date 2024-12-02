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
            :img-src="getImagePath(activity.image)"
            img-alt="Image de l'activité"
            img-top
            class="text-center h-100"
        >
          <p class="mb-2">{{ activity.description }}</p>
          <b-button
              :variant="activity.variant"
              class="custom-button"
              @click="goToActivity(activity.path)"
          >
            {{ activity.texteBouton }}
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
    getImagePath(image) {
      return require(`@/assets${image}`);
    }
  },
};
</script>

<style scoped>
img {
  float: left;
  width:  100%;
  height: 300px;
  object-fit: cover;
}
.b-card-img {
  width: 100%; /* Pleine largeur */
  height: 200px; /* Hauteur fixe */
  object-fit: cover; /* Remplit l'espace sans déformer */
}

/* Assure une hauteur uniforme pour toutes les cartes */
.b-card {
  display: flex;
  flex-direction: column;
  height: 100%;
}

/* Aligne le bouton en bas */
.custom-button {
  margin-top: auto;
  width: 100%; /* Assure un bouton plein largeur */
  align-self: end;
}
</style>
