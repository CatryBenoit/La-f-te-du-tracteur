<template>
  <div class="container">
    <b-nav tabs justified>
      <b-nav-item :active="activeTab === 'active'" @click="setActiveTab('active')">
        {{ $t('tabs.schedule') }}
      </b-nav-item>
      <b-nav-item :active="activeTab === 'link'" @click="setActiveTab('link')">
        {{ $t('tabs.info') }}
      </b-nav-item>
      <b-nav-item v-if="user.role === 'admin'" :active="activeTab === 'gestion'" @click="setActiveTab('long-link')">
        {{ $t('tabs.management') }}
      </b-nav-item>
    </b-nav>

    <!-- Schedule Tab -->
    <div v-if="activeTab === 'active'">
      <table class="table table-bordered">
        <thead>
        <tr>
          <th scope="col">{{ $t('schedule.activity') }}</th>
          <th scope="col">{{ $t('schedule.description') }}</th>
          <th scope="col">{{ $t('schedule.time') }}</th>
          <th scope="col">{{ $t('schedule.actions') }}</th>
        </tr>
        </thead>
        <tbody>
        <tr v-for="(activity, index) in planning" :key="index">
          <td>{{ activity.EventDate.Event.title }}</td>
          <td>{{ activity.EventDate.Event.description }}</td>
          <td>{{ activity.EventDate.start_time }} - {{ activity.EventDate.end_time }}</td>
          <td>
            <div class="d-flex justify-content-end">
              <b-button-group>
                <b-button squared variant="outline-danger" @click="deleteActivity(activity.id)">
                  {{ $t('schedule.delete') }}
                </b-button>
              </b-button-group>
            </div>
          </td>
        </tr>
        </tbody>
      </table>
    </div>

    <!-- User Info Tab -->
    <div v-if="activeTab === 'link'">
      <table class="table table-bordered">
        <tbody>
        <tr>
          <th scope="row">{{ $t('userInfo.firstName') }}</th>
          <td>{{ user.firstName }}</td>
        </tr>
        <tr>
          <th scope="row">{{ $t('userInfo.lastName') }}</th>
          <td>{{ user.lastName }}</td>
        </tr>
        <tr>
          <th scope="row">{{ $t('userInfo.email') }}</th>
          <td>{{ user.emailId }}</td>
        </tr>
        </tbody>
      </table>
    </div>

    <!-- User Management Tab -->
    <div v-if="activeTab === 'long-link'">
      <table class="table table-bordered">
        <thead>
        <tr>
          <th>{{ $t('userManagement.id') }}</th>
          <th>{{ $t('userManagement.login') }}</th>
          <th>{{ $t('userManagement.name') }}</th>
          <th>{{ $t('userManagement.firstName') }}</th>
          <th>{{ $t('userManagement.email') }}</th>
          <th>{{ $t('userManagement.role') }}</th>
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
      <p>{{ $t('messages.disabledContent') }}</p>
    </div>
  </div>
</template>

<script>
import {getAllUsers} from '@/datasource/dataController'
import {mapActions, mapState} from "vuex";
import {cancelRegistration, loadPlanning} from "@/services/event.service";

export default {
  data() {
    return {
      activeTab: 'active',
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
    async loadPlanning() {
      try {
        if (this.user?.id) {
          this.planning = await loadPlanning(this.user.id);
          console.log('Planning loaded:', this.planning);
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
        console.log(activity);
        await cancelRegistration(activity);
        await this.loadPlanning();
      } catch (error) {
        console.error('Error deleting planning event:', error);
      }
    },
  }
};
</script>

<style scoped>
.container {
  font-family: 'Montserrat', sans-serif;
}
.table th, .table td {
  font-size: 1rem;
}
</style>
