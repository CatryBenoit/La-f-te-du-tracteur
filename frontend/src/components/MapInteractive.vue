<template>
  <div id="boxMap">
    <l-map  style="height: 100%" :zoom="zoom" :center="center">
      <l-tile-layer :url="url" :attribution="attribution"></l-tile-layer>
      <l-marker :lat-lng="markerLatLng"></l-marker>
    </l-map>
  </div>
</template>

<script>
import {LMap, LTileLayer, LMarker} from 'vue2-leaflet';

export default {
  components: {
    LMap,
    LTileLayer,
    LMarker
  },
  data () {
    return {
      url: 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
      attribution:
          '&copy; <a target="_blank" href="http://osm.org/copyright">OpenStreetMap</a> contributors',
      zoom: 17,
      center: [47.1930286,6.5100143],
      markerLatLng: [51.504, -0.159]
    };
  }
}
</script>
<style>
#boxMap{
  width: 1200px;
  height: 800px;
  border: 5px solid #000000; /* Bordure noire */
  margin: auto; /* Centrer horizontalement */
  position: absolute; /* Pour centrer verticalement */
  top: 50%; /* Centrer verticalement */
  left: 50%;
  transform: translate(-50%, -50%);
}

</style>