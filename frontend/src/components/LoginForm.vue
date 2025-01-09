<template>
  <div class="container">
    <b-form @submit="handleLogin" @reset="onReset">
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
            type="password"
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
  name: "LoginForm",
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
      const success = await this.login({username: this.form.username, password: this.form.password});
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
<style scoped>
.container {
  max-width: 500px;
  margin: 100px auto;
  padding: 20px;
  border: 1px solid #ccc;
  border-radius: 8px;
  background-color: #fff;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
}

.container h1 {
  text-align: center;
  margin-bottom: 20px;
  font-size: 1.8em;
  color: #333;
}

.b-form-input {
  width: 100%;
  padding: 10px;
  margin-bottom: 20px;
  border: 1px solid #ccc;
  border-radius: 4px;
  background-color: #f9f9f9;
  font-size: 16px;
  color: #333;
  box-shadow: none;
}

.b-form-input::placeholder {
  color: #aaa;
  font-style: italic;
}

.b-form-input:focus {
  outline: none;
  border-color: #007bff;
  box-shadow: 0 0 5px rgba(0, 123, 255, 0.5);
}

.b-button {
  display: inline-block;
  width: 48%;
  padding: 10px;
  margin-right: 2%;
  font-size: 16px;
  font-weight: bold;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  text-align: center;
}

.b-button:last-child {
  margin-right: 0;
}

.b-button[type="submit"] {
  background-color: #007bff;
}

.b-button[type="submit"]:hover {
  background-color: #0056b3;
}

.b-button[type="reset"] {
  background-color: #dc3545;
}

.b-button[type="reset"]:hover {
  background-color: #c82333;
}
</style>