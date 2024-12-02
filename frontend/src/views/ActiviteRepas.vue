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
  </div>
</template>

<script>
import mealsData from '../assets/RepasData.json';

export default {
  data() {
    return {
      meals: mealsData,
      isOrderModalVisible: false, // Contrôle la visibilité de la modale
      selectedMeal: {} // Stocke les informations du plat sélectionné
    };
  },
  methods: {
    placeOrder(meal) {
      this.selectedMeal = meal;
      this.isOrderModalVisible = true;
    },
    confirmOrder() {
      console.log(`Commande confirmée pour : ${this.selectedMeal.name}`);
      alert("Votre commande a été prise en compte !");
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
.boutton{
  margin-top: auto;
}
</style>
