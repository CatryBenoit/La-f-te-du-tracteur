<template>
  <div class="admin-newsletter">
    <h2>Envoyer une newsletter</h2>
    <input v-model="subject" placeholder="Objet de la newsletter" class="input" />
    <textarea v-model="htmlContent" placeholder="Contenu HTML de la newsletter" class="textarea"></textarea>
    <button @click="send" class="button">Envoyer</button>
    <p v-if="successMessage" class="message">{{ successMessage }}</p>
  </div>
</template>

<script>
import { postRequest } from "@/services/axios.service";

export default {
  data() {
    return {
      subject: "",
      htmlContent: "",
      successMessage: "",
    };
  },
  methods: {
    async send() {
      try {
        const res = await postRequest("api/newsletter/send", {
          subject: this.subject,
          html: this.htmlContent,
        }, "Newsletter Send");

        console.log("Résultat :", res);

        if (!res.error) {
          this.successMessage = "Newsletter envoyée à tous les abonnés.";
          this.subject = "";
          this.htmlContent = "";
        } else {
          this.successMessage = "Erreur : " + (res.data?.message || "Échec inconnu.");
        }
      } catch (err) {
        console.error(err);
        this.successMessage = "Erreur inattendue lors de l’envoi.";
      }
    }

  },
};
</script>

<style scoped>
.input {
  width: 100%;
  margin-bottom: 1rem;
  padding: 0.5rem;
}
.textarea {
  width: 100%;
  height: 150px;
  margin-bottom: 1rem;
  padding: 0.5rem;
}
.button {
  background-color: #4CAF50;
  color: white;
  padding: 0.6rem 1.2rem;
  border: none;
  cursor: pointer;
}
.message {
  margin-top: 1rem;
  font-weight: bold;
  color: #333;
}
</style>
