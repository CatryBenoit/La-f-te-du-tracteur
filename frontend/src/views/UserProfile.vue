<template>
  <div>
    <p v-if="user.userTypeId === 1">Vous êtes connectés en tant que visiteur</p>
    <p v-else-if="user.userTypeId === 2">Vous êtes connectés en tant que prestataire</p>
    <p v-else-if="user.userTypeId === 3">Vous êtes connectés en tant qu'administrateur</p>
    <p v-else>erreur</p>

    <div v-if="user?.userTypeId === 1">
      <ProfileSideBar/>
    </div>
    <div v-else-if="user?.userTypeId === 2">
      <ProviderView/>
    </div>
    <div v-else-if="user?.userTypeId === 3">
      <AdminView/>
    </div>
  </div>
</template>

<script>
import ProfileSideBar from "@/components/ProfileNav.vue";
import ProviderView from "@/components/ProviderView.vue";
import AdminView from "@/components/AdminView.vue";
import {mapState} from "vuex";

export default {
  components: {AdminView, ProfileSideBar, ProviderView},
  computed: {
    ...mapState(['user']),
  },
  created() {
    console.log(this.user);
  }
}
</script>

<style scoped>

</style>
