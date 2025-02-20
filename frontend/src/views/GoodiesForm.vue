<template>
  <div class="container mt-5">
    <h2 class="mb-4">Ajouter un Goodies</h2>
    <b-form @submit.prevent="submitForm">
      <!-- Champ pour le label du goodies -->
      <b-form-group label="Label du Goodies :" label-for="labelGoodies">
        <b-form-input
            id="labelGoodies"
            v-model="form.name"
            placeholder="Entrez le nom du goodies"
            required
        ></b-form-input>
      </b-form-group>

      <!-- Champ pour le prix -->
      <b-form-group label="Prix :" label-for="prix">
        <b-form-input
            id="prix"
            v-model="form.price"
            type="number"
            placeholder="Entrez le prix"
            step="0.1"
            required
        ></b-form-input>
      </b-form-group>

      <!-- Champ pour la description -->
      <b-form-group label="Description :" label-for="description">
        <b-form-textarea
            id="description"
            v-model="form.description"
            placeholder="Entrez une description"
            rows="4"
            required
        ></b-form-textarea>
      </b-form-group>

      <b-form-group label="Stock :" label-for="stock">
        <b-form-input
            id="stock"
            v-model="form.stock"
            type="number"
            placeholder="Entrez le stock"
            step="0.1"
            required
        ></b-form-input>
      </b-form-group>

      <!-- Champ pour téléverser une image -->
      <b-form-group label="Image du Goodies :" label-for="image">
        <b-form-file
            id="image"
            v-model="form.image"
            accept="image/*"
            placeholder="Choisissez une image"
            required
        ></b-form-file>
      </b-form-group>

      <!-- Bouton de soumission -->
      <b-button type="submit" variant="primary">Ajouter le Goodies</b-button>
    </b-form>
  </div>
</template>

<script>
import { mapActions } from 'vuex';
export default {
  data() {
    return {
      form: {
        name: '',
        price: null,
        description: '',
        stock: null,
        type:1,
        image: null,
      },
    };
  },
  methods: {
    ...mapActions(["postProduct"]),
    submitForm() {
      this.postProduct(this.form)
      // Ici, tu peux traiter les données du formulaire
      console.log('Formulaire soumis :', this.form);
      alert('Goodies ajouté avec succès !');
      this.$router.push('/Boutique')
    },
  },
};
</script>

<style scoped>
.container {
  max-width: 600px;
  margin: auto;
  padding: 20px;
  border: 1px solid #ddd;
  border-radius: 10px;
  background-color: #f9f9f9;
}
</style>