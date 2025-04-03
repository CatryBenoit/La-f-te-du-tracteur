import Vue from 'vue'
import Vuex from 'vuex'
//import {getOrderByIdService} from "@/services/order.service";
Vue.use(Vuex)

export default({
    namespaced: true,
    // state = les données centralisées
    state: {
        cart: []
    },
    mutations: {
        setCart(state,cart){
            state.cart.splice(0)
            cart.forEach(t => state.cart.push(t))
        },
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
        },
        /*async getCartByUserID({commit},id){
            let result = null
            try {
                result = await getOrderByIdService(id)
                if (result.error === 0) {
                    console.log(result.data)
                    commit('setCart',result.data)
                }
                else {
                    console.log(result.data)
                }
            }
            catch(err) {
                console.log("Cas anormal dans getCartByUserID()")
            }
        }*/
    }
})