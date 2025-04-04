<template xmlns:iconUrl="http://www.w3.org/1999/xhtml">
  <div id="emplacement">
    <!-- Conteneur flex pour la carte à gauche et les autres éléments à droite -->
    <div id="mainContainer">
      <!-- Section Carte -->
      <div id="boxMap">
        <l-map style="height: 100%" :zoom="zoom" :center="center">
          <l-tile-layer :url="url" :attribution="attribution"></l-tile-layer>

          <!-- marqueur san event -->
          <l-marker
              v-for="marker in markerVide"
              :key="marker.id"
              :lat-lng="marker.coords"
              @click="setIdemplacment(marker.id)"
          >
            <l-popup class="popup">
              <h3>Emplacement: {{ marker.id }}</h3>
            </l-popup>
            <l-icon ref="icon">
              <img
                  src="../assets/Localisation-picto-rouge.png"
                  alt="icon"
                  class="iconRestaration"
              />
            </l-icon>
          </l-marker>

          <l-marker
              v-for="marker in markers"
              :key="marker.id"
              :lat-lng="marker.coords"
              @click="setIdemplacment(marker.id)"
          >
            <l-popup class="popup">
              <h3>Emplacement: {{ marker.id }}</h3>
              <p>{{marker.titre}}</p>
              <p> id event :{{marker.idEvent}}</p>
              <button @click='deletelocalevent(marker.idEvent)'> dissocier</button>
            </l-popup>
            <l-icon ref="icon">
              <img
                  src="../assets/iconevalide.png"
                  alt="icon"
                  class="iconRestaration"
              />
            </l-icon>
          </l-marker>


        </l-map>
      </div>

      <!-- Section Liste d'activités et Formulaire -->
      <div id="rightSection">
        <!-- Formulaire pour associer une activité à un emplacement -->
        <div id="formSection">
          <h3>Associer une activité à un emplacement</h3>
          <form @submit.prevent="changeActiviteEmplacement(selectedEmplacement, selectedActivity)">
            <div>
              <label for="selectedEmplacement">Sélectionnez un emplacement :</label>
              <select v-model="selectedEmplacement" @change="onSelectionChange">
                <option disabled value="">Sélectionnez un emplacement</option>
                <option v-for="emplacement in emplacementVide" :key="emplacement.id" :value="emplacement.id">
                  Emplacement {{ emplacement.id }}
                </option>
              </select>

              <select v-model="selectedActivity" @change="onSelectionChange">
                <option disabled value="">Sélectionnez une activité</option>
                <option v-for="activite in eventSansemplacemente" :key="activite.id" :value="activite.id">
                  {{ activite.titre }}
                </option>
              </select>
            </div>
            <button type="submit" @click="assosier">Associer</button>
          </form>
        </div>

        <!-- Liste des activités sans emplacement -->
        <div id="activitiesSansEmplacement">
          <h3>Activités sans emplacement</h3>
          <ul class="activity-list">
            <li v-for="activite in eventSansemplacemente" :key="activite.id">
              {{ activite.titre }}
            </li>
          </ul>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { LMap, LTileLayer, LMarker, LIcon, LPopup } from 'vue2-leaflet';
import { Icon } from 'leaflet';
import services from '../services/services.js';
//import MapDataAdminService from '../services/mapAdmin.service';
import { getRequest, deleteRequest,postRequest } from '@/services/axios.service';

delete Icon.Default.prototype._getIconUrl;
Icon.Default.mergeOptions({
  iconRetinaUrl: require('leaflet/dist/images/marker-icon-2x.png'),
  iconUrl: require('leaflet/dist/images/marker-icon.png'),
  shadowUrl: require('leaflet/dist/images/marker-shadow.png'),
});

export default {
  components: {
    LMap,
    LTileLayer,
    LMarker,
    LIcon,
    LPopup,
  },
  async created() {
    await this.LoadData();
  },
  methods: {
    async LoadData(){
      try {
        this.loading = true;
        this.emplacementVide = await getRequest('/map/getdata/admin/event', 'MapData');
        this.emplacementNonVide =  await getRequest('/map/getdata/admin/emplacements-occupes', 'MapData');
        this.eventSansemplacemente=  await getRequest('/map/event/withoutEmplacement', 'MapData');




        this.generateMarkers();  // Mettre à jour les marqueurs après récupération des données
      } catch (err){
        console.error('Erreur:', err);
        this.error = 'Erreur lors du chargement des données';
      }
    },
    onSelectionChange() {
      console.log("Emplacement sélectionné:", this.selectedEmplacement);
      console.log("Activité sélectionnée:", this.selectedActivity);
    },

    async assosier() {
      if (!this.selectedEmplacement || !this.selectedActivity) {
        console.error("Veuillez sélectionner un emplacement et une activité.");
        return;
      }

      try {
        const payload = {
          emplacementId: this.selectedEmplacement,
          eventId: this.selectedActivity
        };

        console.log("Données envoyées :", payload);

        await postRequest("/map/setActivity", payload, "MapData");
        console.log("Association réussie !");

        // Réinitialise les sélections
        this.selectedEmplacement = null;
        this.selectedActivity = null;

        // Rafraîchir les données après l'association
        await this.LoadData();

        // **Forcer un re-rendu de la vue**
        this.$forceUpdate();  // 🔄 Force Vue à re-rendre les composants
      } catch (error) {
        console.error("Erreur lors de l'association :", error);
      }
    },
    generateMarkers() {
      this.markerVide = this.emplacementVide.map(item =>({
        id:item.id,
        coords: [
          parseFloat(item.coords[0]), // Convert latitude to a number
          parseFloat(item.coords[1])  // Convert longitude to a number
        ]
      }))

      this.markers= this.emplacementNonVide.map(items =>({
        id:items.id,
        coords: [
          parseFloat(items.coords[0]), // Convert latitude to a number
          parseFloat(items.coords[1])  // Convert longitude to a number
        ],
        titre: items.nomActivite,
        idEvent: items.activite_id
      }))





    },

    async deletelocalevent(id){
      console.log("Suppression de l'événement ID :", id);

      try {
        await deleteRequest(`/map/remove-event/${id}`, 'MapData');
        console.log(`Événement ${id} supprimé avec succès.`);

        // Rafraîchir les données après suppression
        await this.LoadData();
      } catch (error) {
        console.error("Erreur lors de la suppression de l'événement :", error);
      }
    },

    setIdemplacment(id) {
      this.EmplacementSelect = id;
      console.log('Emplacement ID sélectionné :', id);
    },

    findActivitesSansEmplacement() {
      const emplacementsIds = this.emplacement.map(emp => emp.activite_id);
      this.activitesSansEmplacement = this.activite.filter(
          act => !emplacementsIds.includes(act.id)
      );
    },

    async changeActiviteEmplacement(idEmplacement, idActivite) {
      console.log(idEmplacement);
      console.log(idActivite);
      await services.changeActiviteEmplacement(idEmplacement, idActivite);
      await this.setData();
    }
  },

  data() {
    return {
      url: 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
      attribution: '&copy; <a target="_blank" href="http://osm.org/copyright">OpenStreetMap</a> contributors',
      zoom: 20,
      center: [47.192690126407484,6.510163745260753],
      emplacement: [],
      activite: [],
      markers: [],
      markerVide:[],
      selectedType: '',
      EmplacementSelect: null,
      activitesSansEmplacement: [],
      selectedEmplacement: null,
      selectedActivity: null,
      emplacementVide:[],
      emplacementNonVide:[],
      eventSansemplacemente:[],


    };
  },
};
</script>

<style scoped>
#emplacement {
  display: flex;
  flex-direction: column;
  margin: 20px;
  justify-content: center;
  align-items: center;
}

#mainContainer {
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  gap: 20px;
  width: 100%;
  max-width: 1200px;
}

#boxMap {
  flex: 1;
  height: 500px;
  border: 5px solid #28a745;
  border-radius: 8px;
  box-shadow: 0px 0px 10px rgba(0, 0, 0, 0.1);
}

#rightSection {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 20px;
  width: 100%;
  max-width: 500px;
}

#formSection {
  padding: 20px;
  border: 1px solid #ccc;
  background-color: #f9f9f9;
  width: 100%;
  max-width: 500px;
  text-align: left;
  box-shadow: 0px 0px 10px rgba(0, 0, 0, 0.1);
}

#formSection form {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

#formSection label {
  font-weight: bold;
}

#formSection select {
  padding: 10px;
  font-size: 16px;
  border-radius: 5px;
  border: 1px solid #ccc;
}

#formSection button {
  padding: 12px;
  background-color: #28a745;
  color: white;
  font-weight: bold;
  border: none;
  border-radius: 5px;
  cursor: pointer;
  transition: background-color 0.3s ease;
}

#formSection button:hover {
  background-color: #218838;
}

#activitiesSansEmplacement {
  padding: 20px;
  background-color: #f9f9f9;
  border: 1px solid #ccc;
  border-radius: 8px;
  width: 100%;
  max-height: 400px;
  overflow-y: auto;
}

.activity-list {
  list-style-type: none;
  padding: 0;
  margin: 0;
}

.activity-list li {
  padding: 10px;
  cursor: pointer;
}

.activity-list li:hover {
  background-color: #f0f0f0;
  border-radius: 5px;
}

.iconRestaration {
  height: 40px;
  border-radius: 5px;
}

.popup {
  max-width: 250px;
  text-align: center;
}

.popupbuton {
  background-color: #28a745;
  color: white;
  padding: 10px;
  font-weight: bold;
  border: none;
  border-radius: 5px;
  cursor: pointer;
}

.popupbuton:hover {
  background-color: #218838;
}
</style>
