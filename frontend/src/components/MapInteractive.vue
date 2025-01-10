<template>
<div>
  <div class="filter">
    <label for="filterType">Filtrer par type :</label>
    <select v-model="selectedType" @change="filterMarkers">
      <option value="">Tous</option>
      <option v-for="type in typeActivite" :key="type.id" :value="type.id">
        {{ type.nom }}
      </option>
    </select>
  </div>
  <div id="boxMap">

    <l-map  style="height: 100%" :zoom="zoom" :center="center">
      <l-tile-layer :url="url" :attribution="attribution"></l-tile-layer>
        <l-marker v-for="marker in filteredMarkers" :key="marker.id" :lat-lng="marker.coords">
          <l-popup class = "popup">
            <h3 >{{marker.nomActivite}}</h3>
            <img :src="require(`@/assets/${marker.imagePopup}`)" alt="icon" class="popupimg">
              <p class="popupdecription">{{ marker.description}}</p>
            <button class="popupbuton" @click="redirectToprestataireOrShop(marker.provider, marker.type_activite_id)">S'incrire</button>
          </l-popup>

          <l-icon ref="icon">
            <img :src="require(`@/assets/${marker.imageUrl}`)" alt="icon" class="iconRestaration">
          </l-icon>


        </l-marker>
        <l-polyline :lat-lngs="polyline.latlngs" :color="polyline.color" :weight="7">
          <l-popup>
            <h3 >Défilé</h3>
            <img :src="require(`@/assets/image_presentation.jpg`)" alt="icon" class="popupimg">
            <p class="popupdecription">Un spectacle à ne pas manquer ! Découvrez des tracteurs de toutes sortes lors de notre défilé, une véritable fête de la mécanique et de l’agriculture.</p>
            <button class="popupbuton" @click="redirectToInscription" >S'incrire</button></l-popup>
        </l-polyline>
    </l-map>
  </div>
</div>
</template>

<script>
import { LMap, LTileLayer, LMarker, LPolyline, LIcon, LPopup } from 'vue2-leaflet';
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
    LPolyline,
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
      this.filterMarkers();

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
          .filter(emplacement => emplacement.activite_id !== null) // Filtrer les emplacements avec une activité valide
          .map(emplacement => {
            const activite = this.activite.find(act => act.id === emplacement.activite_id);
            if (activite) {
              return {
                id: emplacement.id,
                coords: emplacement.coords,
                imageUrl: activite.imageUrl,
                nomActivite: activite.nomActivite,
                description: activite.description,
                imagePopup: activite.imagePopup,
                type_activite_id: activite.type_activite_id,
                provider : activite.prestataire_id,
              };
            }
          })
          .filter(marker => marker !== undefined); // Supprimer les valeurs undefined
    },
    filterMarkers() {
      if (this.selectedType) {
        this.filteredMarkers = this.markers.filter(
            marker => marker.type_activite_id === this.selectedType
        );
      } else {
        this.filteredMarkers = this.markers; // Affiche tous les marqueurs si aucun type n'est sélectionné
      }
    },

    redirectToprestataireOrShop(providerId, type){
      console.log(type)
      console.log(providerId)
      if(type === 3){
        console.log("boutique");
        this.$router.push('/Boutique');
      }else{
        console.log("provider");
        this.$router.push('/provider/' + providerId)
      }

    }


  },

  data() {
    return {
      url: 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
      attribution: '&copy; <a target="_blank" href="http://osm.org/copyright">OpenStreetMap</a> contributors',
      zoom: 20,
      center: [47.192690126407484,6.510163745260753],
      polyline: {
        latlngs: [
          [47.19153575346031, 6.512531404445543],
          [47.191790352844016, 6.511902780507719],
          [47.19199119126152, 6.5112017974988],
          [47.19213370476217, 6.510337903734675],
          [47.192356270197486, 6.510102296344438],
          [47.19378262810138, 6.510172891821182],
          [47.194358342483994, 6.51048307391823],
          [47.195265260609666, 6.511528830702518],
          [47.195580267909904, 6.5116436259598975],
          [47.19573925441947, 6.511051087357433],
          [47.19582855500275, 6.510409170538134],
          [47.19574235150686, 6.510040733073836],
          [47.19567163356723, 6.509455791120282],
          [47.19546412487792, 6.508692327921182],
          [47.194098263797144, 6.50918231176556],
          [47.19324806719573, 6.5098166319361495],
          [47.193182508072454, 6.509797640314274],
          [47.19312469208737, 6.50993817831611],
          [47.19303848419918, 6.510135691183532],
        ],
        color: 'green',
        weight: 7,
      },
      emplacement: [],
      typeActivite: [],
      activite: [],
      markers: [],
      filteredMarkers: [],
      selectedType: '',
    };
  },
};
</script>

<style>
#boxMap{
  width: 800px;
  height: 600px;
  border: 5px solid #000000; /* Bordure noire */
  margin: auto; /* Centrer horizontalement */
  position: absolute; /* Pour centrer verticalement */
  top: 50%; /* Centrer verticalement */
  left: 50%;
  transform: translate(-50%, -50%);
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
  margin-top: 100px;
}

.filter select {
  font-size: 16px;
  padding: 5px;
}
</style>