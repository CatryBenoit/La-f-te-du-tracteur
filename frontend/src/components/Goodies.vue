<template>
  <div class="modal">
    <div class="modal-content">
      <h2>{{ product.LabelGoodies }}</h2>
      <p>{{ product.description }}</p>
      <p>Prix : {{ product.prix }} €</p>
      <button @click="$emit('close')">Fermer</button>
    </div>
  </div>
</template>

<script>
export default {
  name: 'ProductDetails',
  props: {
    product: {
      type: Object,
      required: true
    }
  }
};
</script>

<style scoped>
.modal {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
}
.modal-content {
  background: white;
  padding: 20px;
  border-radius: 5px;
  max-width: 500px;
  text-align: center;
}
</style>
