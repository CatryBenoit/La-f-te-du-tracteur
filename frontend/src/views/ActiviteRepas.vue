<template>
  <div class="container">
    <h1>Menu de la fête du tracteur</h1>
    <div class="row">
      <div
          v-for="meal in meals"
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
    <div>
      <h2>Panier</h2>
      <ul>
        <li v-for="(meal, index) in cart" :key="index">
          {{ meal.name }} - {{ meal.price }} €
        </li>
      </ul>
      <p v-if="cart.length === 0">Votre panier est vide</p>
    </div>
  </div>
</template>

<script>
import mealsData from '../assets/RepasData.json';
import {mapActions,mapState} from 'vuex';

export default {
  data() {
    return {
      meals: mealsData,
      isOrderModalVisible: false, // Contrôle la visibilité de la modale
      selectedMeal: {} // Stocke les informations du plat sélectionné
    };
  },
  computed: {
    ...mapState("activites", ["cart"]) // Liaison directe avec l'état Vuex
  },
  methods: {
    ...mapActions('activites', ['addMealToCart']),

    placeOrder(meal) {
      this.selectedMeal = meal; // Stocke le plat sélectionné pour la confirmation
      this.isOrderModalVisible = true; // Affiche la modale
      console.log("Plat sélectionné:", meal);
    },
    confirmOrder() {
      console.log("Plat sélectionné avant ajout au panier :", this.selectedMeal);

      this.addMealToCart(this.selectedMeal)
          .then(() => {
            console.log("Plat ajouté au panier via Vuex :", this.selectedMeal);
            console.log("État du panier après ajout :", this.$store.state.activites.cart);
          })
          .catch((error) => {
            console.error("Erreur lors de l'ajout au panier :", error);
          });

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
