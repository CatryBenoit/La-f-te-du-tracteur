import Vue from 'vue'
import Vuex from 'vuex'
import VuexPersist from 'vuex-persist';

import Services from "@/services/services"
import activites from "@/store/activites";
import language from "./language";
import {fetchUserData, logout} from "@/services/auth.service";
import {getProductByTypeService, postProduct, deleteProductById, getProductByProviderId} from "@/services/product.service"
import {getEventsByProviderFromAPI} from "@/services/event.service";

Vue.use(Vuex)

const vuexPersist = new VuexPersist({
    key: 'my-app',
    storage: window.localStorage
})

export default new Vuex.Store({
    plugins: [vuexPersist.plugin],
    state: {
        products:[],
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
        },
        setProducts(state, products) {
            if (!Array.isArray(products)) {
                console.error("Erreur: setProducts attend un tableau !");
                return;
            }
            state.products = [...products];
        },
        setUser(state, user) {
            state.user = user;
        },
    },
    actions: {
        async fetchUser({ commit }) {
            try {
                const user = await fetchUserData();
                console.log(user);
                if (user) commit("setUser", user);
            } catch (err) {
                // commit("logout"); // Supprime l'accès si l'appel échoue (ex: token expiré)
            }
        },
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
            let response = await logout();

            console.log(response);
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
            console.log('store', providerId);
            const planning = await getEventsByProviderFromAPI(providerId);
            console.log(planning);
            await commit("SET_USER_PLANNING", planning);
        },
        async deleteProviderEvent({ commit }, eventId) {
            try {
                const response = await Services.deleteProviderEvent(eventId);
                if (response.error === 0) {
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
        },
        async postProduct({commit,getters}, formData) {
            let result = null
            formData.append("provider_id",getters.getUserType.id)
            try {
                result = await postProduct(formData)
                if (result.error === 0) {
                    commit(result.data)
                }
                else {
                    console.log(result.data)
                }
            }
            catch(err) {
                console.log("Cas anormal dans postProduct()")
            }
        },
        async getProductByType({commit}, type) {
            let result = null
            try {
                result = await getProductByTypeService(type)
                console.log("Réponse brute de l'API :", result.data);
                if (result.error === 0) {
                    commit("setProducts", result.data)
                }
                else {
                    commit("setProducts", result.data)
                    console.log(result.data)
                }
            }
            catch(err) {
                console.log("Cas anormal dans getProductByType()")
            }
        },
        async deleteProductById({commit}, id) {
            let result = null
            try {
                result = await deleteProductById(id)
                console.log("Réponse brute de l'API :", result.data);
                if (result.error === 0) {
                    commit("setProducts", result.data)
                }
                else {
                    commit("setProducts", result.data)
                    console.log(result.data)
                }
            }
            catch(err) {
                console.log("Cas anormal dans deleteProductById()")
            }
        },
        async getProductByProviderId({commit},id){
            let result = null
            try {
                result = await getProductByProviderId(id)
                if (result.error === 0){
                    commit("setProducts",result.data)
                }
                else {
                    console.log('erreur : '+result.data)
                }
            }
            catch (err){
                console.log("Cas anormal dans getProductdyProviderId")
            }
        }

    },
    modules:{
        activites,
        language
    }
});
