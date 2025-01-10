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
    <p v-if="message" :class="{'text-success': success, 'text-danger': !success}">
      {{ message }}
    </p>
  </div>
</template>

<script>
export default {
  data() {
    return {
      email: "exemple@gmail.com",
      message: "",
      success: false,
    };
  },
  methods: {
    submit() {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(this.email)) {
        this.message = "Adresse e-mail invalide. Veuillez réessayer.";
        this.success = false;
      } else {
        this.message = "Merci pour votre inscription !";
        this.success = true;
        this.$emit("subscribe-newsletter", this.email);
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
