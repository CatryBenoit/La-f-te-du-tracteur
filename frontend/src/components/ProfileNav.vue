<template>
  <div class="container">
    <b-nav tabs justified>
      <b-nav-item :active="activeTab === 'active'" @click="setActiveTab('active')">Votre planning</b-nav-item>
      <b-nav-item :active="activeTab === 'link'" @click="setActiveTab('link')">Mes informations</b-nav-item>
      <b-nav-item v-if="role === 'admin'" :active="activeTab === 'gestion'" @click="setActiveTab('long-link')">Gestion
        des utilisateurs
      </b-nav-item>
    </b-nav>

    <!-- Contenu conditionnel -->
    <div v-if="activeTab === 'active'">
      <p>Votre planning</p>
      <table class="table table-bordered">
        <thead>
        <tr>
          <th scope="col">Horaire</th>
          <th scope="col">Activité</th>
        </tr>
        </thead>
        <tbody>
        <tr>
          <th scope="row">8h</th>
          <td></td>
        </tr>
        <tr>
          <th scope="row">9h</th>
          <td></td>
        </tr>
        <tr>
          <th scope="row">10h</th>
          <td></td>
        </tr>
        <tr>
          <th scope="row">11h</th>
          <td></td>
        </tr>
        <tr>
          <th scope="row">12h</th>
          <td>Repas</td>
        </tr>
        <tr>
          <th scope="row">13h</th>
          <td></td>
        </tr>
        <tr>
          <th scope="row">14h</th>
          <td>Défilé</td>
        </tr>
        <tr>
          <th scope="row">15h</th>
          <td></td>
        </tr>
        <tr>
          <th scope="row">16h</th>
          <td></td>
        </tr>
        <tr>
          <th scope="row">17h</th>
          <td></td>
        </tr>
        <tr>
          <th scope="row">18h</th>
          <td></td>
        </tr>
        </tbody>
      </table>
    </div>


    <div v-if="activeTab === 'link'">
      <p>Contenu pour l'onglet Link.</p>

      <table class="table table-bordered">
        <thead>
        <tr>
          <th>ID</th>
          <th>Login</th>
          <th>Nom</th>
          <th>Prénom</th>
          <th>Email</th>
        </tr>
        </thead>
        <tbody>
        <tr>
          <td>{{ user.name }}</td>
          <td>{{ user.login }}</td>
          <td>{{ user.name }}</td>
          <td>{{ user.firstName }}</td>
          <td>{{ user.mail || user.email }}</td>
        </tr>
        </tbody>
      </table>
    </div>


    <div v-if="activeTab === 'long-link'">
      <p>Contenu pour l'onglet Link with a long name.</p>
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
          <td>{{ user.firstName }}</td>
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
import {getAllUsers, getUserByLogin} from '@/datasource/dataController'

export default {
  data() {
    return {
      activeTab: 'active', // Onglet actif par défaut
      role: sessionStorage.getItem('role'),
      users: [],
      user: null,
      login: sessionStorage.getItem('login'),
    };
  },
  mounted() {
    this.fetchUsers();
    this.fetchUserByLogin();
  },
  methods: {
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
    async fetchUserByLogin() {
      try {
        this.user = await getUserByLogin(this.login);
        console.log(this.user);
      } catch (error) {
        console.error('Error fetching user:', error);
      }
    }
  }
};
</script>
