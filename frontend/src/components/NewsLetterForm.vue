<template>
  <div class="newsletter-form">
    <h3>Abonnez-vous à notre newsletter</h3>
    <form @submit.prevent="submit">
      <div class="form-group">
        <input
            v-model="email"
            type="email"
            class="form-control"
            placeholder="Entrez votre e-mail"
            required
        />
      </div>
      <button type="submit" class="btn btn-primary">S'abonner</button>
    </form>
    <!-- Message de succès ou d'erreur -->
    <p v-if="message" :class="{'text-success': success, 'text-danger': !success}">
      {{ message }}
    </p>
  </div>
</template>

<script>
export default {
  data() {
    return {
      email: "exemple@gmail.com", // E-mail pré-rempli
      message: "", // Message à afficher (succès ou erreur)
      success: false, // Indique si l'inscription a réussi
    };
  },
  methods: {
    submit() {
      // Validation de l'adresse e-mail
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!emailRegex.test(this.email)) {
        // Affiche un message d'erreur si l'e-mail est invalide
        this.message = "Adresse e-mail invalide. Veuillez réessayer.";
        this.success = false;
      } else {
        // Affiche un message de succès si l'e-mail est valide
        this.message = "Merci pour votre inscription !";
        this.success = true;

        // Émet l'événement pour le parent (Accueil.vue)
        this.$emit("subscribe-newsletter", this.email);

        // Réinitialise le champ e-mail
        this.email = "exemple@gmail.com";
      }
    },
  },
};
</script>

<style scoped>
.newsletter-form {
  margin: 20px auto;
  text-align: center;
}

.text-success {
  color: green;
}

.text-danger {
  color: red;
}
</style>
