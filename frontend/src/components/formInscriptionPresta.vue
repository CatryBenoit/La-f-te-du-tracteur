<template>
  <div class="container">
    <h2>Inscription</h2>
    <form @submit.prevent="submitForm">
      <div class="form-group">
        <label>Nom:</label>
        <input type="text" v-model="nom" />
        <span class="error" v-if="errors.nom">{{ errors.nom }}</span>
      </div>

      <div class="form-group">
        <label>Prénom:</label>
        <input type="text" v-model="prenom" />
        <span class="error" v-if="errors.prenom">{{ errors.prenom }}</span>
      </div>

      <div class="form-group">
        <label>Email:</label>
        <input type="email" v-model="email" />
        <span class="error" v-if="errors.email">{{ errors.email }}</span>
      </div>

      <div class="form-group">
        <label>Mot de passe:</label>
        <input type="password" v-model="password" />
        <span class="error" v-if="errors.password">{{ errors.password }}</span>
      </div>

      <div class="form-group">
        <label>Présentation:</label>
        <textarea v-model="presentation"></textarea>
      </div>

      <button type="submit" :disabled="!formValid">S'inscrire</button>
    </form>
  </div>
</template>

<script>
export default {
  data() {
    return {
      nom: '',
      prenom: '',
      email: '',
      password: '',
      presentation: '',
      errors: {}
    };
  },
  computed: {
    formValid() {
      return this.nom && this.prenom && this.email && this.password;
    }
  },
  methods: {
    relink() {
      this.$router.push('/Accueil');
    },
    submitForm() {
      this.errors = {};

      if (!this.nom) this.errors.nom = "Le nom est requis.";
      if (!this.prenom) this.errors.prenom = "Le prénom est requis.";
      if (!this.email) {
        this.errors.email = "L'email est requis.";
      } else if (!this.validateEmail(this.email)) {
        this.errors.email = "L'email est invalide.";
      }
      if (!this.password) this.errors.password = "Le mot de passe est requis.";

      if (Object.keys(this.errors).length === 0) {
        this.$emit('form-submitted', {
          nom: this.nom,
          prenom: this.prenom,
          email: this.email,
          password: this.password,
          presentation: this.presentation
        });
        this.relink();
      }
    },
    validateEmail(email) {
      let re = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
      return re.test(email);
    }
  }
};
</script>

<style scoped>
.container {
  max-width: 400px;
  margin: 0 auto;
  padding: 20px;
  background: #f9f9f9;
  border-radius: 8px;
  box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
}

h2 {
  text-align: center;
  color: #333;
}

.form-group {
  margin-bottom: 15px;
}

label {
  display: block;
  font-weight: bold;
  margin-bottom: 5px;
}

input, textarea {
  width: 100%;
  padding: 10px;
  border: 1px solid #ccc;
  border-radius: 4px;
}

.error {
  color: red;
  font-size: 0.8em;
}

button {
  width: 100%;
  padding: 10px;
  background-color: #28a745;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 1em;
}

button:disabled {
  background-color: #ccc;
  cursor: not-allowed;
}
</style>
