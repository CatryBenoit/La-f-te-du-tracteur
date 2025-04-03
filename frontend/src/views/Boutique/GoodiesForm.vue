<template>
  <div class="container mt-5">
    <h2 class="mb-4">{{ isEditMode ? 'Modifier' : 'Ajouter' }} un Goodies</h2>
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


      <b-form-group label="Image du Goodies :" label-for="image">
        <input type="file" @change="handleFileUpload"/>
      </b-form-group>

      <b-button type="submit" variant="primary">
        {{ isEditMode ? 'Mettre à jour' : 'Ajouter' }} le Goodies
      </b-button>
    </b-form>
  </div>
</template>

<script>
import {mapActions, mapState} from 'vuex';

export default {
  computed: {
    ...mapState(['currentProduct'])
  },
  data() {
    return {
      isEditMode: false,
      productId: null,
      form: {
        name: '',
        price: null,
        description: '',
        stock: null,
        type: 1,
        image: null,
      },
    };
  },
  created() {
    if (this.$route.params.id) {
      this.isEditMode = true;
      this.productId = this.$route.params.id;
      this.loadProductData();
    }
  },
  methods: {
    ...mapActions(["postProduct", "putProductById"]),
    async loadProductData() {
      try {
        const product = this.currentProduct;
        this.form = {
          name: product.name,
          price: product.price,
          description: product.description,
          stock: product.stock,
          type: product.type,
          image: null // On ne pré-remplit pas l'image existante
        };
      } catch (error) {
        console.error("Erreur chargement produit:", error);
        await this.$router.push('/Boutique');
      }
    },

    submitForm() {
      const formData = new FormData();
      formData.append("name", this.form.name);
      formData.append("price", this.form.price);
      formData.append("description", this.form.description);
      formData.append("stock", this.form.stock);
      formData.append("type", this.form.type);

      if (this.form.image) {
        formData.append("image", this.form.image);
      }
      console.log("ID type:", typeof this.productId, "Value:"+this.productId) // Debug crucial
      console.log(this.productId,formData)

      const action = this.isEditMode
          ? this.putProductById({id: Number(this.productId), data: formData})
          : this.postProduct(formData);

      action
          .then(() => {
            alert(`Goodies ${this.isEditMode ? 'mis à jour' : 'ajouté'} avec succès !`);
            this.$router.push('/Boutique');
          })
          .catch((error) => {
            console.error("Erreur:", error);
            alert(`Erreur lors de ${this.isEditMode ? 'la modification' : "l'ajout"}`);
          });
    },

    handleFileUpload(event) {
      this.form.image = event.target.files[0];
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