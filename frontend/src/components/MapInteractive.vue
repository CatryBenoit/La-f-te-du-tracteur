<template>
  <div id="boxMap">
    <l-map  style="height: 100%" :zoom="zoom" :center="center">
      <l-tile-layer :url="url" :attribution="attribution"></l-tile-layer>
        <l-marker v-for="marker in markers" :key="marker.id" :lat-lng="marker.coords">
          <l-popup class = "popup">
            <h3 >{{marker.nomActivite}}</h3>
            <img :src="require(`@/assets/${marker.imagePopup}`)" alt="icon" class="popupimg">
              <p class="popupdecription">{{ marker.description}}</p>
            <button class="popupbuton">S'incrire</button>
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
            <button class="popupbuton">S'incrire</button></l-popup>
        </l-polyline>
    </l-map>
  </div>
</template>
markers:[
        {
          id: 1,
          coords: [47.19231462111028, 6.510297778716847],
          imageUrl:"iconRestaration.png",
          nomActivite:"Buvette",
          description:"",
          imagePopup:""
<script>
import {LMap, LTileLayer, LMarker, LPolyline,LIcon, LPopup} from 'vue2-leaflet';
import { Icon } from 'leaflet';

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
  data () {
    return {
      url: 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
      attribution:
          '&copy; <a target="_blank" href="http://osm.org/copyright">OpenStreetMap</a> contributors',
      zoom: 20,
      center: [47.192159140120694,6.510195399505898],
      polyline: {
        latlngs: [[47.19153575346031,6.512531404445543], [47.191790352844016,6.511902780507719], [47.19199119126152,6.5112017974988], [47.19213370476217,6.510337903734675],[47.192356270197486,6.510102296344438],[47.19378262810138,6.510172891821182],[47.194358342483994,6.51048307391823],[47.195265260609666,6.511528830702518],[47.195580267909904,6.5116436259598975],[47.19573925441947,6.511051087357433],[47.19582855500275,6.510409170538134],[47.19574235150686,6.510040733073836],[47.19567163356723,6.509455791120282],[47.19546412487792,6.508692327921182],[47.194098263797144,6.50918231176556],[47.19324806719573,6.5098166319361495],[47.193182508072454,6.509797640314274],[47.19312469208737,6.50993817831611],[47.19303848419918,6.510135691183532]],
        color: 'green',
        width: "10px",
        
      },
      markers:[
        {
          id: 1,
          coords: [47.19231462111028, 6.510297778716847],
          imageUrl:"iconRestaration.png",
          nomActivite:"Buvette",
          description:"Envie d’une pause ? La buvette vous accueille avec des snacks délicieux et des boissons pour petits et grands. Faites le plein d’énergie !",
          imagePopup:"buvette.jpg"
        },
        {
          id: 2,
          coords: [47.19219394617009, 6.510189482064481],
          imageUrl:"Course.png",
          nomActivite:"Cours tracteur à pédale",
          description:"Prends les commandes d’un tracteur à pédales ! Une activité amusante où chaque enfant devient un petit pilote prêt à relever le défi d’une course palpitante.",
          imagePopup:"course_tracteur_pedales_2.png"
        },
        {
          id: 3,
          coords: [47.19205554542494, 6.510353673763238],
          imageUrl:"iconRestaration.png",
          nomActivite:"restauration",
          description:"Savourez le terroir ! Découvrez nos plats préparés avec des produits frais et de saison, directement issus des agriculteurs locaux. Une pause gourmande et authentique vous attend !",
          imagePopup:"restauration.jpg"
        },
        {
          id: 4,
          coords: [47.192006721344924, 6.5101650279816825],
          imageUrl:"Souvenir.png",
          nomActivite:"Boutique",
          description:"Un souvenir de la Fête du Tracteur !Découvrez notre boutique avec une sélection d’articles uniques : jouets, vêtements, et accessoires sur le thème du tracteur",
          imagePopup:"boutique.jpeg"
        },{
          id: 5,
          coords: [47.191847753261214, 6.509701907295282],
          imageUrl:"tracteur.png",
          nomActivite:"Tours de trateur",
          description:"Explorez la campagne en tracteur ! Profitez d’un tour en tracteur pour une escapade tranquille et pittoresque, idéale pour toute la famille.",
          imagePopup:"tourTrateur.jpeg"
        }

      ]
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
</style>