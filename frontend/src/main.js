import '@babel/polyfill'
import 'mutationobserver-shim'
import Vue from 'vue'
import '@/plugins/bootstrap-vue'
import App from './App.vue'
import router from './router'
import store from './store'
import VueI18n from "vue-i18n";
import { BootstrapVue } from 'bootstrap-vue';

import 'bootstrap/dist/css/bootstrap.css';
import 'bootstrap-vue/dist/bootstrap-vue.css';
import 'leaflet/dist/leaflet.css';

Vue.use(BootstrapVue);
Vue.use(VueI18n);
Vue.config.productionTip = false

const i18n = new VueI18n({
  locale: store.state.language.locale,
  fallbackLocale: "fr",
  messages: store.state.language.messages,
});


new Vue({
  router,
  store,
  i18n,
  render: h => h(App)
}).$mount('#app')
