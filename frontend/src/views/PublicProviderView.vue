<template>
  <div class="container">
    <h1 class="my-4">{{ provider.title }}</h1>
    <p class="mb-4">{{ provider.description }}</p>

    <h2>Activités disponibles</h2>
    <div v-if="provider.activities.length">
      <table class="table table-bordered">
        <thead>
        <tr>
          <th scope="col">Titre</th>
          <th scope="col">Description</th>
          <th scope="col">Horaires</th>
          <th scope="col">Action</th>
        </tr>
        </thead>
        <tbody>
        <tr v-for="(activity, index) in provider.activities" :key="index">
          <td>{{ activity.title }}</td>
          <td>{{ activity.description }}</td>
          <td>
            <ul>
              <li v-for="(schedule, sIndex) in activity.schedules" :key="sIndex">
                {{ formatDate(schedule.start_time) }} - {{ formatDate(schedule.end_time) }}
              </li>
            </ul>
          </td>
          <td>
            <button class="btn btn-outline-primary" @click="registerForActivity(activity)">
              S'inscrire
            </button>
          </td>
        </tr>
        </tbody>
      </table>
    </div>
    <div v-else>
      <p>Aucune activité disponible pour le moment.</p>
    </div>

    <button class="btn btn-outline-secondary my-4" @click="showContactForm = !showContactForm">
      Contact
    </button>

    <div v-if="showContactForm" class="mt-4">
      <h2>Contactez-nous</h2>
      <form @submit.prevent="submitContactForm">
        <div class="mb-3">
          <label for="name" class="form-label">Nom</label>
          <input type="text" id="name" v-model="contactForm.name" class="form-control" required />
        </div>
        <div class="mb-3">
          <label for="email" class="form-label">Email</label>
          <input type="email" id="email" v-model="contactForm.email" class="form-control" required />
        </div>
        <div class="mb-3">
          <label for="subject" class="form-label">Objet</label>
          <input type="text" id="subject" v-model="contactForm.subject" class="form-control" required />
        </div>
        <div class="mb-3">
          <label for="message" class="form-label">Message</label>
          <textarea id="message" v-model="contactForm.message" class="form-control" rows="4" required></textarea>
        </div>
        <button type="submit" class="btn btn-primary">Envoyer</button>
      </form>
    </div>
  </div>
</template>

<script>
import { mapActions, mapState } from "vuex";
import { getPublicProviderDetails } from "@/services/services";

export default {
  name: "PublicProviderView",
  data() {
    return {
      provider: {
        name: "",
        description: "",
        activities: [],
      },
      showContactForm: false,
      contactForm: {
        name: "",
        email: "",
        subject: "",
        message: "",
      },
    };
  },
  computed: {
    ...mapState(["counteruser", "user"]),
  },
  methods: {
    ...mapActions(["fetchProviderDetails", "addActivityToPlanning", "incrementCounter"]),
    async loadProviderData() {
      try {
        const providerId = parseInt(this.$route.params.id);
        const response = await getPublicProviderDetails(providerId);
        if (response.error === 0) {
          this.provider = response.data.provider; // Assurez-vous d'utiliser la clé correcte
        } else {
          console.error("Erreur API :", response.data);
          alert("Impossible de charger les données du prestataire.");
        }
      } catch (error) {
        console.error("Erreur lors du chargement des données du prestataire :", error);
        alert("Une erreur est survenue.");
      }
    },
    formatDate(dateString) {
      const options = {
        year: "numeric",
        month: "short",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      };
      return new Date(dateString).toLocaleString("fr-FR", options);
    },
    async registerForActivity(activity) {
      try {
        let id = this.user.id;
        if (!id) {
          alert("Vous devez vous connecter pour vous inscrire à une activité.");
          return;
        }
        await this.addActivityToPlanning({activity, id});
        alert("Inscription réussie !");
      } catch (error) {
        console.error("Erreur lors de l'inscription :", error);
        alert("Une erreur est survenue lors de l'inscription.");
      }
    },
    submitContactForm() {
      const {name, email, subject, message} = this.contactForm;
      alert(`Message envoyé par ${name} (${email}) :\n\nSujet : ${subject}\n\nMessage : ${message}`);
      this.showContactForm = false;
      this.contactForm = {name: "", email: "", subject: "", message: ""}; // Réinitialise le formulaire
    },
  },
  created() {
    this.loadProviderData();
    this.incrementCounter(Number(this.$route.params.id));
  },
};
</script>

<style scoped>
/* Ajoutez des styles personnalisés si nécessaire */
</style>
