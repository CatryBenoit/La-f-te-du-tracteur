<template>
  <div class="container">

    <list-produit v-if="getUserType.id===1"></list-produit>

    <div class="grid-container" v-else>
      <div v-for="(goodie, index) in products" :key="index" class="goodie-card">
        <img :src="goodie.image_path" alt="Image du goodie" class="goodie-image" />
        <div class="goodie-info">
          <h2 @click="selectProduct(goodie)">{{ goodie.name }}</h2>
          <p><strong>Prix:</strong> {{ goodie.price }} €</p>
          <button @click="acheter(goodie)" class="buy-button">Acheter</button>
        </div>
      </div>
    </div>
    <ProductDetails
        v-if="selectedProduct"
        :product="selectedProduct"
        @close="selectedProduct = null"
    />
    <button @click="goToPage" v-if="getUserType.id===1">
      ajouter un article
    </button>
  </div>
</template>

<script>
import ProductDetails from './Goodies.vue';
import { mapActions, mapState,mapGetters } from 'vuex';
import ListProduit from "@/components/ListProduit.vue";

export default {
  components: {ListProduit, ProductDetails },
  computed: {
    ...mapState({
      isLoggedIn: state => state.user,
    }),
    ...mapState(['products']),
    ...mapGetters(["getUserType"])
  },
  name: 'ProductList',
  data: () => {
    return {
      name:'',
      description:'',
      price:'',
      stock:'',
      type:'',
      selectedProduct:''
    }
  },
  methods: {
    ...mapActions("activites", ["addGoodieToCart"]),
    ...mapActions(["getProductByType","deleteProductById","getProductByProviderId"]),

    acheter(goodie) {
      if (this.isLoggedIn) {
        this.addGoodieToCart(goodie);
        alert(`Vous avez ajouté "${goodie.name}" au panier.`);
      } else {
        this.$router.push({ name: 'Login' });
        alert(`Veuillez vous connecter pour acheter ce produit`);
      }
    },
    selectProduct(product) {
      this.selectedProduct = product;
    },
    goToPage() {
      this.$router.push('/goodies');
    },
  },
  mounted() {
    console.log("useridtype "+this.getUserType.id)
    if (this.getUserType.id !== 1) {
      this.getProductByType(1);
      console.log("test")
    } else {
      this.getProductByProviderId(1)
    }
    console.log("produit : "+this.products)
  }
};
</script>

<style scoped>
.grid-container {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 20px;
  justify-content: center;
  padding: 40px 20px;
}

.goodie-card {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  align-items: center;
  border: 1px solid #ddd;
  padding: 15px;
  border-radius: 8px;
  background-color: #fff;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.goodie-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 6px 12px rgba(0, 0, 0, 0.15);
}

.goodie-image {
  width: 100%;
  height: auto;
  max-height: 140px;
  object-fit: contain;
  margin-bottom: 10px;
}

.goodie-info {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  text-align: center;
}

.goodie-info h2 {
  font-size: 1.2rem;
  margin-bottom: 10px;
  color: #007bff;
  cursor: pointer;
  transition: color 0.3s ease;
}

.goodie-info h2:hover {
  color: #0056b3;
}

.goodie-info p {
  font-size: 1rem;
  margin-bottom: 15px;
  color: #333;
}

.buy-button {
  padding: 10px 20px;
  background-color: #28a745;
  color: white;
  border: none;
  border-radius: 5px;
  font-size: 0.9rem;
  cursor: pointer;
  transition: background-color 0.3s ease;
}

.buy-button:hover {
  background-color: #218838;
}

.container {
  padding: 30px 15px;
  max-width: 1200px;
  margin: 0 auto;
}
</style>
