<template>
  <div>
    <input v-model="email" placeholder="Entrez votre email" class="form-control" />
    <button @click="subscribe" class="btn btn-primary mt-2">S'abonner</button>
    <p v-if="message" class="mt-2">{{ message }}</p>
  </div>
</template>

<script>
import { postRequest } from '@/services/axios.service';

export default {
  data() {
    return {
      email: "",
      message: ""
    };
  },
  methods: {
    async subscribe() {
      if (!this.email) {
        this.message = "Veuillez entrer une adresse email.";
        return;
      }

      const res = await postRequest("api/newsletter/subscribe", { email: this.email }, "Newsletter Subscription");

      if (!res.error) {
        this.message = "Abonnement réussi ! Vérifiez votre boîte mail.";
        this.email = "";
      } else {
        this.message = "Erreur : " + (res.data?.message || "Impossible de s'abonner.");
      }
    }
  }
}
</script>
