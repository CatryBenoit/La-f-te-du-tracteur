<template>
  <b-container class="mt-4">
    <h1 class="text-center mb-4">{{ $t('providers.title') }}</h1>
    <b-row>
      <b-col
          v-for="(provider, index) in providers"
          :key="index"
          cols="12"
          md="6"
          lg="4"
          class="mb-4"
      >
        <b-card
            :title="provider.title"
            :img-src="provider.imageUrl"
            :img-alt="$t('providers.card.imageAlt')"
            img-top
            class="text-center h-100 card-clickable"
            @click="goToProvider(provider.id)"
        >
          <p class="mb-2">{{ provider.description }}</p>
          <b-button variant="primary" class="mt-2">
            {{ $t('providers.card.viewDetails') }}
          </b-button>
        </b-card>
      </b-col>
    </b-row>
  </b-container>
</template>

<script>
import { mapState, mapActions } from "vuex";

export default {
  name: "ProvidersView",
  computed: {
    ...mapState(["providers"]), // Récupère la liste des prestataires depuis Vuex
  },
  methods: {
    ...mapActions(["fetchProviders"]), // Action Vuex pour récupérer les prestataires
    goToProvider(id) {
      this.$router.push(`/provider/${id}`); // Redirige vers la page du prestataire
    },
  },
  created() {
    this.fetchProviders(); // Charge les prestataires dès l'affichage de la page
  },
};
</script>

<style scoped>
img {
  width: 100%;
  height: 300px;
  object-fit: cover;
}

.b-card {
  display: flex;
  flex-direction: column;
  height: 100%;
  cursor: pointer; /* Rend la carte cliquable */
  transition: transform 0.2s ease-in-out;
}

.b-card:hover {
  transform: scale(1.03);
}
</style>
