<template>
  <div class="signup-form">
    <h1>Formulaire d'inscription - Défilé de Tracteurs</h1>

    <form v-if="isAuthenticated" @submit.prevent="handleSubmit">
      <!-- Prénom (lecture seule) -->
      <div class="form-group">
        <label for="firstName">Prénom :</label>
        <input type="text" id="firstName" :value="user.firstName" disabled />
      </div>

      <!-- Nom (lecture seule) -->
      <div class="form-group">
        <label for="lastName">Nom :</label>
        <input type="text" id="lastName" :value="user.lastName" disabled />
      </div>

      <!-- Email (lecture seule) -->
      <div class="form-group">
        <label for="email">Adresse Email :</label>
        <input type="text" id="email" :value="user.emailId" disabled />
      </div>

      <!-- Marque du Tracteur (Requise) -->
      <div class="form-group">
        <label for="tractor_brand">Marque du tracteur :</label>
        <input
            type="text"
            id="tractor_brand"
            v-model.trim="form.tractor_brand"
            @blur="validateField('tractor_brand')"
            placeholder="Exemple : John Deere, Fendt..."
            required
        />
        <span class="error" v-if="errors.tractor_brand">{{ errors.tractor_brand }}</span>
      </div>

      <!-- Modèle du Tracteur (Optionnel) -->
      <div class="form-group">
        <label for="tractor_model">Modèle de votre tracteur :</label>
        <input
            type="text"
            id="tractor_model"
            v-model.trim="form.tractor_model"
            placeholder="Entrez le modèle de votre tracteur"
        />
      </div>

      <!-- Chevaux du Tracteur (Optionnel) -->
      <div class="form-group">
        <label for="tractor_horsepower">Nombre de chevaux :</label>
        <input
            type="number"
            id="tractor_horsepower"
            v-model.number="form.tractor_horsepower"
            placeholder="Entrez la puissance en chevaux"
            min="1"
        />
      </div>

      <!-- Année du Tracteur (Optionnel) -->
      <div class="form-group">
        <label for="tractor_year">Année de votre tracteur :</label>
        <input
            type="number"
            id="tractor_year"
            v-model.number="form.tractor_year"
            placeholder="Entrez l'année de votre tracteur"
            min="1900"
        />
      </div>

      <!-- Message utilisateur -->
      <p v-if="message" :class="messageType">{{ message }}</p>

      <!-- Bouton Soumettre -->
      <button type="submit" :disabled="isLoading">
        {{ isLoading ? "Inscription en cours..." : "S'inscrire" }}
      </button>
    </form>

    <div v-else class="login-prompt">
      <p>Vous devez être connecté pour vous inscrire.</p>
      <button @click="redirectToLogin">Se connecter</button>
    </div>
  </div>
</template>

<script>
import { postRequest } from "@/services/axios.service"; // Import du service API
import { mapState } from "vuex";

export default {
  computed: {
    ...mapState(["user"]),
    isAuthenticated() {
      return this.user !== null;
    }
  },
  data() {
    return {
      form: {
        tractor_brand: "Voltra",
        tractor_model: "t206",
        tractor_horsepower: "206",
        tractor_year: "2006"
      },
      errors: {
        tractor_brand: ""
      },
      isLoading: false,
      message: "",
      messageType: "" // "success" ou "error"
    };
  },
  methods: {
    // Méthode de validation pour les champs du formulaire
    validateField(field) {
      if (field === "tractor_brand" && !this.form.tractor_brand.trim()) {
        this.errors.tractor_brand = "La marque du tracteur est requise.";
      } else {
        this.errors.tractor_brand = "";
      }
    },

    // Méthode pour vérifier si l'utilisateur est déjà inscrit
    async checkIfUserAlreadyRegistered() {
      try {
        // Vérification via l'API si l'utilisateur est déjà inscrit au défilé
        const response = await postRequest(`/api/defileurs/${this.user.id}`);
        if (response && response.error === 0) {
          return true; // L'utilisateur est déjà inscrit
        }
        return false; // L'utilisateur n'est pas inscrit
      } catch (error) {
        // Erreur lors de la requête API
        console.error("Erreur lors de la vérification de l'inscription :", error);
        this.showMessage("Une erreur est survenue lors de la vérification de votre inscription.", "error");
        return false; // Retourner false en cas d'erreur
      }
    },

    // Méthode pour soumettre le formulaire
    async handleSubmit() {
      // Validation avant soumission
      this.validateField("tractor_brand");

      if (this.errors.tractor_brand) {
        this.showMessage("Veuillez renseigner la marque du tracteur.", "error");
        return;
      }

      // Vérifier si l'utilisateur est déjà inscrit avant de soumettre
      const isAlreadyRegistered = await this.checkIfUserAlreadyRegistered();
      if (isAlreadyRegistered) {
        this.showMessage("Vous êtes déjà inscrit au défilé.", "error");
        return; // Si l'utilisateur est déjà inscrit, stopper la soumission
      }

      this.isLoading = true;
      try {
        const formData = new FormData();
        formData.append("user_id", this.user.id); // Envoyer l'ID utilisateur
        formData.append("tractor_brand", this.form.tractor_brand);
        formData.append("tractor_image", "null"); // image toujours NULL
        formData.append("tractor_year", this.form.tractor_year); // Ajout de l'année du tracteur
        formData.append("validate", false);

        // Ajout des champs optionnels seulement s'ils sont remplis
        if (this.form.tractor_model.trim()) {
          formData.append("tractor_model", this.form.tractor_model);
        }
        if (this.form.tractor_horsepower) {
          formData.append("tractor_horsepower", this.form.tractor_horsepower);
        }

        // ✅ Utilisation de postRequest au lieu d'axios.post()
        const response = await postRequest("/api/defileurs", formData, "Inscription Défilé");

        // Vérification de la réponse
        if (response && response.error === 0) {
          this.showMessage("Inscription réussie !", "success");
          this.resetForm(); // Réinitialiser le formulaire après une inscription réussie
          this.$emit("inscriptionAdded");
        } else {
          //this.showMessage(response.message || "Erreur lors de l'inscription.", "error");
        }
      } catch (error) {
        // Gestion simplifiée des erreurs
        console.error("Erreur lors de l'inscription :", error);
        this.showMessage("Une erreur est survenue. Veuillez réessayer.", "error");
      } finally {
        this.isLoading = false;
      }
      this.resetForm();
    },

    // Fonction pour rediriger l'utilisateur vers la page de connexion
    redirectToLogin() {
      this.$router.push("/account/login");
    },

    // Fonction pour réinitialiser les champs du formulaire
    resetForm() {
      this.form = {
        tractor_brand: "",
        tractor_model: "",
        tractor_horsepower: "",
        tractor_year: "" // Réinitialisation du champ "tractor_year"
      };
      this.errors = {
        tractor_brand: ""
      };
    },

    // Fonction pour afficher des messages d'erreur ou de succès
    showMessage(text, type) {
      this.message = text;
      this.messageType = type;
      setTimeout(() => {
        this.message = "";
      }, 5000);
    }
  }
};
</script>

<style scoped>
.signup-form {
  max-width: 500px;
  margin: 0 auto;
  padding: 20px;
  border: 1px solid #ccc;
  border-radius: 5px;
  background-color: #f9f9f9;
}

.form-group {
  margin-bottom: 15px;
}

label {
  display: block;
  margin-bottom: 5px;
}

input {
  width: 100%;
  padding: 8px;
  box-sizing: border-box;
}

button {
  width: 100%;
  padding: 10px;
  background-color: #55dd2d;
  color: white;
  border: none;
  border-radius: 5px;
  cursor: pointer;
}

button:disabled {
  background-color: #ccc;
}

button:hover {
  background-color: #689d58;
}

.error {
  color: red;
  font-size: 0.9em;
}

.success {
  color: green;
  font-size: 1em;
}

.message {
  text-align: center;
  font-weight: bold;
  margin-top: 10px;
}
</style>