<template>
  <div class="order-form">
    <h1>Formulaire de commande</h1>
    <form @submit.prevent="submitOrder">
      <div class="form-group">
        <label for="name">Nom complet</label>
        <input id="name" v-model="order.name" type="text" required />
      </div>
      <div class="form-group">
        <label for="email">Adresse e-mail</label>
        <input id="email" v-model="order.email" type="email" required />
      </div>
      <!-- informations carte de crédit -->
      <div class="form-group">
        <label for="numeroCarte">Numéro de carte</label>
        <input
            id="numeroCarte"
            v-model="order.cardNumber"
            type="text"
            maxlength="19"
            pattern="[0-9\s]{13,19}"
            autocomplete="cc-number"
            placeholder="xxxx xxxx xxxx xxxx"
            required
        />
      </div>
      <div class="form-group">
        <label for="expiration">Date d'expiration</label>
        <input
            id="expiration"
            v-model="order.expiration"
            type="text"
            maxlength="5"
            pattern="(0[1-9]|1[0-2])\/\d{2}"
            placeholder="MM/YY"
            required
        />
      </div>
      <div class="form-group">
        <label for="cvv">Code CVV</label>
        <input
            id="cvv"
            v-model="order.cvv"
            type="text"
            maxlength="3"
            pattern="\d{3}"
            placeholder="123"
            required
        />
      </div>
      <button type="submit" class="submit-button" @click="submitOrder">Confirmer la commande</button>
    </form>
  </div>
</template>

<script>
import emailjs from "emailjs-com";
import { mapGetters, mapActions } from "vuex";
import router from "@/router";
export default {
  computed: {
    ...mapGetters("activites", ["cart"]),
  },
  data() {
    return {
      order: {
        name: "Alain Garcia",
        email: "alain@gmail.com",
        cardNumber: "1234 5678 9012 3456",
        expiration: "12/28",
        cvv: "123",
      },
    };
  },
  methods: {
    ...mapActions('panier', ['clearCart','postValidateCommand']),
    async submitOrder() {
      const templateParams = {
        name: this.order.name,
        email: this.order.email,
        cardNumber: this.maskCardNumber(this.order.cardNumber),
        expiration: this.order.expiration,
        cvv: "***",
      };

      try {
        await this.postValidateCommand()
        // Envoi de l'email
        await emailjs.send(
            "service_i20kemj", // service ID EmailJS
            "template_vkdqxhi", // template ID EmailJS
            templateParams,
            "GmlsGnI0PuCbVW8Tq" // clé publique EmailJS
        );

        // Réinitialisation du panier
        this.clearCart();

        // Navigation conditionnelle
        if (this.$route.path !== '/Panier') {
          await router.push('/Panier');
        } else {
          // Si déjà sur la page Panier, rechargez si nécessaire
          window.location.reload();
        }

        alert("Commande confirmée ! Un e-mail de confirmation a été envoyé.");
      } catch (error) {
        if (error.name !== 'NavigationDuplicated') {
          console.error("Erreur lors de l'envoi de l'e-mail :", error);
          alert("Une erreur est survenue. Veuillez réessayer.");
        }
      }
    },
    maskCardNumber(cardNumber) {
      // masque tous les chiffres sauf les 4 derniers pour la confidentialité
      return "**** **** **** " + cardNumber.slice(-4);
    },
  },
};
</script>
<style scoped>
.order-form {
  max-width: 500px;
  margin: 100px auto;
  padding: 20px;
  border: 1px solid #ccc;
  border-radius: 8px;
  background-color: #fff;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
}

.order-form h1 {
  text-align: center;
  margin-bottom: 20px;
  font-size: 1.8em;
  color: #333;
}

.form-group {
  margin-bottom: 15px;
}

label {
  display: block;
  font-weight: bold;
  margin-bottom: 5px;
  color: #555;
}

input {
  width: 100%;
  padding: 10px;
  border: 1px solid #ccc;
  border-radius: 4px;
  font-size: 16px;
  background-color: #f9f9f9;
  color: #333;
}

input::placeholder {
  color: #aaa;
  font-style: italic;
}

input:focus {
  border-color: #007bff;
  outline: none;
  box-shadow: 0 0 5px rgba(0, 123, 255, 0.5);
}

.submit-button {
  width: 100%;
  padding: 10px;
  font-size: 16px;
  font-weight: bold;
  background-color: #28a745;
  color: white;
  border: none;
  border-radius: 5px;
  cursor: pointer;
  text-align: center;
}

.submit-button:hover {
  background-color: #218838;
}
</style>
