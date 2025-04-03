<template>
  <div class="container">
    <list-produit v-if="user && user.userTypeId === 2"></list-produit>

    <div v-else>
      <h2>{{ $t('productsPage.products.title') }}</h2>
      <div class="grid-container">
        <div v-for="(goodie, index) in products" :key="'product-' + index" class="goodie-card">
          <img
              :src="goodie.image_path"
              :alt="$t('productsPage.products.imageAlt')"
              class="goodie-image"
          />
          <div class="goodie-info">
            <h2 @click="selectProduct(goodie)">{{ goodie.name }}</h2>
            <p><strong>{{ $t('productsPage.products.price') }}:</strong> {{ goodie.price }} €</p>
            <button @click="acheter(goodie)" class="buy-button">
              {{ $t('productsPage.products.buy') }}
            </button>
          </div>
        </div>
      </div>

      <h2>{{ $t('productsPage.meals.title') }}</h2>
      <div class="grid-container">
        <div v-for="(meal, index) in meal" :key="'meal-' + index" class="goodie-card">
          <img
              :src="meal.image_path"
              :alt="$t('productsPage.meals.imageAlt')"
              class="goodie-image"
          />
          <div class="goodie-info">
            <h2 @click="selectProduct(meal)">{{ meal.name }}</h2>
            <p><strong>{{ $t('productsPage.meals.price') }}:</strong> {{ meal.price }} €</p>
            <button @click="acheter(meal)" class="buy-button">
              {{ $t('productsPage.meals.buy') }}
            </button>
          </div>
        </div>
      </div>
    </div>

    <ProductDetails
        v-if="selectedProduct"
        :product="selectedProduct"
        @close="selectedProduct = null"
    />

    <b-button
        variant="success"
        @click="goToPage"
        v-if="user && user.userTypeId === 2"
    >
      {{ $t('productsPage.actions.addItem') }}
    </b-button>
  </div>
</template>


<script>
import ProductDetails from './Goodies.vue';
import { mapActions, mapState } from 'vuex';
import ListProduit from "@/components/ListProduit.vue";
import router from "@/router";

export default {
  components: {ListProduit, ProductDetails },
  computed: {
    ...mapState({
      isLoggedIn: state => state.user,
    }),
    ...mapState(['products','user','meal']),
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
    ...mapActions("panier", ["addProductToCart"]),
    ...mapActions(["getProductByType","deleteProductById","getProductByProviderId"]),

    acheter(goodie) {
      if (this.isLoggedIn) {
        this.addProductToCart(goodie);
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
      router.push(`/goodie/add`)
    },
  },
  mounted() {
    if (!this.user || this.user.userTypeId !== 2) {
      this.getProductByType(1);
      this.getProductByType(2);
    } else {
      this.getProductByProviderId(this.user.id)
    }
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
