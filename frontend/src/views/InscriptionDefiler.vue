<template>
  <div class="signup-form">
    <h1>Formulaire d'inscription - Défilé de Tracteurs</h1>
    <form @submit.prevent="handleSubmit">
      <!-- Prénom -->
      <div class="form-group">
        <label for="firstName">Prénom :</label>
        <input
            type="text"
            id="firstName"
            v-model="form.firstName"
            @blur="validateField('firstName')"
            placeholder="Entrez votre prénom"
        />
        <span class="error" v-if="errors.firstName">{{ errors.firstName }}</span>
      </div>

      <!-- Nom -->
      <div class="form-group">
        <label for="lastName">Nom :</label>
        <input
            type="text"
            id="lastName"
            v-model="form.lastName"
            @blur="validateField('lastName')"
            placeholder="Entrez votre nom"
        />
        <span class="error" v-if="errors.lastName">{{ errors.lastName }}</span>
      </div>

      <!-- Email -->
      <div class="form-group">
        <label for="email">Adresse Email :</label>
        <input
            type="email"
            id="email"
            v-model="form.email"
            @blur="validateField('email')"
            placeholder="Entrez votre adresse email"
        />
        <span class="error" v-if="errors.email">{{ errors.email }}</span>
      </div>

      <!-- Marque du Tracteur -->
      <div class="form-group">
        <label for="tractorBrand">Marque de votre tracteur :</label>
        <input
            type="text"
            id="tractorBrand"
            v-model="form.tractorBrand"
            @blur="validateField('tractorBrand')"
            placeholder="Exemple : John Deere, Fendt..."
        />
        <span class="error" v-if="errors.tractorBrand">{{ errors.tractorBrand }}</span>
      </div>

      <!-- Modèle du Tracteur -->
      <div class="form-group">
        <label for="tractorModel">Modèle de votre tracteur :</label>
        <input
            type="text"
            id="tractorModel"
            v-model="form.tractorModel"
            @blur="validateField('tractorModel')"
            placeholder="Entrez le modèle de votre tracteur"
        />
        <span class="error" v-if="errors.tractorModel">{{ errors.tractorModel }}</span>
      </div>

      <!-- Chevaux du Tracteur -->
      <div class="form-group">
        <label for="tractorHorsepower">Nombre de chevaux :</label>
        <input
            type="number"
            id="tractorHorsepower"
            v-model="form.tractorHorsepower"
            @blur="validateField('tractorHorsepower')"
            placeholder="Entrez la puissance en chevaux"
            min="1"
        />
        <span class="error" v-if="errors.tractorHorsepower">{{ errors.tractorHorsepower }}</span>
      </div>

      <!-- Image Tracteur (Optionnelle) -->
      <div class="form-group">
        <label for="tractorImage">Image de votre tracteur (optionnelle) :</label>
        <input type="file" id="tractorImage" @change="handleFileUpload" accept="image/*" />
      </div>

      <!-- Bouton Soumettre -->
      <button type="submit">S'inscrire</button>
    </form>
  </div>
</template>

<script>
import dataController from "@/datasource/dataController";

export default {
  data() {
    return {
      form: {
        firstName: 'Gege',
        lastName: 'Lefermier',
        email: 'Gege@gmail.com',
        tractorBrand: 'Valtra',
        tractorModel: 'T213',
        tractorHorsepower: '215',
        tractorImage: null,
      },
      errors: {
        firstName: '',
        lastName: '',
        email: '',
        tractorBrand: '',
        tractorModel: '',
        tractorHorsepower: '',
      },
      registeredUsers: [],
    };
  },
  methods: {
    validateField(field) {
      if (field === 'firstName' && !this.form.firstName.trim()) {
        this.errors.firstName = 'Le prénom est requis.';
      } else {
        this.errors.firstName = '';
      }

      if (field === 'lastName' && !this.form.lastName.trim()) {
        this.errors.lastName = 'Le nom est requis.';
      } else {
        this.errors.lastName = '';
      }

      if (field === 'email') {
        if (!this.validateEmail(this.form.email)) {
          this.errors.email = 'Un email valide est requis.';
        } else if (this.isEmailUsed(this.form.email)) {
          this.errors.email = 'Cet email est déjà utilisé.';
        } else {
          this.errors.email = '';
        }
      }

      if (field === 'tractorBrand' && !this.form.tractorBrand.trim()) {
        this.errors.tractorBrand = 'La marque du tracteur est requise.';
      } else {
        this.errors.tractorBrand = '';
      }

      if (field === 'tractorModel' && !this.form.tractorModel.trim()) {
        this.errors.tractorModel = 'Le modèle du tracteur est requis.';
      } else {
        this.errors.tractorModel = '';
      }

      if (field === 'tractorHorsepower') {
        const hp = Number(this.form.tractorHorsepower);
        if (!hp || hp <= 0) {
          this.errors.tractorHorsepower = 'Veuillez entrer un nombre valide.';
        } else {
          this.errors.tractorHorsepower = '';
        }
      }
    },

    validateEmail(email) {
      const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      return re.test(email);
    },

    isEmailUsed(email) {
      return this.registeredUsers.some((user) => user.email === email);
    },

    handleFileUpload(event) {
      const file = event.target.files[0];
      if (file) {
        this.form.tractorImage = file;
      }
    },

    async handleSubmit() {
      Object.keys(this.form).forEach((field) => this.validateField(field));

      if (Object.values(this.errors).every((error) => error === '')) {
        const formData = {
          firstName: this.form.firstName,
          lastName: this.form.lastName,
          email: this.form.email,
          tractorBrand: this.form.tractorBrand,
          tractorModel: this.form.tractorModel,
          tractorHorsepower: this.form.tractorHorsepower,
          tractorImage: this.form.tractorImage ? URL.createObjectURL(this.form.tractorImage) : null
        };

        const response = await dataController.addInscriptionDefiler(formData);
        if (response.error === 0) {
          alert("Inscription réussie !");
          this.resetForm();
          this.$emit('inscriptionAdded');
        } else {
          alert("Erreur lors de l'inscription.");
        }
      } else {
        alert("Veuillez corriger les erreurs avant de soumettre.");
      }
    },

    resetForm() {
      this.form = {
        firstName: '',
        lastName: '',
        email: '',
        tractorBrand: '',
        tractorModel: '',
        tractorHorsepower: '',
        tractorImage: null,
      };
      this.errors = {
        firstName: '',
        lastName: '',
        email: '',
        tractorBrand: '',
        tractorModel: '',
        tractorHorsepower: '',
      };
    },
  },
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

button:hover {
  background-color: #689d58;
}

.error {
  color: red;
  font-size: 0.9em;
}
</style>