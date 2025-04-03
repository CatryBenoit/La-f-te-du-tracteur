<template>
  <div>
    <p v-if="user.userTypeId === 1">{{ $t('userRoles.visitor') }}</p>
    <p v-else-if="user.userTypeId === 2">{{ $t('userRoles.provider') }}</p>
    <p v-else-if="user.userTypeId === 3">{{ $t('userRoles.admin') }}</p>
    <p v-else>{{ $t('userRoles.error') }}</p>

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