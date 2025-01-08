<template>
  <div class="container">
    <h1>Boutique</h1>
    <div class="grid-container">
      <div v-for="(goodie, index) in goodies" :key="index" class="goodie-card" >
        <img :src="goodie.image" alt="Image du goodie" class="goodie-image" />
        <div class="goodie-info">
          <h2 @click="selectProduct(goodie)">{{ goodie.LabelGoodies }}</h2>
          <p><strong>Prix:</strong> {{ goodie.prix }} €</p>
          <button @click="acheter(goodie)" class="buy-button">Acheter</button>
        </div>
      </div>
    </div>
    <ProductDetails
        v-if="selectedProduct"
        :product="selectedProduct"
        @close="selectedProduct = null"
    />
  </div>
</template>

<script>
import goodiesData from '@/assets/Goodiesdata.json';
import ProductDetails from './Goodies.vue';
import { mapActions,mapState } from 'vuex';

export default {
  components: { ProductDetails },
  computed: {
    ...mapState({
      isLoggedIn: state => state.user
    })
  },
  data() {
    return {
      goodies: goodiesData,
      selectedProduct: null, // Produit actuellement sélectionné
    };
  },
  methods: {
    ...mapActions("activites", ["addGoodieToCart"]),
    acheter(goodie) {
      if (this.isLoggedIn){
        this.addGoodieToCart(goodie); // Ajoute le goodie au panier via Vuex
        alert(`Vous avez ajouté "${goodie.LabelGoodies}" au panier.`);
      } else {
        this.$router.push({name: "Login"});
        alert(`Veuillez vous connecter pour acheter ce produit`);
      }
    },
    selectProduct(product) {
      this.selectedProduct = product; // Définit le produit sélectionné
    },
  },
};
</script>

<style scoped>
.grid-container {
  display: flex;
  justify-content: center;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 20px;
  width: 100%;
  max-width: 1200px;
}

.goodie-card {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  align-items: center;
  border: 1px solid #ddd;
  padding: 15px;
  border-radius: 5px;
  background-color: #fff;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  height: 300px; /* Hauteur uniforme */
  width: 100%; /* Largeur adaptative */
  max-width: 250px; /* Largeur maximale */
}

.goodie-image {
  width: 120px;
  height: 120px;
  object-fit: cover;
  margin-bottom: 15px;
}

.goodie-info {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  align-items: center;
  text-align: center;
  height: 100%; /* Prend toute la hauteur */
}

.goodie-info h2 {
  font-size: 1.2rem;
  margin-bottom: 10px;
  cursor: pointer; /* Change le curseur en une main pour indiquer un élément cliquable */
}

.goodie-info p {
  flex-grow: 1; /* Utilise l'espace restant */
}

.buy-button {
  margin-top: 10px;
  padding: 8px 16px;
  background-color: #28a745;
  color: #fff;
  border: none;
  border-radius: 5px;
  cursor: pointer;
}

.buy-button:hover {
  background-color: #218838;
}
</style>