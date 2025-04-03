<template>
  <div id="boxMap">
    <div class="filter-container">
      <!-- Filter dropdown for marker types -->
      <label for="marker-filter" class="filter-label">Filtrer par activité</label>
      <select id="marker-filter" v-model="selectedType" @change="filterMarkers" class="filter-dropdown">
        <option value="">Tous</option>
        <option v-for="type in activityTypes" :key="type" :value="type">{{ type }}</option>
      </select>
    </div>

    <l-map style="height: 100%" :zoom="zoom" :center="center" v-if="!loading">
      <l-tile-layer :url="url" :attribution="attribution"></l-tile-layer>

      <!-- Marqueurs dynamiques -->
      <l-marker
          v-for="marker in filteredMarkers"
          :key="marker.id"
          :lat-lng="marker.coords"
      >
        <l-popup class="popup">
          <h3>{{ marker.nomActivite }}</h3>
          <img :src="getImageUrl(marker.imagePopup)" alt="icon" class="popupimg">
          <p class="popupdecription">{{ marker.description }}</p>
          <router-link :to="'/provider/' + marker.provider">
            <button class="popupbuton">Page du prestataire</button>
          </router-link>
        </l-popup>

        <l-icon>
          <img :src="getImageUrl(marker.imageUrl)" alt="icon" class="iconRestaration">
        </l-icon>
      </l-marker>

      <!-- Polyline (défilé) -->
      <l-polyline :lat-lngs="polyline.latlngs" :color="polyline.color" :weight="7">
        <l-popup>
          <h3>Défilé</h3>
          <img :src="require('@/assets/image_presentation.jpg')" alt="icon" class="popupimg">
          <p class="popupdecription">Un spectacle à ne pas manquer ! Découvrez des tracteurs de toutes sortes...</p>
          <router-link to="/inscriptionDefiler">
            <button class="popupbuton">S'inscrire</button>
          </router-link>
        </l-popup>
      </l-polyline>
    </l-map>

    <div v-if="loading" class="loading-message">Chargement de la carte...</div>
    <div v-if="error" class="error-message">{{ error }}</div>
  </div>
</template>

<script>
import { LMap, LTileLayer, LMarker, LPolyline, LIcon, LPopup } from 'vue2-leaflet';
import { Icon } from 'leaflet';
import { getRequest } from '@/services/axios.service';

// Configuration des icônes Leaflet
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
    LPopup
  },
  data() {
    return {
      url: 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
      attribution: '&copy; <a target="_blank" href="http://osm.org/copyright">OpenStreetMap</a> contributors',
      zoom: 20,
      center: [47.192159140120694, 6.510195399505898],
      markers: [],
      loading: true,
      error: null,
      selectedType: '', // Filter by type
      polyline: {
        latlngs:  [[47.19153575346031,6.512531404445543], [47.191790352844016,6.511902780507719], [47.19199119126152,6.5112017974988], [47.19213370476217,6.510337903734675],[47.192356270197486,6.510102296344438],[47.19378262810138,6.510172891821182],[47.194358342483994,6.51048307391823],[47.195265260609666,6.511528830702518],[47.195580267909904,6.5116436259598975],[47.19573925441947,6.511051087357433],[47.19582855500275,6.510409170538134],[47.19574235150686,6.510040733073836],[47.19567163356723,6.509455791120282],[47.19546412487792,6.508692327921182],[47.194098263797144,6.50918231176556],[47.19324806719573,6.5098166319361495],[47.193182508072454,6.509797640314274],[47.19312469208737,6.50993817831611],[47.19303848419918,6.510135691183532]],
        color: 'green'
      },
      imageMapping: {
        'iconRestaration.png': require('@/assets/iconRestaration.png'),
        'Course.png': require('@/assets/Course.png'),
        'Souvenir.png': require('@/assets/Souvenir.png'),
        'tracteur.jpg': require('@/assets/tracteur.jpg')
      },
      activityTypes: ['Restauration', 'Spectacle', 'Attraction'], // Example of activity types
      filteredMarkers: [] // Stores filtered markers
    };
  },
  async created() {
    await this.loadMapData();
  },
  methods: {
    getImageUrl(imageName) {
      return this.imageMapping[imageName];
    },
    async loadMapData() {
      try {
        this.loading = true;
        const response = await getRequest('/map/getdata', 'MapData');

        if (response.error) {
          this.error = "Erreur lors du chargement des données";
          return;
        }

        this.markers = response.map(item => ({
          id: item.id,
          coords: [
            parseFloat(item.coords[0]), // Convert latitude to a number
            parseFloat(item.coords[1])  // Convert longitude to a number
          ],
          imageUrl: item.imageUrl,
          nomActivite: item.nomActivite,
          description: item.description,
          imagePopup: item.imagePopup,
          type_activite_id: item.type_activite_id,
          provider: item.provider,
          type_activite_label: item.type_activite_label
        }));

        this.filteredMarkers = this.markers; // Set initial markers for display
      } catch (err) {
        console.error('Erreur:', err);
        this.error = 'Erreur lors du chargement des données';
      } finally {
        this.loading = false;
      }
    },
    filterMarkers() {
      // Filter markers based on selected activity type
      if (this.selectedType) {
        this.filteredMarkers = this.markers.filter(marker => marker.type_activite_label === this.selectedType);
      } else {
        this.filteredMarkers = this.markers;
      }
    }
  }
};
</script>

<style scoped>
#boxMap {
  width: 1200px;
  height: 800px;
  border: 5px solid #000000;
  margin: auto;
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
}

.filter-container {
  position: absolute;
  top: 20px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 1000;
  background-color: white;
  padding: 10px;
  border-radius: 5px;
  box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
}

.filter-label {
  margin-right: 10px;
  font-weight: bold;
}

.filter-dropdown {
  padding: 8px;
  font-size: 16px;
  border-radius: 5px;
  border: 1px solid #ccc;
}

.loading-message, .error-message {
  text-align: center;
  padding-top: 50%;
  font-size: 24px;
}

.error-message {
  color: red;
}

.iconRestaration {
  height: 40px;
}

.popup {
  height: auto;
  width: auto;
}

.popupimg {
  height: 200px;
  width: auto;
}

.popupdecription {
  width: 300px;
  font-size: 17px;
}

.popupbuton {
  height: 40px;
  width: 300px;
  font-size: 24px;
  font-weight: bold;
  background-color: #28a745;
  border: none;
  color: white;
  border-radius: 5px;
  cursor: pointer;
}

.popupbuton:hover {
  background-color: #218838;
}
</style>
