<template>
  <div class="newsletter-form">
    <div class="form-layout">
      <input
          v-model="email"
          type="email"
          :placeholder="$t('newsletter.placeholder')"
          class="form-control"
      />
      <button @click="subscribe" class="btn btn-success">
        {{ $t('newsletter.button') }}
      </button>
    </div>
    <p v-if="message" class="mt-3 text-info fw-semibold">{{ message }}</p>
  </div>
</template>

<script>
import { postRequest } from "@/services/axios.service";

export default {
  data() {
    return {
      email: "",
      message: "",
    };
  },
  methods: {
    async subscribe() {
      if (!this.email) {
        this.message = this.$t('newsletter.validation');
        return;
      }

      const res = await postRequest(
          "api/newsletter/subscribe",
          { email: this.email },
          this.$t('newsletter.button')
      );

      if (!res.error) {
        this.message = this.$t('newsletter.success');
        this.email = "";
      } else {
        this.message = this.$t('newsletter.error', {
          message: res.data?.message || this.$t('errors.default')
        });
      }
    },
  },
};
</script>

<style scoped>
.newsletter-form {
  width: 100%;
}

.form-layout {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

@media (min-width: 576px) {
  .form-layout {
    flex-direction: row;
    justify-content: center;
  }
}
</style>