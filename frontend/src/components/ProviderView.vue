<template>
  <div class="container">
    <br>
    <br>
    <p>Votre page a été visitée {{this.counter[this.user.id]}} fois</p>

    <b-nav tabs justified>
      <b-nav-item :active="activeTab === 'active'" @click="setActiveTab('active')">Vos évènements</b-nav-item>
      <b-nav-item :active="activeTab === 'link'" @click="setActiveTab('link')">Vos informations</b-nav-item>
    </b-nav>

    <div v-if="activeTab === 'active'">
      <table class="table table-bordered">
        <thead>
        <tr>
          <th scope="col">Titre</th>
          <th scope="col">Description</th>
          <th scope="col">Horaires</th>
        </tr>
        </thead>
        <tbody>
        <tr v-for="(event, index) in user.planning" :key="index">
          <td>{{ event.title }}</td>
          <td>{{ event.description }}</td>
          <td>
            <ul>
              <li v-for="(schedule, sIndex) in event.schedules" :key="sIndex">
                {{ schedule.id }}
                {{ formatDate(schedule.start_time) }} - {{ formatDate(schedule.end_time) }}
                <button class="btn btn-outline-danger" @click="deleteProviderSchedule(schedule)">Supprimer</button>
              </li>
            </ul>
            <!-- Formulaire pour ajouter des horaires -->
            <div>
              <button class="btn btn-outline-success mt-2" @click="toggleAddScheduleForm(event.id)">
                Ajouter un horaire
              </button>
              <div v-if="showAddScheduleForm[event.id]" class="mt-3">
                <form @submit.prevent="submitAddSchedule(event.id)">
                  <div class="form-group">
                    <label for="startTime">Heure de début</label>
                    <input
                        type="datetime-local"
                        id="startTime"
                        class="form-control"
                        v-model="newSchedule.start_time"
                        required
                    />
                  </div>
                  <div class="form-group">
                    <label for="endTime">Heure de fin</label>
                    <input
                        type="datetime-local"
                        id="endTime"
                        class="form-control"
                        v-model="newSchedule.end_time"
                        required
                    />
                  </div>
                  <button type="submit" class="btn btn-success">Valider</button>
                  <button
                      type="button"
                      class="btn btn-secondary ml-2"
                      @click="toggleAddScheduleForm(event.id)"
                  >
                    Annuler
                  </button>
                </form>
              </div>
            </div>
          </td>
          <td>
            <button class="btn btn-outline-danger" @click="deleteEvent(event)">Supprimer</button>
          </td>
        </tr>
        </tbody>
      </table>

      <button class="btn btn-outline-success" @click="toggleAddEventForm">Ajouter un événement</button>

      <!-- Formulaire pour ajouter un événement -->
      <div v-if="showAddEventForm" class="mt-4">
        <form @submit.prevent="submitAddEvent">
          <div class="form-group">
            <label for="eventTitle">Titre</label>
            <input
                type="text"
                id="eventTitle"
                class="form-control"
                v-model="newEvent.title"
                required
            />
          </div>
          <div class="form-group">
            <label for="eventDescription">Description</label>
            <textarea
                id="eventDescription"
                class="form-control"
                v-model="newEvent.description"
                required
            ></textarea>
          </div>
          <button type="submit" class="btn btn-success">Valider</button>
          <button type="button" class="btn btn-secondary ml-2" @click="toggleAddEventForm">Annuler</button>
        </form>
      </div>
    </div>


    <div v-if="activeTab==='link'">
      <table class="table table-bordered">
        <tbody>
        <tr>
          <th scope="row">Titre</th>
          <td>{{ user.title }}</td>
        </tr>
        <tr>
          <th scope="row">Description</th>
          <td>{{ user.description }}</td>
        </tr>
        </tbody>
      </table>
    </div>

  </div>
</template>

<script>
import {mapActions, mapState} from "vuex";
import {deleteSchedule} from "@/services/services";

export default {
  name: "ProviderView",
  data() {
    return {
      activeTab: "active", // Onglet actif par défaut
      showAddEventForm: false, // État du formulaire d'ajout d'événement
      showAddScheduleForm: {}, // Gestion de l'état du formulaire d'ajout d'horaires par événement
      newEvent: {
        title: "",
        description: "",
      },
      newSchedule: {
        start_time: "",
        end_time: "",
      },
    };
  },
  computed: {
    ...mapState(["user", "counter"]),
  },
  methods: {
    ...mapActions([
      "fetchUserPlanningByProvider",
      "deleteProviderEvent",
      "addProviderEvent",
      "addProviderSchedule",
    ]),
    setActiveTab(tabName) {
      this.activeTab = tabName; // Met à jour l'onglet actif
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
    async deleteEvent(event) {
      try {
        await this.deleteProviderEvent(event.id);
        console.log(`Événement ${event.title} supprimé avec succès.`);
      } catch (error) {
        console.error(`Erreur lors de la suppression de l'événement : ${error.message}`);
      }
    },
    async deleteProviderSchedule(schedule) {
      try {
        await deleteSchedule(schedule.id);
        await this.fetchUserPlanningByProvider(this.user.id);
      } catch (error) {
        console.error(`Erreur lors de la suppression de l'horaire : ${error.message}`);
      }
    },
    toggleAddEventForm() {
      this.showAddEventForm = !this.showAddEventForm;
    },
    async submitAddEvent() {
      try {
        const newEvent = this.newEvent;
        const providerId = this.user.id;

        await this.addProviderEvent({newEvent, providerId});

        console.log(`Événement "${newEvent.title}" ajouté avec succès.`);
        this.showAddEventForm = false; // Masquer le formulaire après ajout
        this.newEvent = {title: "", description: ""}; // Réinitialiser le formulaire
      } catch (error) {
        console.error(`Erreur lors de l'ajout de l'événement : ${error.message}`);
      }
    },
    async submitAddSchedule(eventId) {
      try {
        const newSchedule = this.newSchedule;
        console.log('vue', newSchedule, eventId);
        await this.addProviderSchedule({newSchedule, eventId});

        console.log(`Horaire ajouté à l'événement ${eventId}.`);
        this.toggleAddScheduleForm(eventId); // Masquer le formulaire après ajout
        this.newSchedule = {start_time: "", end_time: ""}; // Réinitialiser le formulaire
      } catch (error) {
        console.error(`Erreur lors de l'ajout de l'horaire : ${error.message}`);
      }
    },
    toggleAddScheduleForm(eventId) {
      this.$set(this.showAddScheduleForm, eventId, !this.showAddScheduleForm[eventId]);
    },
  },
  created() {
    this.fetchUserPlanningByProvider(this.user.id);
  },
};
</script>

<style scoped>
/* Ajoutez vos styles ici si nécessaire */
</style>
