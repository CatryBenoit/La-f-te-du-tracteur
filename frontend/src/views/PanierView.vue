<template>
  <b-container class="mt-5">
    <b-card no-body class="shadow-sm">
      <b-card-header class="bg-primary text-white">
        <h2 class="mb-0">Votre Panier</h2>
      </b-card-header>

      <b-card-body>
        <!-- Liste des articles -->
        <b-list-group v-if="cart.length > 0">
          <b-list-group-item v-for="(meal, index) in cart" :key="index" class="d-flex justify-content-between align-items-center">
            <div>
              <strong>{{ meal.name }}</strong>
              <b-badge variant="info" class="ml-2">{{ meal.quantity || 1 }}</b-badge>
            </div>
            <div>
              <span class="text-muted mr-3">{{ formatPrice(meal.price) }}</span>
              <b-button
                  variant="outline-danger"
                  size="sm"
                  @click="removeFromCart(index)"
                  v-b-tooltip.hover title="Supprimer"
              >
                <b-icon-trash></b-icon-trash>
              </b-button>
            </div>
          </b-list-group-item>
        </b-list-group>

        <!-- Panier vide -->
        <b-alert variant="info" show v-else>
          <b-icon-cart-x class="mr-2"></b-icon-cart-x>
          Votre panier est vide
        </b-alert>

        <!-- Résumé -->
        <b-card-footer v-if="cart.length > 0" class="bg-light">
          <div class="d-flex justify-content-between">
            <h5 class="mb-0">Total :</h5>
            <h5 class="mb-0 font-weight-bold">{{ formatPrice(total) }}</h5>
          </div>
          <b-button
              variant="success"
              block
              class="mt-3"
              @click="checkout"
              :disabled="cart.length === 0"
          >
            <b-icon-credit-card class="mr-2"></b-icon-credit-card>
            Valider la commande
          </b-button>
        </b-card-footer>
      </b-card-body>
    </b-card>
  </b-container>
</template>

<script>
import { mapState, mapMutations } from "vuex";
import { BBadge, BIconTrash, BIconCartX, BIconCreditCard } from 'bootstrap-vue';

export default {
  components: {
    BBadge,
    BIconTrash,
    BIconCartX,
    BIconCreditCard
  },
  computed: {
    ...mapState("activites", ["cart"]),
    total() {
      return this.cart.reduce((sum, meal) => sum + (meal.price * (meal.quantity || 1)), 0);
    }
  },
  methods: {
    ...mapMutations("activites", ["removeFromCart"]),
    formatPrice(price) {
      return new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' }).format(price);
    },
    checkout() {
      this.$bvModal.msgBoxConfirm(`Confirmer le paiement de ${this.formatPrice(this.total)} ?`, {
        title: 'Validation de commande',
        size: 'sm',
        buttonSize: 'sm',
        okVariant: 'success',
        okTitle: 'Payer',
        cancelTitle: 'Annuler',
        footerClass: 'p-2',
        hideHeaderClose: false,
        centered: true
      })
          .then(value => {
            if (value) {
              this.$store.dispatch("activites/processOrder");
              this.$bvToast.toast('Commande validée avec succès !', {
                title: 'Confirmation',
                variant: 'success',
                solid: true
              });
            }
          });
    }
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
</style>