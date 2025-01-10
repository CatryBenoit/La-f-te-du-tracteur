import Vue from 'vue'
import Vuex from 'vuex'
import VuexPersist from 'vuex-persist';

import Services from "@/services/services"
import activites from "@/store/activites";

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
        counter: {

        }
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
        },
        updatePlanning(state, planning) {
            state.user.planning = planning
        },
        SET_USER_PLANNING(state, planning) {
            state.user.planning = planning;
        },
        INCREMENT_COUNTER(state, providerId) {
            if (!state.counter[providerId]) {
                state.counter[providerId] = 0;
            }
            state.counter[providerId]++;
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
            commit('updatUeserType', null);
        },
        async getPlanning({commit}, id) {
            let response = await Services.getPlanning(id);

            if (response.error === 0) {
                commit('updatePlanning', response.data);
            }
        },
        async deletePlanningEvent({commit}, event) {
            let response = await Services.deletePlanningEvent(event);

            if (response.error === 0) {
                commit('updatePlanning', response.data);
            }
        },
        async fetchUserPlanningByProvider({ commit }, providerId) {
            // Appeler le service pour obtenir les données
            console.log('store', providerId);
            const planning = await Services.getEventsWithSchedulesByProvider(providerId);
            console.log(planning);
            // Mettre à jour le state via mutation
            commit("SET_USER_PLANNING", planning.data);
        },
        async deleteProviderEvent({ commit }, eventId) {
            try {
                const response = await Services.deleteProviderEvent(eventId);
                if (response.error === 0) {
                    // Mettre à jour la liste des événements après suppression
                    commit("SET_USER_PLANNING", response.data);
                    console.log("Événement supprimé avec succès.");
                } else {
                    console.error("Erreur : Impossible de supprimer l'événement.");
                }
            } catch (error) {
                console.error(`Erreur lors de la suppression de l'événement : ${error.message}`);
            }
        },
        async addProviderEvent({ commit }, { newEvent, providerId }) {
            try {
                console.log("store", newEvent, providerId);
                const response = await Services.addProviderEvent(newEvent, providerId);
                if (response.error === 0) {
                    // Mettre à jour la liste des événements après ajout
                    commit("SET_USER_PLANNING", response.data);
                    console.log("Événement ajouté avec succès.");
                } else {
                    console.error("Erreur : Impossible d'ajouter l'événement.");
                }
            } catch (error) {
                console.error(`Erreur lors de l'ajout de l'événement : ${error.message}`);
            }
        },
        async addProviderSchedule({commit}, {newSchedule, eventId}) {
            try {
                console.log("store", newSchedule, eventId);
                const response = await Services.addEventSchedule(newSchedule, eventId);
                if (response.error === 0) {
                    console.log("Horaire ajouté avec succès.");
                    commit("SET_USER_PLANNING", response.data);
                } else {
                    console.error("Erreur : Impossible d'ajouter l'horaire.");
                }
            } catch (error) {
                console.error(`Erreur lors de l'ajout de l'horaire : ${error.message}`);
            }
        },
        incrementCounter({ commit }, providerId) {
            commit("INCREMENT_COUNTER", providerId);
        },
        async addActivityToPlanning({ commit }, { activity, id }) {
            try {
                const response = await Services.addActivityToPlanning(activity, id);
                if (response.error === 0) {
                    console.log("Activité ajoutée avec succès.");
                    commit("SET_USER_PLANNING", response.data);
                } else {
                    console.error("Erreur : Impossible d'ajouter l'activité.");
                }
            } catch (error) {
                console.error(`Erreur lors de l'ajout de l'activité : ${error.message}`);
            }
        }
    },
    modules:{
        activites
    }
});
