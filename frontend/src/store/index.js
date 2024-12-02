import Vue from 'vue'
import Vuex from 'vuex'

import Services from "@/services/services"

Vue.use(Vuex)

export default new Vuex.Store({
    state: {
        user: null
    },
    getters: {

    },
    mutations: {
        updateUser(state, user) {
            state.user = user
        }
    },
    actions: {
        async login({commit}, data) {
            console.log('login');
            console.log(data);
            let response = await Services.login(data)
            if (response.error === 0) {
                commit('updateUser', response.data)
            } else {
                console.log(response.data)
            }
        }
    },
    modules: {

    }
});
