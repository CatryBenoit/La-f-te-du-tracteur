<template>
  <div class="admin-container">
    <h2>Gestion des Inscriptions - Défilé de Tracteurs</h2>

    <!-- Tableau des demandes en attente -->
    <h3>Demandes en attente</h3>
    <table>
      <thead>
      <tr>
        <th>Prénom</th>
        <th>Nom</th>
        <th>Email</th>
        <th>Modèle de Tracteur</th>
        <th>Marque de Tracteur</th>
        <th>Chevaux</th>
        <th>Action</th>
      </tr>
      </thead>
      <tbody>
      <tr v-for="inscription in inscriptionsEnAttente" :key="inscription.id">
        <td>{{ inscription.firstName }}</td>
        <td>{{ inscription.lastName }}</td>
        <td>{{ inscription.email }}</td>
        <td>{{ inscription.tractorModel }}</td>
        <td>{{ inscription.tractorBrand }}</td> <!-- Marque du tracteur -->
        <td>{{ inscription.tractorHorsepower }} CV</td> <!-- Chevaux du tracteur -->
        <td>
          <button class="confirm-btn" @click="confirmerInscription(inscription.id)">Confirmer</button>
          <button class="refuse-btn" @click="refuserInscription(inscription.id)">Refuser</button>
        </td>
      </tr>
      </tbody>
    </table>

    <!-- Tableau des demandes acceptées -->
    <h3>Inscriptions confirmées</h3>
    <table>
      <thead>
      <tr>
        <th>Prénom</th>
        <th>Nom</th>
        <th>Email</th>
        <th>Modèle de Tracteur</th>
        <th>Marque de Tracteur</th>
        <th>Chevaux</th>
      </tr>
      </thead>
      <tbody>
      <tr v-for="inscription in inscriptionsConfirmees" :key="inscription.id">
        <td>{{ inscription.firstName }}</td>
        <td>{{ inscription.lastName }}</td>
        <td>{{ inscription.email }}</td>
        <td>{{ inscription.tractorModel }}</td>
        <td>{{ inscription.tractorBrand }}</td> <!-- Marque du tracteur -->
        <td>{{ inscription.tractorHorsepower }} CV</td> <!-- Chevaux du tracteur -->
      </tr>
      </tbody>
    </table>
  </div>
</template>

<script>
import dataController from "@/datasource/dataController";

export default {
  data() {
    return {
      inscriptionsEnAttente: [],
      inscriptionsConfirmees: []
    };
  },
  methods: {
    async fetchInscriptions() {
      const response = await dataController.getAllInscriptionsDefiler();
      if (response.error === 0) {
        this.inscriptionsEnAttente = response.data.filter(item => !item.confirmed);
        this.inscriptionsConfirmees = response.data.filter(item => item.confirmed);
        console.log(this.inscriptionsEnAttente.map(item => item.id));
      } else {
        alert("Erreur lors du chargement des inscriptions.");
      }
    },
    async confirmerInscription(id) {
      const inscription = this.inscriptionsEnAttente.find(item => item.id === id);
      if (inscription) {
        inscription.confirmed = true;
        await dataController.updateInscriptionStatus(id, true);
        this.inscriptionsEnAttente = this.inscriptionsEnAttente.filter(item => item.id !== id);
        this.inscriptionsConfirmees.push(inscription);
      }
    },
    async refuserInscription(id) {
      this.inscriptionsEnAttente = this.inscriptionsEnAttente.filter(item => item.id !== id);
      await dataController.deleteInscription(id);
    }
  },
  mounted() {
    this.fetchInscriptions();
  }
};
</script>

<style scoped>
.admin-container {
  padding: 20px;
  background: #f9f9f9;
  border-radius: 8px;
  box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
}

h2, h3 {
  text-align: center;
  color: #2e8b57;
  margin-bottom: 15px;
}

table {
  width: 100%;
  border-collapse: collapse;
  margin-bottom: 20px;
}

th, td {
  padding: 10px;
  text-align: left;
  border: 1px solid #ccc;
}

button {
  padding: 5px 10px;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  margin: 2px;
}

.confirm-btn {
  background-color: #28a745;
}

.refuse-btn {
  background-color: #dc3545;
}
</style>
