<template>
  <div class="container">
    <h1 class="my-4">{{ provider.title }}</h1>
    <img :src="provider.imageUrl" alt="Image du prestataire" class="provider-image mb-4" v-if="provider.imageUrl" />
    <p class="mb-4">{{ provider.description }}</p>

    <h2>Activités disponibles</h2>
    <div v-if="provider.activities.length">
      <table class="table table-bordered">
        <thead>
        <tr>
          <th scope="col">Titre</th>
          <th scope="col">Description</th>
          <th scope="col">Horaires</th>
        </tr>
        </thead>
        <tbody>
        <tr v-for="(activity, index) in provider.activities" :key="index">
          <td>{{ activity.title }}</td>
          <td>{{ activity.description }}</td>
          <td>
            <ul>
              <li v-for="(schedule, sIndex) in activity.schedules" :key="sIndex" class="d-flex justify-content-between align-items-center">
                <span>{{ schedule.start_time }} - {{ schedule.end_time }}</span>
                <button class="btn btn-outline-primary" @click="registerForActivity(schedule.id, user.id)">
                  S'inscrire
                </button>
              </li>
            </ul>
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
import { mapState, mapActions } from "vuex";
import {getEventsByProviderFromAPI, getProviderFromAPI, increaseCounter, register} from "@/services/event.service";

export default {
  name: "PublicProviderView",
  data() {
    return {
      provider: {
        id: null,
        title: "",
        description: "",
        imageUrl: "",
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
    ...mapState(["user"]),
  },
  methods: {
    ...mapActions(["addActivityToPlanning"]),
    async loadProviderData() {
      try {
        const providerId = parseInt(this.$route.params.id);
        console.log("providerId", providerId);
        const response = await getProviderFromAPI(providerId);
        if (response) {
          this.provider.id = response.id;
          this.provider.title = response.title;
          this.provider.description = response.description;
          this.provider.imageUrl = response.imageUrl;
        } else {
          alert("Impossible de charger les données du prestataire.");
        }
        await increaseCounter(this.provider.id);
      } catch (error) {
        console.error("Erreur lors du chargement des données du prestataire :", error);
      }
      let planning = await getEventsByProviderFromAPI(this.provider.id);
      this.provider.activities = planning;
    },
    async registerForActivity(activity_id, user_id) {
      if (!this.user || !this.user.id) {
        alert("Vous devez être connecté pour vous inscrire.");
        return;
      }
      try {
        await register({ eventDateId: activity_id, clientId: user_id });
        alert("Inscription réussie !");
      } catch (error) {
        console.error("Erreur d'inscription :", error);
        alert("Une erreur est survenue lors de l'inscription.");
      }
    },
    submitContactForm() {
      alert(`Message envoyé par ${this.contactForm.name} (${this.contactForm.email}) :\n\nSujet : ${this.contactForm.subject}\n\nMessage : ${this.contactForm.message}`);
      this.showContactForm = false;
      this.contactForm = { name: "", email: "", subject: "", message: "" };
    },
  },
  created() {
    this.loadProviderData();
  },
};
</script>

<style scoped>
.provider-image {
  max-width: 100%;
  height: auto;
  border-radius: 10px;
}
</style>
