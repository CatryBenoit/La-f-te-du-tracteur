<template>
  <b-container class="mt-4">
    <h2>Inscrire un enfant à la course de tracteurs</h2>
    <b-form @submit.prevent="submitRaceEntry">
      <b-form-group label="Nom de l'enfant" label-for="child-name">
        <b-form-input
            id="child-name"
            v-model="formData.childName"
            type="text"
            placeholder="Nom de l'enfant"
            required
        ></b-form-input>
      </b-form-group>

      <b-form-group label="Âge" label-for="age">
        <b-form-input
            id="age"
            v-model="formData.age"
            type="number"
            min="3"
            max="10"
            required
            placeholder="Âge de l'enfant"
        ></b-form-input>
      </b-form-group>

      <b-button type="submit" variant="success">Inscrire</b-button>
    </b-form>
  </b-container>
</template>

<script>
export default {
  name: 'ActivityTractorRace',
  data() {
    return {
      formData: {
        childName: '',
        age: null,
      },
    };
  },
  methods: {
    submitRaceEntry() {
      console.log('Inscription envoyée :', this.formData);
      alert("Inscription à la course d'enfant enregistrée !");
    },
  },
};
</script>
