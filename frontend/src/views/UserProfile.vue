<template>
  <div>
    <p>Vous êtes conectés en tant que {{role}}</p>
    <ProfileSideBar/>
  </div>
</template>

<script>
import ProfileSideBar from "@/components/ProfileNav.vue";

export default {
  components: {ProfileSideBar},
  data() {
    return {
      role: sessionStorage.getItem('role')
    }
  }
}
</script>

<style scoped>

</style>
