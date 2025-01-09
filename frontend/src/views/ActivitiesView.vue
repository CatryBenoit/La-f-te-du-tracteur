<template>
  <b-container class="mt-4">
    <h1 class="text-center mb-4">Liste des activités</h1>
    <b-row>
      <b-col
          v-for="(activite, index) in activites"
          :key="index"
          cols="12"
          md="6"
          lg="4"
          class="mb-4"
      >
        <b-card
            :title="activite.nom"
            :img-src="getImagePath(activite.image)"
            img-alt="Image de l'activité"
            img-top
            class="text-center h-100"
        >
          <p class="mb-2">{{ activite.description }}</p>
          <b-button
              variant="success"
              class="custom-button"
              @click="goToActivity(activite.path)"
          >
            {{ activite.texteBouton }}
          </b-button>
        </b-card>
      </b-col>




    </b-row>
    <hr>
    <router-view></router-view>
  </b-container>

</template>


<script>
import services from '../services/services.js';

export default {
  name: 'ActivitiesView',
  created() {
    this.setData(); // Chargement initial des données
  },
  data() {
    return {
      activites: []
    };
  },
  methods: {
    async setData() {
      this.activites = await services.getAlltypesactivite();
    },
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

/* Aligne le bouton en bas */
.custom-button {
  margin-top: auto;
  width: 100%; /* Assure un bouton plein largeur */
  align-self: end;
}
</style>
