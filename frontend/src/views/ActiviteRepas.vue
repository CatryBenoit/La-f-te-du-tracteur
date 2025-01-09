<template>
  <div class="container">
    <h1>Menu de la fête du tracteur</h1>
    <div class="row">
      <div
          v-for="meal in repas"
          :key="meal.id"
          class="col-md-4 mb-4"
      >
        <b-card
            :title="meal.name"
            :img-src= "getImagePath(meal.image)"
            :img-alt="meal.name"
            img-top
            class="text-center h-100"
        >
          <p class="card-text">{{ meal.description }}</p>
          <p><strong>Prix:</strong> {{ meal.price.toFixed(2) }} €</p>
          <b-button class="boutton" variant="primary" block @click="placeOrder(meal)">Commander</b-button>
        </b-card>
      </div>
    </div>
    <!-- Modale pour afficher les détails de la commande -->
    <b-modal
        id="order-modal"
        v-model="isOrderModalVisible"
        title="Confirmation de commande"
        ok-title="Confirmer"
        @ok="confirmOrder"
        cancel-title="Annuler"
    >
      <div>
        <h5>Plat commandé : {{ selectedMeal.name }}</h5>
        <p>Description : {{ selectedMeal.description }}</p>
        <p><strong>Prix :</strong> {{ selectedMeal.price ? selectedMeal.price.toFixed(2) : '' }} €</p>
      </div>
    </b-modal>
  </div>
</template>

<script>
import {mapActions,mapState} from 'vuex';
import services from '../services/services.js';

export default {
  created() {
    this.setData(); // Chargement initial des données
  },
  data() {
    return {
      repas: [],
      isOrderModalVisible: false, // Contrôle la visibilité de la modale
      selectedMeal: {} // Stocke les informations du plat sélectionné
    };
  },
  computed: {
    ...mapState({isLoggedIn: state => state.user},"activites", ["cart"]) // Liaison directe avec l'état Vuex
  },
  methods: {
    ...mapActions('activites', ['addMealToCart']),

    async setData() {
      this.repas = await services.getAllRepas();
    },
    placeOrder(meal) {
      this.selectedMeal = meal; // Stocke le plat sélectionné pour la confirmation
      this.isOrderModalVisible = true; // Affiche la modale
      console.log("Plat sélectionné:", meal);
    },
    confirmOrder() {
      if (this.isLoggedIn){
      this.addMealToCart(this.selectedMeal)
          .catch((error) => {
            console.error("Erreur lors de l'ajout au panier :", error);
          });
      } else {
        alert("Vueillez vous connectez");
        this.$router.push({name: "Login"});
      }
      this.isOrderModalVisible = false;
    },
    getImagePath(image) {
      try {
        return require(`@/assets${image}`);
      } catch (e) {
        console.error("Image introuvable :", image);
        return "";
      }
    }
  }
};
</script>

<style scoped>
img {
  float: left;
  width:  100%;
  height: 300px;
  object-fit: cover;
}
.boutton {
  margin-top: auto;
}
</style>
