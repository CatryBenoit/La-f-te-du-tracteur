import Vue from 'vue'
import Vuex from 'vuex'
import VuexPersist from 'vuex-persist';

import Services from "@/services/services"
import panier from "@/store/panier";
import language from "./language";
import {fetchUserData, logout} from "@/services/auth.service";
import {
    addEventDatesFromAPI,
    deleteProviderEvent,
    getEventsByProviderFromAPI,
    getProvidersFromAPI
} from "@/services/event.service";
import {
    getProductByTypeService,
    postProductService,
    deleteProductByIdService,
    getProductByProviderIdService,
    putProductByIdService
} from "@/services/product.service"

Vue.use(Vuex)

const vuexPersist = new VuexPersist({
    key: 'my-app',
    storage: window.localStorage
})

export default new Vuex.Store({
    plugins: [vuexPersist.plugin],
    state: {
        products:[],
        meal:[],
        currentProduct:[],
        user: null,
        userType: null,
        locale: localStorage.getItem('user-locale') || 'fr',
        counter: {

        },
        providers: [],
    },
    getters: {
        getUserType: state => state.userType,
        currentLocale: (state) => state.locale,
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
            state.products = [...products];
        },
        setMeal(state, meals) {
            state.meal = [...meals];
        },
        setUser(state, user) {
            state.user = user;
        },
        setProviders(state, activities) {
            state.providers = activities;
        },
        setCurrentProduct(state, products){
            state.currentProduct = products;
        },
        SET_LOCALE(state, locale) {
            state.locale = locale;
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
        // eslint-disable-next-line no-unused-vars
        async deleteProviderEvent({ commit }, eventId) {
            try {
                await deleteProviderEvent(eventId)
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
        // eslint-disable-next-line no-unused-vars
        async addProviderSchedule({commit}, data) {
            await console.log('store', data);
            try {
                console.log("store", data.startTime, data.endTime, data.eventId);
                await addEventDatesFromAPI(data);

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
        async postProduct({commit,state}, formData) {
            let result = null
            formData.append("provider_id",state.user.id)
            try {
                result = await postProductService(formData)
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

                    if(type===1){
                        commit("setProducts", result.data)
                    } else {
                        commit("setMeal",result.data)
                    }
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
                result = await deleteProductByIdService(id)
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
        async getProductByProviderId({commit},id,data){
            let result = null
            try {
                result = await getProductByProviderIdService(id,data)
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
        },async fetchProviders({commit}){
            let result = null;
            try {
                result = await getProvidersFromAPI();
                console.log(result);
                if (result) {
                    commit("setProviders", result);
                } else {
                    console.log(result);
                }
            } catch (error) {
                console.error(`Erreur lors de la récupération des fournisseurs : ${error.message}`);
            }
        }, async getProvider({commit}, id) {
            let result = null;
            try {
                result = await getProvidersFromAPI(id)
                if (result.error === 0) {
                    commit("setProviders", result.data);
                } else {
                    console.log(result.data);
                }
            } catch (error) {
                console.error(`Erreur lors de la récupération du fournisseur : ${error.message}`);
            }
        },
        async putProductById({ commit }, { id, data }){
            let result = null
            console.log(id+data)
            try {
                result = await putProductByIdService(id,data)
                if (result.error === 0){
                    commit('setCurrentProduct', result.data);
                }
                else {
                    console.log('erreur : '+result.data)
                }
            }
            catch (err){
                console.log("Cas anormal dans putProductById")
            }
        },
        changeLanguage({ commit }, locale) {
            commit('SET_LOCALE', locale);
            localStorage.setItem('user-locale', locale);
        },

    },
    modules:{
        panier,
        language
    },
});
