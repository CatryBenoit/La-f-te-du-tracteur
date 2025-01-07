import Vue from 'vue'
import Vuex from 'vuex'
Vue.use(Vuex)

export default({
    namespaced: true,
    // state = les données centralisées
    state: {
        cart: []
    },
    getters: {
    cart: (state) => state.cart, // Getter pour accéder au panier
    },
    mutations: {
        addToCart(state, item) {
            const existingItem = state.cart.find((cartItem) => cartItem.id === item.id && cartItem.type === item.type);
            if (existingItem) {
                // Si l'élément existe déjà, augmente la quantité
                existingItem.quantity += 1;
            } else {
                // Sinon, ajoute un nouvel élément
                state.cart.push({ ...item, quantity: 1 });
            }
        },
        removeFromCart(state, itemId) {
            const existingItem = state.cart.find((item) => item.id === itemId);
            if (existingItem) {
                if (existingItem.quantity > 1) {
                    existingItem.quantity -= 1; // Réduit la quantité
                } else {
                    state.cart = state.cart.filter((item) => item.id !== itemId); // Supprime complètement
                }
            }
        },
        clearCart(state) {
            state.cart = [];
        }
    },
    actions: {
        addMealToCart({ commit }, meal) {
            commit("addToCart", { ...meal, type: "meal" }); // Ajoute un repas
        },
        addGoodieToCart({ commit }, goodie) {
            commit("addToCart", { ...goodie, type: "goodie" }); // Ajoute un goodie
        },
        removeFromCart({ commit }, itemId) {
            commit("removeFromCart", itemId);
        },
        clearCart({ commit }) {
            commit("clearCart");
        },
    }
})