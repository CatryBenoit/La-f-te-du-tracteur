<template>
  <div class="container">
    <h1>Boutique</h1>
    <div v-for="(goodie, index) in goodies" :key="index" class="goodie-card">
      <img :src="goodie.imagegoodie" alt="Image du goodie" class="goodie-image" />
      <div class="goodie-info">
        <h2>{{ goodie.LabelGoodies }}</h2>
        <p><strong>Prix:</strong> {{ goodie.prix }} €</p>
        <p><strong>Description:</strong> {{ goodie.description }}</p>
        <button @click="acheter(goodie)" class="buy-button">Acheter</button>
      </div>
    </div>
  </div>
</template>

<script>
import goodiesData from '@/assets/Goodiesdata.json';

export default {
  data() {
    console.log(goodiesData);
    return {
      goodies: goodiesData
    };
  },
  methods: {
    acheter(goodie) {
      alert(`Vous avez choisi d'acheter: ${goodie.LabelGoodies} pour ${goodie.prix} €`);
      // plutart
    }
  }
};
</script>

<style scoped>
.container {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 20px;
}

.goodie-card {
  display: flex;
  border: 1px solid #ddd;
  padding: 15px;
  margin: 15px 0;
  border-radius: 5px;
  max-width: 800px;
  width: 100%;
  align-items: center;
}

.goodie-image {
  width: 100px;
  height: auto;
  margin-right: 15px;
}

.goodie-info {
  display: flex;
  flex-direction: column;
}

.goodie-info h2 {
  margin: 0;
}

.buy-button {
  margin-top: 10px;
  padding: 8px 16px;
  background-color: #28a745;
  color: #fff;
  border: none;
  border-radius: 5px;
  cursor: pointer;
}

.buy-button:hover {
  background-color: #218838;
}
</style>
