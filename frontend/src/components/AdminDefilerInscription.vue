<template>
  <div class="admin-container">
    <h2>Gestion des Inscriptions - Défilé de Tracteurs</h2>
    <table>
      <thead>
      <tr>
        <th>Prénom</th>
        <th>Nom</th>
        <th>Email</th>
        <th>Modèle de Tracteur</th>
        <th>Action</th>
      </tr>
      </thead>
      <tbody>
      <tr v-for="inscription in inscriptionsDefiler" :key="inscription.id">
        <td>{{ inscription.firstName }}</td>
        <td>{{ inscription.lastName }}</td>
        <td>{{ inscription.email }}</td>
        <td>{{ inscription.tractorModel }}</td>
        <td>
          <button
              class="confirm-btn"
              :disabled="inscription.confirmed"
              @click="confirmerInscription(inscription.id)">
            {{ inscription.confirmed ? 'Confirmé' : 'Confirmer' }}
          </button>
          <button
              class="refuse-btn"
              @click="refuserInscription(inscription.id)">
            Refuser
          </button>
        </td>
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
      inscriptionsDefiler: [],
    };
  },
  methods: {
    async fetchInscriptions() {
      const response = await dataController.getAllInscriptionsDefiler();
      if (response.error === 0) {
        this.inscriptionsDefiler = response.data;
      } else {
        alert("Erreur lors du chargement des inscriptions.");
      }
    },
    async confirmerInscription(id) {
      const inscription = this.inscriptionsDefiler.find(item => item.id === id);
      if (inscription) {
        inscription.confirmed = true;
        await dataController.updateInscriptionStatus(id, true);
      }
    },
    async refuserInscription(id) {
      this.inscriptionsDefiler = this.inscriptionsDefiler.filter(item => item.id !== id);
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

.confirm-btn:disabled {
  background-color: #ccc;
  cursor: not-allowed;
}

.refuse-btn {
  background-color: #dc3545;
}
</style>
