<template>
  <div class="admin-newsletter container">
    <div class="card">
      <h2 class="text-center">✉️ Envoyer une newsletter</h2>

      <div class="form-group">
        <label>Objet de la newsletter</label>
        <input v-model="subject" placeholder="Objet de la newsletter" class="form-control" />
      </div>

      <div class="form-group">
        <label>Contenu HTML</label>
        <textarea v-model="htmlContent" placeholder="Contenu HTML de la newsletter" class="form-control textarea"></textarea>
      </div>

      <div class="text-center mt-3">
        <button @click="send" class="btn btn-success">Envoyer</button>
      </div>

      <p v-if="successMessage" class="alert alert-info mt-3 text-center">{{ successMessage }}</p>
    </div>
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
          this.successMessage = "✅ Newsletter envoyée à tous les abonnés.";
          this.subject = "";
          this.htmlContent = "";
        } else {
          this.successMessage = "❌ Erreur : " + (res.data?.message || "Échec inconnu.");
        }
      } catch (err) {
        console.error(err);
        this.successMessage = "❌ Erreur inattendue lors de l’envoi.";
      }
    }
  },
};
</script>

<style scoped>
.container {
  max-width: 700px;
  margin: 3rem auto;
}

.card {
  background: #fdfdfd;
  border: 1px solid #ddd;
  border-radius: 12px;
  padding: 2rem;
  box-shadow: 0 4px 12px rgba(0,0,0,0.05);
}

h2 {
  margin-bottom: 2rem;
  font-size: 1.8rem;
  color: #28a745;
}

.form-group {
  margin-bottom: 1.5rem;
}

.form-control {
  width: 100%;
  padding: 0.75rem;
  font-size: 1rem;
  border: 1px solid #ccc;
  border-radius: 8px;
}

.textarea {
  min-height: 150px;
  resize: vertical;
}

.btn {
  padding: 0.6rem 1.5rem;
  font-size: 1rem;
  border-radius: 6px;
}

.alert {
  font-weight: 500;
}
</style>
