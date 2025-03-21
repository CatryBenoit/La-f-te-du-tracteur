<template>
 <div>
  <div>
    <div id="spacer"> <Formulaire></Formulaire> </div>

  </div>
  <div>
    <div id="spacer"> <Gestion></Gestion> </div>
  </div>
 </div>
</template>

<script>
import Formulaire from '@/components/formInscriptionPresta.vue'
import Gestion from '@/components/AdminPrestaGestion.vue'

export default {
  name: "InscriptionPrestataire",
  components: {
    Formulaire,
    Gestion
  }
}
</script>

<style scoped>
#spacer {
  margin-top: 100px;
}
</style>
