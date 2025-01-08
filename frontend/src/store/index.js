import Vue from 'vue'
import Vuex from 'vuex'
import VuexPersist from 'vuex-persist';

import Services from "@/services/services"
import activites from "./activites";

Vue.use(Vuex)

const vuexPersist = new VuexPersist({
    key: 'my-app',
    storage: window.localStorage
})

export default new Vuex.Store({
    plugins: [vuexPersist.plugin],
    state: {
        user: null,
        userType: null,

    },
    getters: {
        getUserType: state => state.userType,

    },
    mutations: {
        updateUser(state, user) {
            state.user = user
        },
        updateUserType(state, userType) {
            state.userType = userType
        }
    },
    actions: {
        async login({commit}, data) {
            console.log('login');
            console.log(data);
            let response = await Services.login(data)
            if (response.error === 0) {
                commit('updateUser', response.data);
                commit('updateUserType', response.data);
                if (response.data.role === 'admin') {
                    sessionStorage.setItem('role', 'admin');
                } else if (response.data.role === 'visiteur') {
                    sessionStorage.setItem('role', 'visiteur');
                } else {
                    sessionStorage.setItem('role', 'prestataire');
                }
                sessionStorage.setItem('login', response.data.login);
                return true;
            }
        },
        async logout({commit}) {
            console.log('logout');
            commit('updateUser', null);
            commit('updateUserType', null);
            await this.$router.push('/');
        },

    },
    modules: {
        activites
    }
});
