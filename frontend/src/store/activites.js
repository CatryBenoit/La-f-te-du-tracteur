import Vue from 'vue'
import Vuex from 'vuex'
Vue.use(Vuex)

export default({
    namespaced: true,
    // state = les données centralisées
    state: {
        cart: []
    },
    mutations: {
        addToCart(state, meal) {
            console.log("Mutation appelée : addToCart", meal);
            state.cart.push(meal);
            console.log("État du panier après ajout :", state.cart);
        },
        removeFromCart(state, mealId) {
            console.log("Mutation appelée : removeFromCart", mealId);
            state.cart = state.cart.filter((meal) => meal.id !== mealId);
            console.log("État du panier après suppression :", state.cart);
        },
        clearCart(state) {
            console.log("Mutation appelée : clearCart");
            state.cart = [];
            console.log("Panier vidé :", state.cart);
        }
    },
    actions: {
        addMealToCart({ commit }, meal) {
            console.log("Action appelée : addMealToCart", meal);
            commit("addToCart", meal);
        },
        async removeMealFromCart({commit}, mealId) {
            commit('removeFromCart', mealId);  // Action pour retirer un plat du panier
        },
        async clearCart({commit}) {
            commit('clearCart');  // Action pour vider le panier
        }
    }
})