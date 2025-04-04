import Vue from 'vue'
import Vuex from 'vuex'
import {postOrderService, postValidateOrderService} from '@/services/order.service'
import {getAllProductFromOrderService, postOrderItemService, putQuantityToOrderItemService,deleteorderItemService} from '@/services/orderItem.service'


Vue.use(Vuex)

export default({
    namespaced: true,
    state: {
        cart: [],
        cartItems:[],
    },
    mutations: {
        setCart(state,cart){
            state.cart = cart
        },
        setItemCart(state,cartItem){
            state.cartItems = cartItem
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
        },
        clearCartItem(state) {
            console.log("Mutation appelée : clearCart");
            state.cartItems = [];
            console.log("Panier vidé :", state.cartItems);
        }
    },
    getters:{
        orderTotal: (rootState) => {
            if (!rootState.cart || !rootState.cart.products) return 0;
            return rootState.cart.products.reduce((total, item) => {
                return total + (item.product.price * item.quantity);
            }, 0);
        }
    },
    actions: {
        async addProductToCart({ commit,state,rootState }, product) {
            try {
                // 1. Vérifier si le panier est vide ou null
                if (!state.cart || state.cart.length === 0) {
                    console.log("test")
                    // 2. Créer une nouvelle commande
                    console.log(rootState.user)
                    const orderResponse = await postOrderService({ userId: rootState.user.id });

                    if (orderResponse.error === 0) {
                        commit("setCart", orderResponse.data);
                    }
                    else {
                        console.log('erreur : '+orderResponse.data)
                    }

                    // 3. Mettre à jour le state avec la nouvelle commande


                }
                console.log(state.cart)
                console.log(state.cartItems)
                let orderItemResponse;
                // 1. Vérifier si le panier existe et a des items
                if (!state.cartItems || state.cartItems.length === 0) {
                    // Cas où le panier est vide, on crée directement l'item
                    orderItemResponse = await postOrderItemService({
                        orderId: state.cart.id,
                        productId: product.id,
                        quantity: 1
                    });
                } else {
                    // 2. Chercher si le produit existe déjà dans le panier
                    const existingItem = state.cartItems.find(item => item.product.id === product.id);

                    if (existingItem) {
                        // 3. Si le produit existe, mettre à jour la quantité (+1)
                        const updatedQuantity = existingItem.quantity + 1;

                        // Ici vous devriez appeler un service pour UPDATE l'item existant
                        // (vous aurez besoin de l'ID de l'item existant)

                        const updateResponse = await putQuantityToOrderItemService(
                            existingItem.id, // ID de l'item existant
                            {
                                quantity: updatedQuantity
                            }
                        );
                        if (updateResponse.error !== 0) {
                            console.log( updateResponse.data)
                        }
                    } else {
                        // 4. Si le produit n'existe pas, créer un nouvel item
                        orderItemResponse = await postOrderItemService({
                            orderId: state.cart.id,
                            productId: product.id,
                            quantity: 1
                        });
                    }
                }


                return { success: true, data: orderItemResponse.data };

            } catch (error) {
                console.error("Error in addProductToCart:", error.message);
            }
        },
        async postValidateCommand({commit,state}){
            let result = null
            try {
                result = await postValidateOrderService(state.cart.id)
                if (result.error === 0){
                    console.log(result.data)
                    commit('setCart', []);
                }
                else {
                    console.log('erreur : '+result.data)
                }
            }
            catch (err){
                console.log("Cas anormal dans postValidateCommand")
            }
        },
        async getProductFromOrder({ commit , state}){
            let result = null
            console.log(state.cart.id)
            try {
                console.log("cart")
                console.log(state.cart)
                if (state.cart.length !== 0){
                    result = await getAllProductFromOrderService(state.cart.id)
                    if (result.error === 0) {
                        console.log(result.data)
                        commit('setItemCart', result.data);
                    } else {
                        console.log('erreur : ' + result.data)
                    }
                }
            }
            catch (err){
                console.log("Cas anormal dans getProductFromOrder")
            }
        },
        async removeOrderItemFromCart({commit}, id) {
            let result = null
            try {
                result = await deleteorderItemService(id)
                if (result.error === 0){
                    commit('clearCartItem', result.data);
                }
                else {
                    console.log('erreur : '+result.data)
                }
            }
            catch (err){
                console.log("Cas anormal dans postValidateCommand")
            }  // Action pour retirer un plat du panier
        },
        async clearCart({commit}) {
            commit('clearCart');  // Action pour vider le panier
            commit('clearCartItem')
        },
        /*async getCartByUserID({commit},id){
            let result = null
            try {
                //result = await getOrderByIdService(id)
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