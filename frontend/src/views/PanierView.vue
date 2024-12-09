<template>
  <div>
    <h1>Panier</h1>
    <ul>
      <li v-for="(meal, index) in cart" :key="index">
        {{ meal.name }} - {{ meal.price }} €
      </li>
    </ul>
    <p v-if="cart.length === 0">Votre panier est vide</p>
  </div>
</template>

<script>
import { mapState } from "vuex";

export default {
  computed: {
    ...mapState("activites", ["cart"]) // Accède directement à l'état du panier
  }
};
</script>
