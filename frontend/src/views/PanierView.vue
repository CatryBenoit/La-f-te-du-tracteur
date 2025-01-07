<template>
  <div class="container">
    <h2>Mon Panier</h2>
    <table class="table">
      <thead>
      <tr>
        <th>Image</th>
        <th>Nom</th>
        <th>Prix Unitaire</th>
        <th>Quantité</th>
        <th>Total</th>
        <th>Actions</th>
      </tr>
      </thead>
      <tbody>
      <tr v-for="item in cart" :key="item.id">
        <td>
          <img :src="getImagePath(item.image)" alt="Image du produit" class="cart-image" />
        </td>
        <td>{{ item.name || item.LabelGoodies }}</td>
        <td>{{ item.price || item.prix }} €</td>
        <td>{{ item.quantity }}</td>
        <td>{{ ((item.price || item.prix) * item.quantity).toFixed(2) }} €</td>
        <td>
          <button class="btn btn-sm btn-success" @click="addItemToCart(item)">+</button>
          <button class="btn btn-sm btn-danger" @click="removeItemFromCart(item.id)">-</button>
        </td>
      </tr>
      </tbody>
    </table>
    <div class="cart-footer">
      <h3>Total : {{ totalPrice.toFixed(2) }} €</h3>
      <button class="checkout-button" @click="goToCheckout">Passer à la commande</button>
    </div>

  </div>
</template>

<script>
import { mapGetters, mapActions } from "vuex";

export default {
  computed: {
    ...mapGetters("activites", ["cart"]),
    totalPrice() {
      return this.cart.reduce((total, item) => total + (item.price || item.prix) * item.quantity, 0);
    },
  },
  methods: {
    ...mapActions("activites", ["addMealToCart", "addGoodieToCart", "removeFromCart"]),
    addItemToCart(item) {
      // Vérifie si le type est défini correctement
      if (item.type === "meal") {
        this.addMealToCart(item); // Ajoute un repas
      } else if (item.type === "goodie") {
        this.addGoodieToCart(item); // Ajoute un goodie
      } else {
        console.error("Type de produit inconnu :", item);
      }
    },
    removeItemFromCart(itemId) {
      this.removeFromCart(itemId);
    },
    getImagePath(image) {
      try {
        return require(`@/assets${image}`);
      } catch (e) {
        console.error("Image introuvable :", image);
        return "";
      }
    },
    goToCheckout() {
      this.$router.push({ name: "OrderForm" });
    },
  },
};
</script>

<style scoped>
.cart-image {
  width: 50px;
  height: 50px;
  object-fit: cover;
}
.checkout-button {
  padding: 10px 20px;
  background-color: #28a745;
  color: white;
  border: none;
  border-radius: 5px;
  font-size: 16px;
  cursor: pointer;
}
</style>