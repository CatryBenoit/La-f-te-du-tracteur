<template>
  <div class="chart-container">
    <h2>Statistiques sur les années de fabrication des tracteurs participants</h2>
    <canvas ref="tractorChart" width="600" height="400"></canvas>

    <h2>Statistiques des inscriptions par événement</h2>
    <canvas ref="registrationChart" width="600" height="400"></canvas>
  </div>
</template>

<script>
import Chart from 'chart.js/auto';
import { getEventsData, getParticipants } from "@/services/event.service";

export default {
  name: 'AdminChartsView',
  data() {
    return {
      eventsData: [],
      participants: [],
      tractorChartInstance: null,
      registrationChartInstance: null,
    };
  },
  async mounted() {
    this.participants = await getParticipants();
    this.eventsData = await getEventsData();

    this.renderTractorChart();
    this.renderRegistrationsChart();
  },
  methods: {
    renderTractorChart() {
      if (!this.participants.length) return;

      const yearsCount = this.participants.reduce((acc, { tractor_year }) => {
        acc[tractor_year] = (acc[tractor_year] || 0) + 1;
        return acc;
      }, {});

      const sortedYears = Object.keys(yearsCount).sort((a, b) => a - b);
      const counts = sortedYears.map(year => yearsCount[year]);

      const chartCanvas = this.$refs.tractorChart;

      if (this.tractorChartInstance) {
        this.tractorChartInstance.destroy();
      }

      this.tractorChartInstance = new Chart(chartCanvas, {
        type: 'bar',
        data: {
          labels: sortedYears,
          datasets: [{
            label: 'Nombre de tracteurs',
            data: counts,
            backgroundColor: 'rgba(75, 192, 192, 0.5)',
            borderColor: 'rgba(75, 192, 192, 1)',
            borderWidth: 1
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          scales: {
            y: { beginAtZero: true }
          }
        }
      });
    },

    renderRegistrationsChart() {
      if (!this.eventsData.length) return;

      const eventLabels = this.eventsData.map(event => event.title);
      const registrationsCount = this.eventsData.map(event => parseInt(event.registration_count, 10) || 0);

      const chartCanvas = this.$refs.registrationChart;

      if (this.registrationChartInstance) {
        this.registrationChartInstance.destroy();
      }

      this.registrationChartInstance = new Chart(chartCanvas, {
        type: 'bar',
        data: {
          labels: eventLabels,
          datasets: [{
            label: 'Nombre d\'inscriptions',
            data: registrationsCount,
            backgroundColor: 'rgba(255, 99, 132, 0.5)',
            borderColor: 'rgba(255, 99, 132, 1)',
            borderWidth: 1
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          scales: {
            y: { beginAtZero: true }
          }
        }
      });
    }
  }
};
</script>

<style scoped>
.chart-container {
  width: 80%;
  max-width: 800px;
  margin: 0 auto;
  text-align: center;
}

canvas {
  display: block;
  margin: 20px auto;
  max-width: 600px;
  max-height: 400px;
}
</style>
