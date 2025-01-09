<template>
  <div>
    <p>Vous êtes connectés en tant que {{ this.user.user_type }}</p>
    <div v-if="this.user.user_type == 0">
      <ProfileSideBar/>
    </div>
    <div v-else-if="this.user.user_type == 1">
      <ProviderView/>
    </div>
  </div>
</template>

<script>
import ProfileSideBar from "@/components/ProfileNav.vue";
import ProviderView from "@/components/ProviderView.vue";
import {mapState} from "vuex";

export default {
  components: {ProfileSideBar, ProviderView},
  computed: {
    ...mapState(['user']),
  }
}
</script>

<style scoped>

</style>
