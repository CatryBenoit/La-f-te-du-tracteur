<template>
  <div class="container">
    <b-form @submit="handleLogin" @reset="onReset" v-if="getUserType !== 'provider'">
      <b-form-group
          id="input-group-1"
          label="Nom d'utilisateur"
          label-for="input-1"
      >
        <b-form-input
            id="input-1"
            v-model="form.username"
            type="text"
            placeholder="Nom d'utilisateur"
            required
        ></b-form-input>
      </b-form-group>

      <b-form-group
          id="input-group-2"
          label="Mot de passe"
          label-for="input-2"
      >
        <b-form-input
            id="input-2"
            v-model="form.password"
            type="text"
            placeholder="Mot de passe"
            required
        ></b-form-input>
      </b-form-group>

      <b-button type="submit" variant="primary">Submit</b-button>
      <b-button type="reset" variant="danger">Reset</b-button>
    </b-form>
  </div>
</template>

<script>
import {mapActions, mapGetters} from "vuex"

export default {
  name: "ProviderView",
  data() {
    return {
      form: {
        username: '',
        password: '',
      }
    }
  },
  computed: {
    ...mapGetters(['getUserType']),
  },
  methods: {
    ...mapActions(['login']),
    async handleLogin() {
      const {username, password} = this;
      const success = await this.login({username, password});
      if (success) {
        await this.$router.push('/');
      }
    },
    onReset() {
      this.form.username = ''
      this.form.password = ''
    }
  }
};
</script>
