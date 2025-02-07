<template>
  <div :class="['navbar-wrapper', { hidden: isHidden }]">
    <b-navbar toggleable="lg" type="dark" variant="success" class="custom-navbar">
      <div class="d-flex align-items-center">
        <img src="@/assets/logosae.webp" class="img-fluid navbar-logo" alt="Logo">
      </div>
      <b-navbar-brand href="#">Fête du tracteur</b-navbar-brand>
      <b-navbar-toggle target="nav-collapse"></b-navbar-toggle>
      <b-collapse id="nav-collapse" is-nav>
        <b-navbar-nav>
          <b-nav-item href="/Accueil">Accueil</b-nav-item>
          <b-nav-item href="/Activites">Activités</b-nav-item>
          <b-nav-item href="/Map">Carte interactive</b-nav-item>
          <b-nav-item href="/Boutique">Boutique</b-nav-item>
          <b-nav-item v-if="isLoggedIn" href="/Panier">Panier</b-nav-item>
          <b-nav-item href="/FAQ">FAQ</b-nav-item>
        </b-navbar-nav>
        <b-navbar-nav class="ml-auto">
          <b-nav-item-dropdown text="Langue" right>
            <b-dropdown-item href="#">FR</b-dropdown-item>
            <b-dropdown-item href="#">EN</b-dropdown-item>
          </b-nav-item-dropdown>
          <b-nav-item-dropdown right>
            <template #button-content>
              <em>Utilisateur</em>
            </template>
            <!-- affichage éléments selon état de connexion -->
            <template v-if="isLoggedIn">
              <b-dropdown-item href="/Profile">Profil</b-dropdown-item>
              <b-dropdown-item @click="handleLogout">Se déconnecter</b-dropdown-item>
            </template>
            <template v-else>
              <b-dropdown-item href="/account/login">Se connecter</b-dropdown-item>
              <b-dropdown-item href="/register">S'inscrire</b-dropdown-item>
              <b-dropdown-item href="/InscriptionPrestataire">Inscrire Prestataire</b-dropdown-item> <!-- affichage temporaire -->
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
  data() {
    return {
      lastScrollY: 0,
      isHidden: false,
    };
  },
  computed: {
    ...mapState({
      isLoggedIn: state => state.user
    })
  },
  methods: {
    ...mapActions(['login', 'logout']),
    handleLogout() {
      this.$store.commit('logout');
      this.logout();
      this.$router.push('/Accueil');
    },
    handleScroll() {
      const currentScrollY = window.scrollY;
      this.isHidden = currentScrollY > this.lastScrollY && currentScrollY > 100;
      this.lastScrollY = currentScrollY;
    },
  },
  mounted() {
    window.addEventListener('scroll', this.handleScroll);
  },
  beforeDestroy() {
    window.removeEventListener('scroll', this.handleScroll);
  },
};
</script>

<style scoped>
.custom-navbar {
  font-family: 'Montserrat', sans-serif;
  font-size: 1.1rem;
  padding: 10px 20px;
  box-shadow: 0 2px 5px rgba(0, 0, 0, 0.1);
}
.b-navbar-brand {
  font-size: 1.5rem;
  font-weight: 600;
  color: white !important;
}
.b-navbar-nav .b-nav-item {
  margin: 0 10px;
  font-weight: 500;
  color: white !important;
  transition: color 0.3s, transform 0.3s;
}

.b-navbar-nav .b-nav-item:hover {
  color: #e9ecef !important;
  transform: scale(1.1);
}
.b-navbar-nav .b-nav-item.router-link-exact-active {
  border-bottom: 2px solid white;
}

.b-navbar-nav .b-nav-item-dropdown {
  font-weight: 500;
  color: white !important;
}

/* style logo */
.navbar-logo {
  max-height: 6vh;
  margin-right: 10px;
  border: 2px solid white;
  border-radius: 50%;
  box-shadow: 0 0 10px rgba(0, 0, 0, 0.3);
}

/* style navigation cachée */
.navbar-wrapper {
  position: fixed;
  top: 0;
  width: 100%;
  z-index: 1000;
  transition: transform 0.3s ease-in-out;
}
.navbar-wrapper.hidden {
  transform: translateY(-100%);
}
.hero-text {
  max-width: 600px;
  margin: 0 auto;
  text-align: center;
  color: white;
  text-shadow: black 1px 1px 5px;
}
.hero-text h1 {
  font-size: 6em;
}
.hero-text h2 {
  font-size: 3.5em;
}
.hero-text p {
  font-size: 2em;
  line-height: 1.5;
}
</style>