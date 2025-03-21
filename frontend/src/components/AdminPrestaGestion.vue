<template>
  <div class="admin-container">
    <h2>Liste des prestataires</h2>
    <table>
      <thead>
      <tr>
        <th>ID</th>
        <th>Nom</th>
        <th>Login</th>
        <th>Email</th>
        <th>Actions</th>
      </tr>
      </thead>
      <tbody>
      <tr v-for="user in filteredUsers" :key="user.id">
        <td>{{ user.id }}</td>
        <td>{{ user.name }}</td>
        <td>{{ user.login }}</td>
        <td>{{ user.email }}</td>
        <td>
          <button @click="editUser(user)">Modifier</button>
          <button @click="deleteUser(user.id)">Supprimer</button>
          <button @click="viewUserActivities(user)">Voir les activités</button>
        </td>
      </tr>
      </tbody>
    </table>

    <div v-if="selectedUser" class="edit-container">
      <h3>Modifier l'utilisateur</h3>
      <input v-model="selectedUser.name" placeholder="Nom" />
      <input v-model="selectedUser.login" placeholder="Login" />
      <input v-model="selectedUser.email" placeholder="Email" />
      <button @click="saveUser">Sauvegarder</button>
    </div>

    <!-- User Activities Section -->
    <div v-if="selectedUserActivities" class="activities-container">
      <h3>Activités de {{ selectedUserActivities.name }}</h3>
      <div class="activities-grid">
        <div v-for="activity in selectedUserActivities.activities" :key="activity.id" class="activity-card">
          <img :src="activity.imageUrl" :alt="activity.nomActivite" class="activity-image" />
          <h4>{{ activity.nomActivite }}</h4>
          <p>{{ activity.description }}</p>
          <button @click="viewActivityPopup(activity)">Voir l'image</button>
        </div>
      </div>
      <button @click="closeActivities">Fermer les activités</button>
    </div>
  </div>
</template>
<script>
export default {
  data() {
    return {
      users: [
        { id: 1, login: "jean", name: "Jean", email: "jean@gmail.com", user_type: "1" },
        { id: 2, login: "jaque", name: "Jaque", email: "jaque@gmail.com", user_type: "1" },
        { id: 3, login: "patrik", name: "Patrik", email: "patrik@gmail.com", user_type: "1" },
      ],
      selectedUser: null,
      selectedUserActivities: null, // To store activities of the selected user
      activities: [
        { id: 1, nomActivite: "Buvette", description: "Envie d’une pause ? La buvette vous accueille avec des snacks délicieux et des boissons pour petits et grands. Faites le plein d’énergie !", imageUrl: "iconRestaration.png", imagePopup: "buvette.jpg", type_activite_id: 1, prestataire_id: 1 },
        { id: 2, nomActivite: "Cours tracteur à pédale", description: "Prends les commandes d’un tracteur à pédales ! Une activité amusante où chaque enfant devient un petit pilote prêt à relever le défi d’une course palpitante.", imageUrl: "Course.png", imagePopup: "course_tracteur_pedales_2.png", type_activite_id: 2, prestataire_id: 2 },
        { id: 3, nomActivite: "Restauration", description: "Savourez le terroir ! Découvrez nos plats préparés avec des produits frais et de saison, directement issus des agriculteurs locaux. Une pause gourmande et authentique vous attend !", imageUrl: "iconRestaration.png", imagePopup: "restauration.jpg", type_activite_id: 1, prestataire_id: 3 },

      ]
    };
  },
  computed: {
    filteredUsers() {
      return this.users.filter(user => user.user_type === "1");
    }
  },
  methods: {
    editUser(user) {
      this.selectedUser = { ...user };
    },
    saveUser() {
      const index = this.users.findIndex(user => user.id === this.selectedUser.id);
      if (index !== -1) {
        this.$set(this.users, index, this.selectedUser);
      }
      this.selectedUser = null;
    },
    deleteUser(id) {
      this.users = this.users.filter(user => user.id !== id);
    },
    viewUserActivities(user) {
      // Filter activities for the selected user based on the prestataire_id
      this.selectedUserActivities = {
        name: user.name,
        activities: this.activities.filter(activity => activity.prestataire_id === user.id)
      };
    },
    closeActivities() {
      this.selectedUserActivities = null; // Close activities view
    },
    viewActivityPopup(activity) {
      alert(`Voir l'image de l'activité: ${activity.imagePopup}`);
    }
  }
};
</script>

<style scoped>
.admin-container {
  padding: 20px;
  background: #f9f9f9;
  border-radius: 8px;
  box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
  font-family: 'Arial', sans-serif;
}

h2 {
  text-align: center;
  color: #2e8b57;
  font-size: 2em;
  margin-bottom: 20px;
}

table {
  width: 100%;
  border-collapse: collapse;
}

table th, table td {
  padding: 10px;
  text-align: left;
  border: 1px solid #ccc;
}

button {
  padding: 5px 10px;
  background-color: #28a745;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  transition: background-color 0.3s ease;
}

button:hover {
  background-color: #218838;
}

button:disabled {
  background-color: #ccc;
  cursor: not-allowed;
}

.edit-container {
  margin-top: 20px;
  padding: 10px;
  background: #f1f1f1;
  border-radius: 8px;
}

.edit-container input {
  margin-bottom: 10px;
  padding: 8px;
  width: 100%;
  border: 1px solid #ccc;
  border-radius: 4px;
}

.edit-container button {
  padding: 8px 16px;
  background-color: #007bff;
}

.edit-container button:hover {
  background-color: #0056b3;
}

.activities-container {
  margin-top: 20px;
  padding: 15px;
  background: #e9f7f0;
  border-radius: 8px;
}

.activities-container h3 {
  margin-bottom: 20px;
  text-align: center;
}

.activities-container .activity-card {
  background: white;
  padding: 10px;
  margin-bottom: 15px;
  border: 1px solid #ccc;
  border-radius: 8px;
  text-align: center;
  max-width: 1900px;
}

.activities-container .activity-card img {
  width: 100%;
  height: auto;
  border-radius: 8px;

  margin-bottom: 10px;
}

.activities-container .activity-card h4 {
  font-size: 1.2em;
  margin-bottom: 10px;
}

.activities-container .activity-card p {
  font-size: 1em;
  color: #555;
}

.activities-container button {
  background-color: #007bff;
  color: white;
  padding: 8px 16px;
  border: none;
  border-radius: 4px;
}

.activities-container button:hover {
  background-color: #0056b3;
}

/* Grid layout for activities */
.activities-grid {

}

.activities-grid .activity-card {
  border-radius: 8px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
}
</style>
