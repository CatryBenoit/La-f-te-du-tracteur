<template>
  <div class="container">
    <b-nav tabs justified>
      <b-nav-item :active="activeTab === 'active'" @click="setActiveTab('active')">Votre planning</b-nav-item>
      <b-nav-item :active="activeTab === 'link'" @click="setActiveTab('link')">Mes informations</b-nav-item>
      <b-nav-item v-if="user.role === 'admin'" :active="activeTab === 'gestion'" @click="setActiveTab('long-link')">
        Gestion
        des utilisateurs
      </b-nav-item>
    </b-nav>

    <!-- Contenu conditionnel -->
    <div v-if="activeTab === 'active'">
      <table class="table table-bordered">
        <thead>
        <tr>
          <th scope="col">Horaire</th>
          <th scope="col">Activité</th>
        </tr>
        </thead>
        <tbody>
        <tr v-for="(activity, index) in user.planning" :key="index">
          <td>{{ activity.title }}</td>
          <td>{{ activity.start }} {{ activity.end }}</td>
          <td>
            <div class="d-flex justify-content-end">
              <b-button-group>
                <b-button squared variant="outline-danger" @click="deleteActivity(activity)">Supprimer</b-button>
                <!--<b-button squared variant="outline-success" @click="addActivity(sessionStorage.getItem(login), hour, 'new event')">Ajouter</b-button>-->
              </b-button-group>
            </div>
          </td>
        </tr>
        </tbody>
      </table>
    </div>


    <div v-if="activeTab === 'link'">
      <table class="table table-bordered">
        <tbody>
        <tr>
          <th scope="row">Nom</th>
          <td>{{ user.login }}</td>
        </tr>
        <tr>
          <th scope="row">Name</th>
          <td>{{ user.name }}</td>
        </tr>
        <tr>
          <th scope="row">E-mail</th>
          <td>{{ user.email || user.mail }}</td>
        </tr>
        </tbody>
      </table>
    </div>


    <div v-if="activeTab === 'long-link'">
      <table class="table table-bordered">
        <thead>
        <tr>
          <th>ID</th>
          <th>Login</th>
          <th>Nom</th>
          <th>Prénom</th>
          <th>Email</th>
          <th>Rôle</th>
        </tr>
        </thead>
        <tbody>
        <tr v-for="user in users" :key="user.id">
          <td>{{ user.id }}</td>
          <td>{{ user.login }}</td>
          <td>{{ user.name }}</td>
          <td>{{ user.mail || user.email }}</td>
          <td>{{ user.role }}</td>
        </tr>
        </tbody>
      </table>
    </div>
    <div v-if="activeTab === 'disabled'">
      <p>Le contenu de Disabled est désactivé.</p>
    </div>
  </div>
</template>

<script>
import {getAllUsers, addPlanningEvent} from '@/datasource/dataController'
import {mapActions, mapState} from "vuex";

export default {
  data() {
    return {
      activeTab: 'active', // Onglet actif par défaut
      users: [],
      planning: []
    }
  },
  computed: {
    ...mapState(['user']),
  },
  mounted() {
    this.fetchUsers();
    this.loadPlanning();
  },
  methods: {
    ...mapActions(['getPlanning', 'deletePlanningEvent']),
    setActiveTab(tabName) {
      this.activeTab = tabName; // Met à jour l'onglet actif
    },
    async fetchUsers() {
      try {
        this.users = await getAllUsers();
      } catch (error) {
        console.error('Error fetching users:', error);
      }
    },
    async addActivity(login, hour, event) {
      try {
        await addPlanningEvent(login, hour, event);
      } catch (error) {
        console.error('Error adding planning event:', error);
      }
    },
    async loadPlanning() {
      try {
        if (this.user?.login) {
          this.planning = await this.getPlanning(this.user.id);
        } else {
          console.warn("User login is not available.");
        }
      } catch (error) {
        console.error('Error fetching planning:', error);
      }
    },
    async deleteActivity(activity) {
      try {
        console.log('vue');
        await this.deletePlanningEvent(activity);
      } catch (error) {
        console.error('Error deleting planning event:', error);
      }
    },
  }
};
</script>

<style scoped>
/* Ajout de Montserrat comme police par défaut */
.container {
  font-family: 'Montserrat', sans-serif;
}

.table th, .table td {
  font-size: 1rem;
}
</style>
