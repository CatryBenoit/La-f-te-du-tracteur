<template>
  <div class="admin-container">
    <h2>Gestion des Inscriptions - Fête du Tracteur</h2>
    <img src="https://example.com/tractor-festival-banner.jpg" alt="Fête du Tracteur" class="banner" />
    <table>
      <thead>
      <tr>
        <th>Nom</th>
        <th>Prénom</th>
        <th>Email</th>
        <th>Présentation</th>
        <th>Confirmation</th>
      </tr>
      </thead>
      <tbody>
      <tr v-for="inscription in nonConfirmees" :key="inscription.id">
        <td>{{ inscription.nom }}</td>
        <td>{{ inscription.prenom }}</td>
        <td>{{ inscription.email }}</td>
        <td>{{ inscription.presentation }}</td>
        <td>
          <button
              :disabled="inscription.confirmée"
              @click="confirmerInscription(inscription.id)">
            {{ inscription.confirmée ? 'Confirmée' : 'Confirmer' }}
          </button>
        </td>
      </tr>
      </tbody>
    </table>
  </div>
</template>

<script>
// Importer le fichier JS contenant les inscriptions
import { inscriptions } from '@/datasource/test.js';

export default {
  data() {
    return {
      inscriptions: inscriptions
    };
  },
  computed: {
    nonConfirmees() {
      return this.inscriptions.filter(inscription => !inscription.confirmée);
    }
  },
  methods: {
    confirmerInscription(id) {
      const inscription = this.inscriptions.find(inscription => inscription.id === id);
      if (inscription) {
        inscription.confirmée = true;
      }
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

.banner {
  width: 100%;
  height: auto;
  margin-bottom: 20px;
  border-radius: 8px;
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
}

button:disabled {
  background-color: #ccc;
  cursor: not-allowed;
}

.footer {
  margin-top: 20px;
  text-align: center;
  font-size: 1.1em;
  color: #2e8b57;
}

.tractor-icon {
  width: 50px;
  height: auto;
  margin-top: 10px;
}
</style>
