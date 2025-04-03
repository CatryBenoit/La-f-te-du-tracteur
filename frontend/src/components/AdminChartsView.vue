<template>
  <div class="chart-container">
    <h2>Statistiques sur les années de fabrication des tracteurs participants</h2>
    <canvas ref="tractorChart"></canvas>
  </div>
</template>

<script>
import Chart from 'chart.js/auto';

export default {
  name: 'AdminChartsView',
  mounted() {
    // Référence au canvas
    const chartCanvas = this.$refs.tractorChart;

    // Données pour le graphique
    const data = {
      labels: ['1950', '1960', '1970', '1980', '1990', '2000', '2010', '2020'],
      datasets: [{
        label: 'Nombre de tracteurs',
        data: [3, 5, 2, 4, 3, 6, 8, 5],
        backgroundColor: 'rgba(75, 192, 192, 0.2)',
        borderColor: 'rgba(75, 192, 192, 1)',
        borderWidth: 1
      }]
    };

    // Options du graphique
    const options = {
      responsive: true,
      scales: {
        y: {
          beginAtZero: true
        }
      }
    };

    // Créer le graphique après le montage du composant
    new Chart(chartCanvas, {
      type: 'bar', // Type de graphique
      data: data,
      options: options
    });
  }
};
</script>

<style scoped>
.chart-container {
  width: 80%;
  margin: 0 auto;
  text-align: center;
}

canvas {
  max-width: 100%;
  height: auto;
}
</style>
