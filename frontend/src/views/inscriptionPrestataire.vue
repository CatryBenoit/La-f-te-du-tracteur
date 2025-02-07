<template>
  <div id="spacer"> <Formulaire></Formulaire> </div>
</template>

<script>
import Formulaire from '@/components/formInscriptionPresta.vue'
export default {
  name: "InscriptionPrestataire",
  components:{
    Formulaire
  }
}


</script>

<style scoped>
#spacer{
  margin-top: 100px;
}
</style>
