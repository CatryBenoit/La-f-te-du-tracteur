import 'mutationobserver-shim';
import Vue from 'vue';
import '@/plugins/bootstrap-vue';
import App from './App.vue';
import router from './router';
import store from './store';
import VueI18n from 'vue-i18n';
import { BootstrapVue } from 'bootstrap-vue';
import { createPinia } from 'pinia';
import 'bootstrap/dist/css/bootstrap.css';
import 'bootstrap-vue/dist/bootstrap-vue.css';
import 'leaflet/dist/leaflet.css';

// Importation des fichiers de traduction
import fr from '@/locales/fr.json';
import en from '@/locales/en.json';


Vue.use(BootstrapVue);
Vue.use(VueI18n);

Vue.config.productionTip = false;

// Récupérer la langue depuis localStorage, sinon utiliser 'fr' par défaut
const savedLocale = localStorage.getItem('user-locale') || 'fr';

const i18n = new VueI18n({
  locale: savedLocale,
  fallbackLocale: 'fr',
  messages: { fr, en },
});

// Sauvegarder la langue dans localStorage lors d'un changement
store.watch(
    (state) => state.language.locale,
    (newLocale) => {
      localStorage.setItem('user-locale', newLocale);
      i18n.locale = newLocale;
    }
);

new Vue({
  router,
  store,
  i18n,
  render: (h) => h(App),
}).$mount('#app');
