<template>
  <div class="newsletter-form">
    <h3>Abonnez-vous à notre newsletter</h3>
    <form @submit.prevent="subscribe">
      <div class="form-group">
        <input
            type="email"
            v-model="email"
            class="form-control"
            placeholder="Entrez votre email"
            required
        />
      </div>
      <button type="submit" class="btn btn-primary">S'abonner</button>
    </form>
    <p v-if="message" :class="{'text-success': success, 'text-danger': !success}">
      {{ message }}
    </p>
  </div>
</template>

<script>
import axios from "axios";

export default {
  data() {
    return {
      email: "romainarnoux70@gmail.com", // Prérempli avec ton e-mail
      message: "",
      success: false,
    };
  },
  methods: {
    async subscribe() {
      try {
        const response = await axios.post("http://localhost:3000/api/newsletter/subscribe", {
          email: this.email,
        });

        if (response.data.success) {
          this.message = "Les e-mails ont été envoyés avec succès.";
          this.success = true;
        } else {
          this.message = response.data.message || "Une erreur est survenue.";
          this.success = false;
        }
      } catch (error) {
        console.error(error);
        this.message = "Une erreur est survenue lors de l'inscription.";
        this.success = false;
      }
    },
  },
};
</script>

<style scoped>
.newsletter-form {
  margin: 20px 0;
  text-align: center;
}
</style>
