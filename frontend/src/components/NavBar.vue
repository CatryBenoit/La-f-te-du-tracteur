<template>
  <div>
    <b-navbar toggleable="lg" type="dark" variant="success">
      <div class="d-flex align-items-center">
        <img src="@/assets/logosae.webp" class="img-fluid" style="max-height: 4vh;" alt="Logo">
      </div>
      <b-navbar-brand href="#">Fête du tracteur</b-navbar-brand>

      <b-navbar-toggle target="nav-collapse"></b-navbar-toggle>

      <b-collapse id="nav-collapse" is-nav>
        <b-navbar-nav>
          <b-nav-item href="/Accueil">Accueil</b-nav-item>
          <b-nav-item href="/Activites">Activités</b-nav-item>
          <b-nav-item href="/Map">Carte interactive</b-nav-item>
          <b-nav-item href="/Boutique">Boutique</b-nav-item>
          <b-nav-item href="/Panier">Panier</b-nav-item>
          <b-nav-item href="/FAQ">FAQ</b-nav-item>
        </b-navbar-nav>

        <!-- Right aligned nav items -->
        <b-navbar-nav class="ml-auto">

          <b-nav-item-dropdown text="Langue" right>
            <b-dropdown-item href="#">FR</b-dropdown-item>
            <b-dropdown-item href="#">EN</b-dropdown-item>
          </b-nav-item-dropdown>

          <b-nav-item-dropdown right>
            <template #button-content>
              <em>Utilisateur</em>
            </template>
            <!-- Afficher les éléments selon l'état de connexion -->
            <template v-if="isLoggedIn">

              <b-dropdown-item href="/Profile">Profil</b-dropdown-item>
              <b-dropdown-item href="/Accueil" @click="logout">Se déconnecter</b-dropdown-item>
            </template>
            <template v-else>
              <b-dropdown-item href="/account/login">Se connecter</b-dropdown-item>
              <b-dropdown-item href="/register">S'inscrire</b-dropdown-item>
            </template>
          </b-nav-item-dropdown>
        </b-navbar-nav>
      </b-collapse>
    </b-navbar>
  </div>
</template>

<script>
import {mapState, mapActions} from 'vuex';

export default {
  name: 'NavBar',
  computed: {
    ...mapState({
      isLoggedIn: state => state.user
    })
  },
  methods: {
    ...mapActions(['login', 'logout']),
    logout() {
      this.$store.user = null;
      this.$store.dispatch('logout');
      this.$router.push('/Accueil');
    }
  }
}
</script>
