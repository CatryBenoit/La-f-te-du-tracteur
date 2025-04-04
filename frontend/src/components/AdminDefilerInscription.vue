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
        <th>Modèle</th>
        <th>Marque</th>
        <th>Chevaux</th>
        <th>Année</th>
        <th>Action</th>
      </tr>
      </thead>
      <tbody>
      <tr v-for="inscription in inscriptionsEnAttente" :key="inscription.id">
        <td>{{ inscription.user ? inscription.user.firstName : 'Non disponible' }}</td>
        <td>{{ inscription.user ? inscription.user.lastName : 'Non disponible' }}</td>
        <td>{{ inscription.user ? inscription.user.emailId : 'Non disponible' }}</td>
        <td>{{ inscription.tractor_model }}</td>
        <td>{{ inscription.tractor_brand }}</td>
        <td>{{ inscription.tractor_horsepower }} CV</td>
        <td>{{ inscription.tractor_year }}</td>
        <td>
          <button class="confirm-btn" @click="confirmerInscription(inscription.id)">Confirmer</button>
          <button class="refuse-btn" @click="refuserInscription(inscription.id)">Refuser</button>
        </td>
      </tr>
      </tbody>
    </table>

    <!-- Tableau des inscriptions confirmées -->
    <h3>Inscriptions confirmées</h3>
    <table>
      <thead>
      <tr>
        <th>Prénom</th>
        <th>Nom</th>
        <th>Email</th>
        <th>Modèle</th>
        <th>Marque</th>
        <th>Chevaux</th>
        <th>Année</th>
      </tr>
      </thead>
      <tbody>
      <tr v-for="inscription in inscriptionsConfirmees" :key="inscription.id">
        <td>{{ inscription.firstName }}</td>
        <td>{{ inscription.lastName }}</td>
        <td>{{ inscription.email }}</td>
        <td>{{ inscription.tractor_model }}</td>
        <td>{{ inscription.tractor_brand }}</td>
        <td>{{ inscription.tractor_horsepower }} CV</td>
        <td>{{ inscription.tractor_year }}</td>
      </tr>
      </tbody>
    </table>
  </div>
</template>


<script>
import { getRequest, putRequest, deleteRequest } from "@/services/axios.service";
import { fetchUserData } from "@/services/auth.service";

export default {
  data() {
    return {
      inscriptionsEnAttente: [],
      inscriptionsConfirmees: [],
      isLoading: false,
    };
  },
  methods: {
    async fetchInscriptions() {
      try {
        console.log("Fetching inscriptions...");

        // Récupérer les informations des défileurs
        const response = await getRequest("/api/defileurs", "AdminDefilerInscription");
        if (!response || !Array.isArray(response.data)) {
          console.error("Réponse des inscriptions invalide ou vide", response);
          alert("Les données des inscriptions sont incorrectes.");
          return;
        }

        // Associer les données des utilisateurs aux défileurs (facultatif)
        let inscriptions = await Promise.all(response.data.map(async (defileur) => {
          let defileurData = { ...defileur };

          // Vérifier si les informations de l'utilisateur sont nécessaires
          if (defileur.user_id) {
            // On essaye d'ajouter les informations de l'utilisateur
            try {
              const userResponse = await fetchUserData();  // Récupérer l'utilisateur avec l'ID
              if (userResponse && userResponse.data && userResponse.data.id === defileur.user_id) {
                defileurData = {
                  ...defileurData,
                  firstName: userResponse.data.firstName,
                  lastName: userResponse.data.lastName,
                  emailId: userResponse.data.emailId
                };
              }
            } catch (error) {
              console.error("Erreur lors de la récupération des informations utilisateur", error);
            }
          }

          return defileurData;  // Retourner les données combinées
        }));

        // Séparer les inscriptions en attente et confirmées en fonction du champ `validate`
        this.inscriptionsEnAttente = inscriptions.filter(item => !item.validate);
        this.inscriptionsConfirmees = inscriptions.filter(item => item.validate);

        console.log("Inscriptions récupérées et combinées:", inscriptions);
      } catch (error) {
        console.error("Erreur lors de la récupération des inscriptions:", error);
        alert("Erreur lors du chargement des inscriptions.");
      }
    },

    async confirmerInscription(id) {
      try {
        // Mettre à jour le champ 'validate' à true pour confirmer l'inscription
        const response = await putRequest(`/api/defileurs/${id}`, { validate: true }, "AdminDefilerInscription");

        // Rafraîchir la liste des inscriptions après la confirmation
        if (response.status === 200) {
          this.fetchInscriptions();
        }
      } catch (error) {
        console.error("Erreur lors de la confirmation:", error);
      }
    },

    async refuserInscription(id) {
      try {
        await deleteRequest(`/api/defileurs/${id}`, "AdminDefilerInscription");
        this.fetchInscriptions();
      } catch (error) {
        console.error("Erreur lors de la suppression:", error);
      }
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
