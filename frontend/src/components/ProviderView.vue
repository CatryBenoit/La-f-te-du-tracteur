<template>
  <div class="container">
    <br>
    <br>
    <p>Votre page a été visitée {{this.counter}} fois</p>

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
          <th scope="col">Link</th>
          <th scope="col">Horaires</th>
          <th scope="col">Actions</th>
        </tr>
        </thead>
        <tbody>
        <tr v-for="(event, index) in user.planning" :key="index">
          <td>{{ event.title }}</td>
          <td>{{ event.description }}</td>
          <td><img :src="event.image_path" alt="Image de l'événement" class="event-image"/></td>
          <td>
            <ul>
              <li v-for="(schedule, sIndex) in event.schedules" :key="sIndex">
                <!--{{ schedule.id }}-->
                {{ formatDate(schedule.start_time) }} - {{ formatDate(schedule.end_time) }}
                <button class="btn btn-outline-danger" @click="deleteProviderSchedule(schedule)">Supprimer</button>
              </li>
            </ul>
            <!-- formulaire ajout horaires -->
            <div>
              <button class="btn btn-outline-success mt-2" @click="toggleAddScheduleForm(event.id)">
                Ajouter un horaire
              </button>
              <div v-if="showAddScheduleForm[event.id]" class="mt-3">
                <form @submit.prevent="submitAddSchedule(event.id)">
                  <div class="form-group">
                    <label for="startTime">Heure de début</label>
                    <input
                        type="time"
                        id="startTime"
                        class="form-control"
                        v-model="newSchedule.start_time"
                        required
                    />
                  </div>
                  <div class="form-group">
                    <label for="endTime">Heure de fin</label>
                    <input
                        type="time"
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

      <!-- formulaire ajout événement -->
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
          <div class="form-group">
            <label for="eventImage">Image</label>
            <input
                type="file"
                id="eventImage"
                class="form-control"
                @change="handleFileUpload"
                accept="image/*"
            />
          </div>
          <button type="submit" class="btn btn-success">Valider</button>
          <button type="button" class="btn btn-secondary ml-2" @click="toggleAddEventForm">Annuler</button>
        </form>
      </div>
    </div>
    <div v-if="activeTab === 'link'">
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
        <tr>
          <th scope="row">Image</th>
          <td>
            <img :src="user.imageUrl" alt="Image utilisateur" class="event-image" />
          </td>
        </tr>
        </tbody>
      </table>

      <!-- Formulaire de modification -->
      <div>
        <button class="btn btn-outline-primary" @click="toggleEditUserForm">Modifier vos informations</button>
      </div>

      <div v-if="isEditingUser" class="mt-4">
        <form @submit.prevent="submitEditUser">
          <div class="form-group">
            <label for="userTitle">Titre</label>
            <input
                type="text"
                id="userTitle"
                class="form-control"
                v-model="newProviderInfo.title"
                required
            />
          </div>
          <div class="form-group">
            <label for="userDescription">Description</label>
            <textarea
                id="userDescription"
                class="form-control"
                v-model="newProviderInfo.description"
                required
            ></textarea>
          </div>
          <div class="form-group">
            <label for="userImage">Image</label>
            <input
                type="file"
                id="userImage"
                class="form-control"
                @change="handleImageChange"
                accept="image/*"
            />
          </div>
          <button type="submit" class="btn btn-success">Valider</button>
          <button
              type="button"
              class="btn btn-secondary ml-2"
              @click="toggleEditUserForm"
          >
            Annuler
          </button>
        </form>
      </div>
    </div>

  </div>
</template>

<script>
import {mapActions, mapState} from "vuex";
import {createEventFromAPI, deleteEventDatesFromAPI, getCounter} from "@/services/event.service";
import {putProviderData} from "@/services/user.service";

export default {
  name: "ProviderView",
  data() {
    return {
      counter: 0,
      activeTab: "active",
      showAddEventForm: false,
      showAddScheduleForm: {},
      newEvent: {
        title: "",
        description: "",
      },
      newSchedule: {
        start_time: "",
        end_time: "",
      },
      newProviderInfo: {
        title: "",
        description: "",
      },
      eventImage: null,
      isEditingUser: false,
      userImage: null,
    };
  },
  computed: {
    ...mapState(["user"]),
  },
  methods: {
    ...mapActions([
      "fetchUserPlanningByProvider",
      "deleteProviderEvent",
      "addProviderEvent",
      "addProviderSchedule",
      "fetchUser"
    ]),
    setActiveTab(tabName) {
      this.activeTab = tabName;
    },
    formatDate(timeString) {
      if (!timeString) return "—"; // Gérer les cas où la valeur est absente
      const [hours, minutes] = timeString.split(":");
      return `${hours}h${minutes}`;
    },
    handleFileUpload(event) {
      this.eventImage = event.target.files[0]; // Récupère le fichier sélectionné
    },
    async deleteEvent(event) {
      try {
        await this.deleteProviderEvent(event.id);
        console.log(`Événement ${event.title} supprimé avec succès.`);
        await this.fetchUserPlanningByProvider(this.user.id);
      } catch (error) {
        console.error(`Erreur lors de la suppression de l'événement : ${error.message}`);
      }
    },
    async deleteProviderSchedule(schedule) {
      try {
        console.log(schedule);
        console.log("delete", schedule.id);
        await deleteEventDatesFromAPI({dateId: schedule.id});
        await this.fetchUserPlanningByProvider(this.user.id);
      } catch (error) {
        console.error(`Erreur lors de la suppression de l'horaire : ${error.message}`);
      }
    },
    toggleAddEventForm() {
      this.showAddEventForm = !this.showAddEventForm;
    },
    populateProviderInfo() {
      this.newProviderInfo = {
        title: this.user.title,
        description: this.user.description,
      };
      this.userImage = this.user.imageUrl;
    },
    toggleEditUserForm() {
      if (!this.isEditingUser) {
        this.populateProviderInfo(); // Remplit les champs avec les données actuelles
      }
      this.isEditingUser = !this.isEditingUser;
    },
    async submitAddEvent() {
      try {
        const newEvent = this.newEvent;
        //const providerId = this.user.id;

        //await this.addProviderEvent({newEvent, providerId});
        await createEventFromAPI({title: newEvent.title, description: newEvent.description, image: this.eventImage});

        console.log(`Événement "${newEvent.title}" ajouté avec succès.`);
        this.showAddEventForm = false;
        this.newEvent = {title: "", description: ""};
        await this.fetchUserPlanningByProvider(this.user.id);
      } catch (error) {
        console.error(`Erreur lors de l'ajout de l'événement : ${error.message}`);
      }
    },
    async submitAddSchedule(eventId) {
      try {
        console.log("📌 Données envoyées :", {
          eventId,
          startTime: this.newSchedule.start_time,
          endTime: this.newSchedule.end_time
        });
        await this.addProviderSchedule({eventId, startTime: this.newSchedule.start_time, endTime: this.newSchedule.end_time});

        console.log(`Horaire ajouté à l'événement ${eventId}.`);
        this.toggleAddScheduleForm(eventId);
        this.newSchedule = {start_time: "", end_time: ""};
        await this.fetchUserPlanningByProvider(this.user.id);
      } catch (error) {
        console.error(`Erreur lors de l'ajout de l'horaire : ${error.message}`);
      }
    },
    toggleAddScheduleForm(eventId) {
      this.$set(this.showAddScheduleForm, eventId, !this.showAddScheduleForm[eventId]);
    },
    async submitEditUser() {
      try {
        const updatedUserData = {
          title: this.newProviderInfo.title,
          description: this.newProviderInfo.description,
          imageUrl: this.userImage,
        };
        // Envoi des données au backend pour mettre à jour l'utilisateur
        const result = await putProviderData(updatedUserData);

        if (result) {
          console.log("Utilisateur mis à jour avec succès !");
          this.isEditingUser = false; // Ferme le formulaire après modification
        } else {
          console.error("Erreur lors de la mise à jour de l'utilisateur.");
        }
        await this.fetchUser();
      } catch (error) {
        console.error("Erreur lors de la soumission du formulaire : ", error);
      }
    },
    handleImageChange(event) {
      this.userImage = event.target.files[0]; // Sauvegarde l'image sélectionnée
    },
  },
  async mounted() {
    await this.fetchUserPlanningByProvider(this.user.id);
    this.counter = await getCounter(this.user.id);
  },
};
</script>

<style scoped>
.event-image {
  max-width: 100px; /* Ajuste la taille selon ton besoin */
  height: auto;
  border-radius: 5px; /* Coins arrondis pour un meilleur rendu */
}
</style>
