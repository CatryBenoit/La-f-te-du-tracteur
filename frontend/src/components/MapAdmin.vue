<template>
  <div id="emplacment">
  <div id="div1">
    <div id="activitiesSansEmplacement">
      <h3>Activités sans emplacement</h3>
      <ul class="activity-list">
        <li v-for="activite in activitesSansEmplacement" :key="activite.id">
          {{ activite.nomActivite }}
          <span class="type-activite">
            ({{ getTypeActiviteName(activite.type_activite_id) }})
          </span>
        </li>
      </ul>
    </div>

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
  </div>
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

  </div>
</template>




<script>
import { LMap, LTileLayer, LMarker, LIcon, LPopup } from 'vue2-leaflet';
import { Icon } from 'leaflet';
import services from '../services/services.js';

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
  created() {
    this.setData(); // Chargement initial des données
  },
  methods: {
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
    redirectToInscription() {
      this.$router.push('/InscriptionDefiler');
    },

    async setactivite() {
      let rep = await services.getAllActivite();
      return rep;
    },

    async setEmplacement() {
      let rep = await services.getAllEmplacement();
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
          .filter(marker => marker !== undefined); // Supprimer les valeurs undefined
    },


    setIdemplacment(id) {
      this.EmplacementSelect = id; // Stocke l'ID sélectionné dans une variable
      console.log('Emplacement ID sélectionné :', id); // Affiche l'ID dans la console
    },

    findActivitesSansEmplacement() {
      // Trouver les activités qui ne sont associées à aucun emplacement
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

<style>
#boxMap {
  width: 700px;
  height: 700px;
  border: 5px solid #000000; /* Bordure noire */
}
.iconRestaration{
  height: 40px;
}
.popup{
  height: auto;
  width: auto;
}
.popupimg{
  height: auto;
  height: 200px;
}
.popupdecription{
  height: auto;
  width: 300px;
  font-size: 17px;
}
.popupbuton{
  height: 40px;
  width: 300px;
  font-size: 24px;
  font-weight: bold;
  background-color: #28a745;
}
.filter {
  margin: 10px;
  text-align: center;
}

.filter label {
  font-weight: bold;
  margin-right: 5px;
}

.filter select {
  font-size: 16px;
  padding: 5px;
}
#div1 {
  display: flex;
  flex-direction: row-reverse;
  justify-content: space-around;
  gap: 20px;
  width: 100%;
}


#activitiesSansEmplacement {
  margin-right: 20px;
  width: 200px;
  overflow-y: auto; /* Défilement vertical si le contenu dépasse */
  max-height: 400px; /* Limiter la hauteur */
}


.activity-list {
  list-style-type: none; /* Supprime les puces */
  padding: 0;
  margin: 0;
}



.activity-list li:hover {
  background-color: #e0e0e0;
  cursor: pointer;
}



.scroll-container {
  display: flex;
  overflow-x: scroll;
  padding: 10px;
  gap: 10px;
  scrollbar-width: thin;
}

.scroll-container::-webkit-scrollbar {
  height: 8px;
}

.scroll-container::-webkit-scrollbar-thumb {
  background-color: #888;
  border-radius: 10px;
}

.activity-card {
  min-width: 150px;
  max-width: 150px;
  border: 1px solid #ddd;
  border-radius: 8px;
  padding: 10px;
  background: #fff;
  text-align: center;
}

.activity-card h4 {
  font-size: 14px;
  margin-top: 10px;
}

.activity-image {
  width: 100%;
  height: auto;
  border-radius: 8px;
}

.type-activite {
  font-size: 0.9em;
  color: #666;
  margin-left: 5px;
}
#formSection {
  margin-top: 20px;
  padding: 20px;
  border: 1px solid #ccc;
  background-color: #f9f9f9;
  width: 100%;
  max-width: 700px; /* Limite la largeur du formulaire */
  text-align: left; /* Alignement du contenu à gauche */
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
  padding: 5px;
  font-size: 16px;
}

#formSection button {
  padding: 10px;
  background-color: #28a745;
  color: white;
  font-weight: bold;
  border: none;
  cursor: pointer;
}

#formSection button:hover {
  background-color: #218838;
}
#emplacment {
  display: flex;
  flex-direction: column;
  margin: 20px;
  justify-content: space-between;
  align-items: center;
}


</style>