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
          <b-nav-item href="/Accueil">{{ $t('navbar.home') }}</b-nav-item>
          <b-nav-item href="/activities">{{ $t('navbar.activities') }}</b-nav-item>
          <b-nav-item href="/Map">{{ $t('navbar.map') }}</b-nav-item>
          <b-nav-item href="/Boutique">{{ $t('navbar.shop') }}</b-nav-item>
          <b-nav-item href="/Panier">{{ $t('navbar.cart') }}</b-nav-item>
          <b-nav-item href="/FAQ">{{ $t('navbar.faq') }}</b-nav-item>
        </b-navbar-nav>

        <!-- Menu de droite -->
        <b-navbar-nav class="ml-auto">
          <!-- Bouton pour changer de langue -->
          <b-nav-item-dropdown text="Langue" right>
            <b-dropdown-item @click="changeLanguage('fr')">🇫🇷 Français</b-dropdown-item>
            <b-dropdown-item @click="changeLanguage('en')">🇬🇧 English</b-dropdown-item>
          </b-nav-item-dropdown>


          <b-nav-item-dropdown right>
            <template #button-content>
              <em>{{ $t('navbar.user') }}</em>
            </template>
            <template v-if="isLoggedIn">
              <b-dropdown-item href="/account/profile">{{ $t('navbar.profile') }}</b-dropdown-item>
              <b-dropdown-item href="/Accueil" @click="logout">{{ $t('navbar.logout') }}</b-dropdown-item>
            </template>
            <template v-else>
              <b-dropdown-item href="/account/login">{{ $t('navbar.login') }}</b-dropdown-item>
            </template>
          </b-nav-item-dropdown>
        </b-navbar-nav>
      </b-collapse>
    </b-navbar>
  </div>
</template>

<script>
import { mapState, mapActions } from 'vuex';

export default {
  name: 'NavBar',
  computed: {
    ...mapState({
      isLoggedIn: state => state.user
    }),
    currentLanguage() {
      return this.$i18n.locale.toUpperCase();
    }
  },
  methods: {
    ...mapActions(['login', 'logout']),
    logout() {
      this.$store.user = null;
      this.$store.userType = null;
      this.$store.dispatch('logout');
      this.$router.push('/Accueil');
    },
    toggleLanguage() {
      this.$i18n.locale = this.$i18n.locale === 'fr' ? 'en' : 'fr';
    },
    changeLanguage(lang) {
      this.$store.dispatch('language/changeLanguage', lang);
      this.$i18n.locale = lang; // Met à jour la langue immédiatement
    },
  }
}
</script>
<style scoped>
.d-flex {
  padding-right: 10px;
}
</style>
