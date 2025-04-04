<template>
  <b-container class="mt-5">
    <b-card no-body class="shadow-sm">
      <b-card-header class="bg-primary text-white">
        <h2 class="mb-0">{{ $t('cart.title') }}</h2>
      </b-card-header>

      <b-card-body>
        <!-- Liste des articles -->
        <b-list-group v-if="cartItems.length > 0">
          <b-list-group-item
              v-for="(cartItem, index) in cartItems"
              :key="index"
              class="d-flex justify-content-between align-items-center"
          >
            <div>
              <strong>{{ cartItem.product.name }}</strong>
              <b-badge variant="info" class="ml-2">
                {{ cartItem.quantity || 1 }} {{ $t('cart.items.quantity') }}
              </b-badge>
            </div>
            <div>
              <span class="text-muted mr-3">{{ formatPrice(cartItem.product.price) }}</span>
              <b-button
                  variant="outline-danger"
                  size="sm"
                  @click="removeFromCart(cartItem)"
                  v-b-tooltip.hover :title="$t('cart.items.remove')"
              >
                <b-icon-trash></b-icon-trash>
              </b-button>
            </div>
          </b-list-group-item>
        </b-list-group>

        <!-- Panier vide -->
        <b-alert variant="info" show v-else>
          <component :is="$t('cart.empty.icon')" class="mr-2"></component>
          {{ $t('cart.empty.message') }}
        </b-alert>

        <!-- Résumé -->
        <b-card-footer v-if="cartItems.length > 0" class="bg-light">
          <div class="d-flex justify-content-between">
            <h5 class="mb-0">{{ $t('cart.summary.total') }} :</h5>
            <h5 class="mb-0 font-weight-bold">{{ formatPrice(total) }}</h5>
          </div>
          <b-button
              variant="success"
              block
              class="mt-3"
              @click="checkout"
              :disabled="cartItems.length === 0"
          >
            <component :is="$t('cart.summary.checkoutIcon')" class="mr-2"></component>
            {{ $t('cart.summary.checkout') }}
          </b-button>
        </b-card-footer>
      </b-card-body>
    </b-card>
  </b-container>
</template>

<script>
import {mapState, mapActions, mapGetters} from "vuex";
import { BBadge, BIconTrash, BIconCartX, BIconCreditCard } from 'bootstrap-vue';
import router from "@/router";

export default {
  components: {
    BBadge,
    BIconTrash,
    BIconCartX,
    BIconCreditCard
  },
  computed: {
    ...mapState("panier", ["cart",'cartItems']),
    ...mapGetters("panier",["orderTotal"]),
    total() {
      console.log("prix : "+this.cartItems[0].product.price)
      return this.cartItems.reduce((sum, product) => sum + (product.product.price * (product.quantity || 1)), 0);
    }
  },
  methods: {
    ...mapActions("panier",["getProductFromOrder","removeOrderItemFromCart"]),
    formatPrice(price) {
      return new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' }).format(price);
    },
    checkout() {
      router.push('/commande')
    },
    removeFromCart(product){
      console.log(product.id)
      this.removeOrderItemFromCart(product.id)
      this.getProductFromOrder()
    }
  },
  mounted() {
    this.getProductFromOrder()
    console.log(this.products)
  }
};
</script>

<style scoped>
.list-group-item {
  transition: all 0.3s ease;
}

.list-group-item:hover {
  background-color: #f8f9fa;
  transform: translateX(5px);
}

.card {
  border-radius: 0.5rem;
  overflow: hidden;
}

.alert {
  border-radius: 0.5rem;
}
.list-group-item.removing {
  transform: translateX(100%);
  opacity: 0;
}
</style>