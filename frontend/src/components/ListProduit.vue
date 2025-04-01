<template>
  <div class="container mt-5">
  <h1>Gestion de vos produits</h1>

  <!-- Formulaire pour ajouter/modifier un produit
  <form @submit.prevent="saveProduct" class="mb-4">
    <div class="mb-3">
      <label for="productName" class="form-label">Nom du produit</label>
      <input type="text" class="form-control" id="productName" v-model="currentProduct.name" required>
    </div>
    <div class="mb-3">
      <label for="productDescription" class="form-label">Description</label>
      <textarea class="form-control" id="productDescription" v-model="currentProduct.description"></textarea>
    </div>
    <button type="submit" class="btn btn-primary">
      {{ isEditing ? 'Modifier' : 'Ajouter' }}
    </button>
  </form>
  -->
  <!-- Liste des produits -->
  <table class="table">
    <thead>
    <tr>
      <th>Nom</th>
      <th>Description</th>
      <th>Stock</th>
      <th></th>
      <th></th>
    </tr>
    </thead>
    <tbody>
    <tr v-for="product in products" :key="product.id">
      <td>{{ product.name }}</td>
      <td>{{ product.description }}</td>
      <td>{{ product.stock }}</td>
      <td>
        <button @click="editProduct(product)" class="btn btn-sm btn-warning me-2">Modifier</button>
      </td>
      <td>
        <button @click="deleteProduct(product)" class="btn btn-sm btn-danger">Supprimer</button>
      </td>
    </tr>
    </tbody>
  </table>
</div>
</template>

<script>
import {mapActions, mapMutations, mapState} from 'vuex';
import router from "@/router";

export default {
  computed: {
    ...mapState(['user',"products"])
  },
  methods: {
    ...mapMutations(['setCurrentProduct']),
    ...mapActions(["getProductByProviderId", "deleteProductById"]),
    editProduct(product){
      console.log(product)
      this.setCurrentProduct(product)
      router.push(`/goodie/edit/${product.id}`)
    },
    deleteProduct(product) {
      this.deleteProductById(product.id);
      alert(`Vous avez supprimé "${product.name}" de la boutique.`);
      this.getProductByProviderId(this.user.id)
    }
  },
  mounted() {
    console.log("presta id : "+ this.user.id)
    this.getProductByProviderId(this.user.id)
  }

}
</script>