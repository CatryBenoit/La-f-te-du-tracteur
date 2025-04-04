<template>
  <div id="emplacement">
    <!-- Conteneur flex pour la carte à gauche et les autres éléments à droite -->
    <div id="mainContainer">
      <!-- Section Carte -->
      <div id="boxMap">
        <l-map style="height: 100%" :zoom="zoom" :center="center">
          <l-tile-layer :url="url" :attribution="attribution"></l-tile-layer>
          <l-marker
              v-for="marker in markers"
              :key="marker.id"
              :lat-lng="marker.coords"
              @click="setIdemplacment(marker.id)"
          >
            <l-popup class="popup">
              <h3>{{ marker.nomActivite }}</h3>
            </l-popup>
            <l-icon ref="icon">
              <img
                  :src="require(`@/assets/${marker.imageUrl}`)"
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
              <select v-model="selectedEmplacement">
                <option
                    v-for="emplacement in emplacement"
                    :key="emplacement.id"
                    :value="emplacement.id"
                    @change="setIdemplacment(emplacement.id)"
                >
                  Emplacement {{ emplacement.id }}
                </option>
              </select>
            </div>
            <div>
              <label for="selectedActivity">Sélectionnez une activité :</label>
              <select v-model="selectedActivity">
                <option
                    v-for="activite in activitesSansEmplacement"
                    :key="activite.id"
                    :value="activite.id"
                    @change="setactivite(activite.id)"
                >
                  {{ activite.nomActivite }} ({{ getTypeActiviteName(activite.type_activite_id) }})
                </option>
              </select>
            </div>
            <button type="submit">Associer</button>
          </form>
        </div>

        <!-- Liste des activités sans emplacement -->
        <div id="activitiesSansEmplacement">
          <h3>Activités sans emplacement</h3>
          <ul class="activity-list">
            <li v-for="activite in activitesSansEmplacement" :key="activite.id">
              {{ activite.nomActivite }}
              <span class="type-activite">
                ({{ (activite.type_activite_id) }})
              </span>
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
import MapDataAdminService from '../services/mapAdmin.service';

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
    await this.setData();

  },
  methods: {
    async LoadData(){
      let emplacementVide;
      emplacementVide = await MapDataAdminService.getAllEmplacements();
      console.log(emplacementVide)
    },

    async setData() {
      this.activite = await this.setactivite();
      this.emplacement = await this.setEmplacement();
      this.typeActivite = await this.setType();
      this.generateMarkers();
      this.findActivitesSansEmplacement();
    },
    getTypeActiviteName(typeId) {
      const type = this.typeActivite.find(t => t.id === typeId);
      return type ? type.nom : 'Type inconnu';
    },
    async setactivite() {
      let rep = await services.getAllActivite();
      return rep;
    },
    async setEmplacement() {
      const rep = await MapDataAdminService.getAllEmplacementsWithEvents();
      return rep;
    },

    async setType() {
      let rep = await services.getAlltypesactivite();
      return rep;
    },
    generateMarkers() {
      this.markers = this.emplacement
          .map(emplacement => {
            const activite = this.activite.find(act => act.id === emplacement.activite_id);
            if (activite) {
              return {
                id: emplacement.id,
                coords: emplacement.coords,
                imageUrl: activite.imageUrl,
                nomActivite: activite.nomActivite,
                type_activite_id: activite.type_activite_id,
              };
            } else if (emplacement.activite_id === null) {
              return {
                id: emplacement.id,
                coords: emplacement.coords,
                imageUrl: 'location.png',
                nomActivite: 'aucune activité',
                type_activite_id: null,
              };
            }
          })
          .filter(marker => marker !== undefined);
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
      console.log("change")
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
      typeActivite: [],
      activite: [],
      markers: [],
      selectedType: '',
      EmplacementSelect: null,
      activitesSansEmplacement: [],
      selectedEmplacement: null,
      selectedActivity: null,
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
